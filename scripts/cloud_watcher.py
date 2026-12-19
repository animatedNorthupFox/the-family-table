#!/usr/bin/env python3
"""
Low-Tier Cloud Watcher Agent for The Family Table.
Runs on GitHub Actions, checks the Google Sheet sync bridge for new family posts in AI_Inbox,
uses low-tier LLM inference (GitHub Models gpt-4o-mini or GEMINI_API_KEY fallback) to update
weekly slots, custom Low-FODMAP recipes, or new weeks, and syncs back automatically.
"""
import datetime
import json
import os
import sys
import urllib.error
import urllib.request

SYNC_URL = os.environ.get(
    "FAMILY_TABLE_SYNC_URL",
    "https://script.google.com/macros/s/AKfycbwYxr7ozyLDw6RsYx4-A3NOjw2VO_VITWpqiuNBY8n7sQJpUTxiciOk7B0r7tl5Pa7HDQ/exec",
)
STATE_FILE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "cloud_watcher_state.json")

LEGACY_WEEK_MAP = {
    "w1": "2026-12-13",
    "w2": "2026-12-20",
    "w3": "2026-12-27",
}
DEPRECATED_MEAL_IDS = {"custom_thick_crust_pizza"}


def get_sunday_iso(dt: datetime.date = None) -> str:
    if dt is None:
        # Align with US household calendar day (UTC-8 baseline)
        dt = (datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(hours=8)).date()
    days_since_sunday = (dt.weekday() + 1) % 7
    sun = dt - datetime.timedelta(days=days_since_sunday)
    return sun.isoformat()


def get_calendar_window() -> dict:
    curr_sun = datetime.date.fromisoformat(get_sunday_iso())
    return {
        "prevWeekSunday": (curr_sun - datetime.timedelta(days=7)).isoformat(),
        "thisWeekSunday": curr_sun.isoformat(),
        "nextWeekSunday": (curr_sun + datetime.timedelta(days=7)).isoformat(),
        "thirdWeekSunday": (curr_sun + datetime.timedelta(days=14)).isoformat(),
    }


def normalize_week_key(raw_key: str) -> str:
    if not raw_key:
        return get_sunday_iso()
    s = str(raw_key).strip()
    if s in LEGACY_WEEK_MAP:
        return LEGACY_WEEK_MAP[s]
    try:
        dt = datetime.date.fromisoformat(s[:10])
        return get_sunday_iso(dt)
    except Exception:
        return get_sunday_iso()


def migrate_week_dict(obj: dict) -> dict:
    if not isinstance(obj, dict):
        return {}
    out = {}
    for k, v in obj.items():
        ks = str(k).strip()
        if len(ks) == 10 and ks[4] == "-" and ks[7] == "-":
            out[normalize_week_key(ks)] = v
    for k, v in obj.items():
        ks = str(k).strip()
        if ks in LEGACY_WEEK_MAP and LEGACY_WEEK_MAP[ks] not in out:
            out[LEGACY_WEEK_MAP[ks]] = v
    return out


SYSTEM_PROMPT = """You are Chef AI for "The Family Table", a custom family dinner app.
Household: 2 Adults + Emerson (age 15, picky eater; prefers separate components; likes non-spicy chili/soups, pasta, pizza, tacos, Chinese food; 2-3 backup nights/wk OK).
Max active prep: 45 minutes.

STRICT LOW-FODMAP & DIETARY RULES (NEVER VIOLATE):
- NO onions, NO fresh garlic cloves, NO celery, NO peas, NOTHING spicy (no chili flakes, cayenne, jalapeño, hot sauce), NO honey.
- Minimal tomato: max 1x/week small amount (1-2 tbsp) of tomato paste; no marinara or canned tomato sauces.
- Dairy: Hard aged cheeses ONLY (Parmesan, Pecorino Romano, aged white or yellow sharp cheddar) and salted butter. STRICTLY NO mozzarella (not even low-moisture mozzarella!), NO milk, heavy cream, sour cream, cream cheese, Velveeta, or ricotta.
  * Culinary rule for Pizza: NEVER use mozzarella. Layer shredded aged white sharp cheddar + aged yellow sharp cheddar + finely grated Parmesan/Pecorino Romano with salted butter and max 2 tbsp seasoned tomato paste whisked with olive oil, melted butter, garlic powder, and dried oregano.
  * Culinary rule for Mac & Cheese or creamy pasta: NEVER use milk or cream. Toss shredded aged sharp cheddar + finely grated Parmesan with 1 tbsp cornstarch, then emulsify off-heat with salted butter and reserved hot starchy pasta cooking water (plus a splash of low-FODMAP chicken broth or Dijon) for a velvety cheese sauce.
- Allowed flavor builders: garlic powder, onion powder, scallion greens (green tops only), dried herbs & spices, Dijon mustard, lemon/lime/orange, soy sauce, ginger, toasted sesame oil, pure maple syrup or brown sugar.
- House staples always on hand: broccoli, spinach, carrots, lettuce, green beans. Also great: green bell peppers, potatoes, rice, GF/regular pasta, corn tortillas.
- Approved proteins ONLY: chicken (breasts, thighs, whole), ground turkey, pork, pepperoni, steak, ground beef, shrimp, eggs (NO salmon/fish).
- Every recipe MUST be planned for **4 servings** (`"servings": 4`) using **100% US Imperial measurements ONLY** (`lb`, `oz`, `cups`, `tbsp`, `tsp`, `pinch`, `inches`, `°F` — NEVER include metric grams/ml/Celsius, not even in parentheses like `(220°C)`!).
- CALENDAR WEEK KEYS: Weeks in `slots` and `updatedSlots` are keyed by **ISO Sunday dates** (`"YYYY-MM-DD"`, e.g., `"2026-12-13"`, `"2026-12-20"`, `"2026-12-27"`), corresponding to the Sunday of each week (`calendarWindow` shows `prevWeekSunday`, `thisWeekSunday`, `nextWeekSunday`, `thirdWeekSunday`). Check each post's `context` (e.g. `"Sun, Dec 20 (2026-12-20)"`) and `[NEW_RECIPE week=<YYYY-MM-DD> day=<0..6|vault> ...]` tags so updates always target the exact requested Sunday week key and day!
- ATOMIC GROCERIES RULE: Every object in `"groceries"` MUST be **one single atomic ingredient** with its explicit US Imperial quantity in parentheses — e.g. `{"aisle": "Dairy & Eggs (Hard Cheese & Butter)", "name": "Salted butter (3 tbsp)"}` and `{"aisle": "Dairy & Eggs (Hard Cheese & Butter)", "name": "Parmesan cheese (2 oz / 1/2 cup grated)"}`. NEVER combine two different ingredients on a single grocery line with `&` or `+` (never write `"Parmesan & 1 egg"` or `"Cheddar & butter"`), so the app can sum shared ingredients across the week!
- NEVER reuse an ID that already exists in `existingCustomMeals` when creating a new recipe—give every new recipe its own unique `"custom_<descriptive_slug>"` ID!

BUILT-IN MEAL IDS (slots array is ALWAYS 7 meal IDs for [Sun, Mon, Tue, Wed, Thu, Fri, Sat]):
- w1_sun: Crispy Parmesan Roast Chicken & Butter-Broth Mashed Potatoes (oven)
- w1_mon: Maple-Soy-Ginger Glazed Shrimp & Broccoli Bowls (quick)
- w1_tue: California Chicken Cafe Crunchy Asian Chicken Salad (quick, uses w1_sun)
- w1_wed: Slow-Cooker Citrus-Herb Pork Carnitas Tacos (slow)
- w1_thu: Spaghetti Cacio e Pepe with Seared Steak & Lemon Spinach (quick)
- w1_fri: 15-Minute Crispy Pork, Egg & Green Bean Fried Rice (quick, uses w1_wed)
- w1_sat: Sheet-Pan Herb-Parmesan Turkey Meatballs, Potatoes & Broccoli (oven)
- w2_sun: Sheet-Pan Herb-Butter Pork Tenderloin, Smashed Potatoes & Green Beans (oven)
- w2_mon: 20-Minute Sesame-Ginger Ground Beef & Broccoli Bowls (quick)
- w2_tue: 15-Minute Glazed Pork, Carrot & Scallion Rice Bowls (quick, uses w2_sun)
- w2_wed: Slow-Cooker Mild Beef & Green Pepper Chili (slow)
- w2_thu: Pan-Seared Lemon-Butter Chicken Cutlets & Parmesan Spinach Pasta (quick)
- w2_fri: Loaded Mild Chili & Aged-Cheddar Baked Potatoes (quick, uses w2_wed)
- w2_sat: Sheet-Pan Lime-Cumin Steak Fajitas with Green Peppers (oven)
- v_eatout: No Cooked Meal Tonight (0 groceries! Use whenever family says no cooked meal / eating out / night off / busy / traveling)
- v_weddingsoup: Slow-Cooker Parmesan Meatball, Carrot & Spinach Wedding Soup (slow, soup)
- v_chowder: Slow-Cooker Velvety Chicken, Potato & Cheddar Chowder (slow, soup/chowder)
- v_chicken_rice_soup: Slow-Cooker Lemony Chicken, Carrot & Jasmine Rice Soup (slow, soup)
- v_tenders: Crispy Oven Parmesan Chicken Tenders & Roasted Carrot Fries (oven)
- v_lemon_thighs: Sheet-Pan Crispy Lemon-Herb Chicken Thighs & Golden Potatoes (oven)
- v_teriyaki: 20-Minute Teriyaki Ground Turkey & Green Bean Rice Bowls (quick)
- v_mongolian_beef: 20-Minute Crispy Mongolian-Style Flank Steak & Scallion Greens (quick)
- v_shrimp_scampi: Lemon-Butter & Parmesan Shrimp Pasta — Low-FODMAP Scampi (quick)
- v_pulled_chicken: Slow-Cooker Maple-Dijon Pulled Chicken & Crispy Potato Wedges (slow)
- v_pork_chops: Cast-Iron Rosemary-Butter Pork Chops, Mashed Potatoes & Carrots (quick)
- v_turkey_tacos: 20-Minute Crispy Ground Turkey & Aged-Cheddar Tacos (quick)
- v_smash_burgers: Cast-Iron Cheddar Smash Burgers & Crispy Oven Fries (quick)
- v_steakbites: Herb-Butter Sirloin Steak Bites, Crispy Diced Potatoes & Broccoli (quick)
- v_eggroll: 15-Minute "Egg Roll in a Bowl" Crispy Pork Skillet (quick)
- v_pizzas: Crispy Thin-Crust Corn Tortilla Bar Pizzas (quick/oven)

If creating a brand-new recipe not in the built-in list, it MUST be a complete, self-contained 4-serving US Imperial recipe inside the app under `newCustomMeals` keyed by a unique `"custom_<slug>"`:
{
  "id": "custom_<slug>", "source": "Chef AI", "servings": 4, "prepTime": "15 mins", "cookTime": "20 mins",
  "imgKey": "<closest key from: sun, mon, tue, wed, thu, fri, sat, w2_sun, w2_mon, w2_tue, w2_wed, w2_thu, w2_fri, w2_sat, v_tenders, v_teriyaki, v_steakbites, v_chowder, v_eggroll, v_pizzas, v_deep_dish_pizza, v_mac_cheese, v_weddingsoup, v_lemon_thighs, v_mongolian_beef, v_shrimp_scampi, v_pulled_chicken, v_pork_chops, v_turkey_tacos, v_chicken_rice_soup, v_smash_burgers, v_eatout>",
  "pace": "Quick <=25m | Oven | Slow Cooker", "category": "quick | oven | slow", "time": "15m prep · 20m cook",
  "title": "...", "blurb": "...",
  "sourceName": "Chef AI Original (Low-FODMAP)", "sourceUrl": "",
  "repurposeBadge": "Chef AI · 4 Servings", "repurposeNote": "...",
  "nutrition": { "calories": 520, "protein": "38g", "carbs": "40g", "fat": "22g", "saturatedFat": "8g", "fiber": "4g", "sodium": "640mg" },
  "ingredients": ["1.5 lb ...", "2 tbsp salted butter", "1 tsp kosher salt", "...(8-12 complete US Imperial ingredients with Low-FODMAP swaps already baked in)"],
  "steps": ["Step 1 instructions in °F and US Imperial...", "Step 2...", "...(5-7 clear, straightforward cooking steps)"],
  "swaps": ["..."],
  "groceries": [{"aisle": "Meat & Seafood | Produce | Dairy & Eggs (Hard Cheese & Butter) | Pantry, Pasta & Grains", "name": "Single ingredient name (US Imperial amount)"}],
  "emerson": "...", "emersonShort": "Emerson Favorite | Easy Backup OK", "emersonBackup": false
}
If customizing a calendar week's hero metadata, add it under `newCustomWeeks` keyed by its ISO Sunday date `"YYYY-MM-DD"`:
{
  "2026-12-27": { "heroTitle": "...", "heroDesc": "...", "defaultSlots": ["...", ...(7 IDs)] }
}

Respond ONLY with valid JSON matching this structure:
{
  "activeWeek": "YYYY-MM-DD",
  "updatedSlots": { "YYYY-MM-DD": [7 IDs] },
  "newCustomMeals": {},
  "newCustomWeeks": {},
  "chefBanner": "Concise 1-sentence confirmation of the updates made for the family.",
  "noteStatuses": { "<timestamp>": "✓ Auto-Applied by Chef AI (<short summary>)" }
}
"""


def parse_json_safely(raw: str, label: str = "response"):
    cleaned = raw.strip()
    if cleaned.startswith("```"):
        lines = cleaned.splitlines()
        if lines and lines[0].startswith("```"):
            lines = lines[1:]
        if lines and lines[-1].strip().startswith("```"):
            lines = lines[:-1]
        cleaned = "\n".join(lines).strip()
    try:
        return json.loads(cleaned)
    except Exception as exc:
        raise RuntimeError(f"Non-JSON {label}: {raw[:300]!r}") from exc


def http_json(url, method="GET", payload=None, headers=None):
    hdrs = {"User-Agent": "TheFamilyTable-ChefWatcher/1.0", **(headers or {})}
    data = None
    if payload is not None:
        data = json.dumps(payload).encode("utf-8")
        hdrs.setdefault("Content-Type", "application/json")
    req = urllib.request.Request(url, data=data, headers=hdrs, method=method)
    try:
        with urllib.request.urlopen(req, timeout=45) as resp:
            raw = resp.read().decode("utf-8")
            if not raw.strip():
                raise RuntimeError(f"Empty response ({resp.status}) from {url}")
            return parse_json_safely(raw, f"HTTP {resp.status} from {url}")
    except urllib.error.HTTPError as e:
        err_body = e.read().decode("utf-8", errors="replace")[:400]
        raise RuntimeError(f"HTTP {e.code} from {url}: {err_body}") from e


DAY_ALIASES = {
    "sunday": 0, "sun": 0,
    "monday": 1, "mon": 1,
    "tuesday": 2, "tue": 2, "tues": 2,
    "wednesday": 3, "wed": 3, "weds": 3,
    "thursday": 4, "thu": 4, "thur": 4, "thurs": 4,
    "friday": 5, "fri": 5,
    "saturday": 6, "sat": 6,
}

KEYWORD_TO_MEAL = [
    (["no cooked meal", "no meal", "eat out", "eating out", "night off", "going out", "restaurant", "no dinner", "skip dinner", "traveling", "leftover"], "v_eatout"),
    (["chowder", "potato soup", "creamy soup"], "v_chowder"),
    (["chicken rice soup", "lemony chicken", "rice soup"], "v_chicken_rice_soup"),
    (["wedding soup", "meatball soup", "soup"], "v_weddingsoup"),
    (["chili"], "w2_wed"),
    (["pizza", "tortilla pizza"], "v_pizzas"),
    (["smash burger", "cheeseburger", "burger"], "v_smash_burgers"),
    (["tender", "nugget", "chicken finger"], "v_tenders"),
    (["lemon thigh", "chicken thigh"], "v_lemon_thighs"),
    (["pulled chicken", "bbq chicken", "maple dijon"], "v_pulled_chicken"),
    (["pork chop"], "v_pork_chops"),
    (["mongolian"], "v_mongolian_beef"),
    (["scampi", "shrimp pasta"], "v_shrimp_scampi"),
    (["turkey taco"], "v_turkey_tacos"),
    (["teriyaki", "ground turkey"], "v_teriyaki"),
    (["steak bite", "sirloin bite"], "v_steakbites"),
    (["fajita"], "w2_sat"),
    (["carnitas", "pork taco", "taco"], "w1_wed"),
    (["cacio", "spaghetti"], "w1_thu"),
    (["cutlet", "lemon chicken", "penne"], "w2_thu"),
    (["fried rice"], "w1_fri"),
    (["egg roll"], "v_eggroll"),
    (["shrimp"], "w1_mon"),
    (["asian salad", "chicken salad"], "w1_tue"),
    (["meatball"], "w1_sat"),
    (["roast chicken", "mashed potato"], "w1_sun"),
    (["pork tenderloin", "smashed potato"], "w2_sun"),
    (["beef and broccoli", "beef & broccoli", "ground beef", "beef bowl"], "w2_mon"),
    (["baked potato"], "w2_fri"),
]


def smart_rule_engine(payload_obj: dict) -> dict:
    """Zero-key deterministic natural-language Chef Engine fallback."""
    import re
    cur = payload_obj.get("currentState") or {}
    cal_win = get_calendar_window()
    wk = normalize_week_key(cur.get("week") or cal_win["thisWeekSunday"])
    slots_map = {k: list(v) for k, v in migrate_week_dict(cur.get("slots") or {}).items()}
    if wk not in slots_map:
        slots_map[wk] = ["w2_sun", "w2_mon", "w2_tue", "w2_wed", "w2_thu", "w2_fri", "w2_sat"]

    reviews = payload_obj.get("familyRatingsAndNotes") or {}
    new_weeks = {}
    note_statuses = {}
    summaries = []

    for post in payload_obj.get("newPostsToApply") or []:
        ts = post.get("ts", "")
        raw_text = post.get("text", "")
        ctx = post.get("context", "")
        low = raw_text.lower()

        target_wk = wk
        m_tag = re.search(r"week=([0-9]{4}-[0-9]{2}-[0-9]{2}|w[1-3])", raw_text)
        m_ctx = re.search(r"([0-9]{4}-[0-9]{2}-[0-9]{2})", ctx)
        if m_tag:
            target_wk = normalize_week_key(m_tag.group(1))
        elif m_ctx:
            target_wk = normalize_week_key(m_ctx.group(1))
        if target_wk not in slots_map:
            slots_map[target_wk] = ["w2_sun", "w2_mon", "w2_tue", "w2_wed", "w2_thu", "w2_fri", "w2_sat"]

        # Check if asking to refresh third/upcoming week
        if "week 3" in low or "upcoming week" in low:
            keepers = [
                mid for mid, r in reviews.items()
                if (r.get("stars", 0) >= 4 or r.get("verdict") == "Keeper") and mid != "v_eatout"
            ]
            base_pool = keepers + ["v_lemon_thighs", "v_mongolian_beef", "v_shrimp_scampi", "v_chowder", "v_smash_burgers", "v_pulled_chicken", "w1_sun"]
            dedup = []
            for m in base_pool:
                if m not in dedup:
                    dedup.append(m)
            w3_slots = dedup[:7]
            third_key = cal_win["thirdWeekSunday"]
            new_weeks[third_key] = {
                "heroTitle": "Family Keepers & fresh Vault favorites.",
                "heroDesc": "Auto-built by Cloud Chef AI around your highest-rated Keepers and Low-FODMAP Vault picks.",
                "defaultSlots": w3_slots,
            }
            slots_map[third_key] = list(w3_slots)
            wk = third_key
            msg = f"✓ Auto-Built Week of {third_key}"
            note_statuses[ts] = msg
            summaries.append(f"Built Week of {third_key} from your Keepers & Vault favorites")
            continue

        # Detect target days mentioned in the post
        tokens = re.findall(r"[a-z]+", low)
        matched_days = []
        for tok in tokens:
            if tok in DAY_ALIASES and DAY_ALIASES[tok] not in matched_days:
                matched_days.append(DAY_ALIASES[tok])

        # Detect target meal intent
        chosen_meal = None
        for phrases, meal_id in KEYWORD_TO_MEAL:
            if any(p in low for p in phrases):
                chosen_meal = meal_id
                break

        if matched_days and chosen_meal:
            day_names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
            for d_idx in matched_days:
                slots_map[target_wk][d_idx] = chosen_meal
            d_str = ", ".join(day_names[d] for d in matched_days)
            note_statuses[ts] = f"✓ Auto-Applied ({target_wk} {d_str} → {chosen_meal})"
            summaries.append(f"Updated {d_str} ({target_wk})")
        else:
            note_statuses[ts] = "✓ Logged for Chef AI"
            summaries.append("Logged family feedback note")

    banner = ("Cloud Chef AI: " + "; ".join(summaries) + ".") if summaries else ""
    return {
        "activeWeek": wk,
        "updatedSlots": slots_map,
        "newCustomMeals": {},
        "newCustomWeeks": new_weeks,
        "chefBanner": banner,
        "noteStatuses": note_statuses,
    }


def discover_gemini_flash_models(gemini_key: str) -> list:
    """Auto-discover active flash-lite / flash generateContent models if named versions rotate."""
    try:
        listing = http_json(f"https://generativelanguage.googleapis.com/v1beta/models?key={gemini_key}")
        candidates = []
        for m in listing.get("models") or []:
            methods = m.get("supportedGenerationMethods") or []
            name = (m.get("name") or "").replace("models/", "")
            if "generateContent" in methods and "gemini" in name and "flash" in name and "tts" not in name and "image" not in name:
                candidates.append(name)
        candidates.sort(key=lambda n: (0 if "flash-lite" in n else 1, n), reverse=False)
        return candidates[:3]
    except Exception as exc:
        print(f"Model discovery warning: {exc}")
        return []


def call_low_tier_llm(user_payload: str) -> dict:
    gemini_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if gemini_key:
        candidate_models = ["gemini-3.5-flash-lite", "gemini-3.5-flash", "gemini-2.5-flash-lite"]
        tried = set()
        for phase in ("preferred", "discovered"):
            models = candidate_models if phase == "preferred" else discover_gemini_flash_models(gemini_key)
            for model_id in models:
                if model_id in tried:
                    continue
                tried.add(model_id)
                try:
                    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_id}:generateContent?key={gemini_key}"
                    body = {
                        "systemInstruction": {"parts": [{"text": SYSTEM_PROMPT}]},
                        "contents": [{"role": "user", "parts": [{"text": user_payload}]}],
                        "generationConfig": {"responseMimeType": "application/json", "temperature": 0.2},
                    }
                    res = http_json(url, method="POST", payload=body)
                    text = res["candidates"][0]["content"]["parts"][0]["text"]
                    print(f"Used Gemini model: {model_id}")
                    return parse_json_safely(text, f"Gemini ({model_id}) content")
                except Exception as exc:
                    print(f"Gemini {model_id} error: {exc}")

    print("Using built-in Smart Chef Engine (add GEMINI_API_KEY secret for full generative custom recipes).")
    return smart_rule_engine(json.loads(user_payload))


def main():
    with open(STATE_FILE, "r", encoding="utf-8") as f:
        watcher_state = json.load(f)

    cloud = http_json(SYNC_URL, method="GET")
    if not cloud.get("ok"):
        print("Sync endpoint did not return ok=true")
        return 0

    cloud_state = cloud.get("state") or {}
    cloud_applied = cloud_state.get("appliedNotes") or {}
    processed = set(watcher_state.get("processedTimestamps", [])) | set(cloud_applied.keys())

    inbox = cloud.get("inbox") or []
    pending = [
        item for item in inbox
        if item.get("ts")
        and item.get("text", "").strip()
        and item["ts"] not in processed
        and not str(item.get("status", "")).startswith("✓")
    ]

    cal_win = get_calendar_window()

    if not pending:
        if os.environ.get("SMOKE_TEST_LLM") == "true":
            sample_wk = cal_win["nextWeekSunday"]
            sample = call_low_tier_llm(json.dumps({
                "calendarWindow": cal_win,
                "currentState": {"week": sample_wk, "slots": {sample_wk: ["w2_sun","v_eatout","v_eatout","v_weddingsoup","w2_thu","w2_mon","w2_sat"]}},
                "newPostsToApply": [{"ts": "test", "author": "Husband", "context": f"Sun ({sample_wk})", "text": f"[NEW_RECIPE week={sample_wk} day=5 pace=quick] Make a brand new quick 4-serving maple-soy glazed chicken breast & green bean skillet for Friday"}]
            }))
            print("SMOKE_TEST_SUCCESS:", json.dumps(sample))
            return 0
        print("No new posts in AI_Inbox — nothing to do.")
        return 0

    print(f"Found {len(pending)} new family post(s) to process!")
    raw_state = cloud_state or {
        "week": cal_win["thisWeekSunday"],
        "slots": {
            "2026-12-13": ["w1_sun", "w1_mon", "w1_tue", "w1_wed", "w1_thu", "w1_fri", "w1_sat"],
            "2026-12-20": ["w2_sun", "w2_mon", "w2_tue", "w2_wed", "w2_thu", "w2_fri", "w2_sat"],
        },
        "checked": [],
        "customItems": {},
    }
    current_state = {
        **raw_state,
        "week": normalize_week_key(raw_state.get("week")),
        "slots": migrate_week_dict(raw_state.get("slots") or {}),
        "customItems": migrate_week_dict(raw_state.get("customItems") or {}),
    }
    reviews = cloud.get("reviews") or {}
    existing_overrides = watcher_state.get("aiOverrides") or {"customMeals": {}, "customWeeks": {}, "chefBanner": ""}

    existing_meals_clean = {
        k: v
        for k, v in {**(existing_overrides.get("customMeals") or {}), **(current_state.get("userMeals") or {})}.items()
        if k not in DEPRECATED_MEAL_IDS and isinstance(v, dict)
    }
    existing_weeks_clean = {
        **migrate_week_dict(existing_overrides.get("customWeeks") or {}),
        **migrate_week_dict(current_state.get("customWeeks") or {}),
    }

    prompt_data = json.dumps({
        "calendarWindow": cal_win,
        "currentState": current_state,
        "existingCustomMeals": existing_meals_clean,
        "existingCustomWeeks": existing_weeks_clean,
        "familyRatingsAndNotes": reviews,
        "newPostsToApply": pending,
    }, indent=2)

    result = call_low_tier_llm(prompt_data)
    print("LLM Decision:", json.dumps(result, indent=2))

    import re

    valid_img_keys = {
        "sun", "mon", "tue", "wed", "thu", "fri", "sat",
        "w1_sun", "w1_mon", "w1_tue", "w1_wed", "w1_thu", "w1_fri", "w1_sat",
        "w2_sun", "w2_mon", "w2_tue", "w2_wed", "w2_thu", "w2_fri", "w2_sat",
        "v_tenders", "v_teriyaki", "v_steakbites", "v_chowder", "v_eggroll",
        "v_pizzas", "v_deep_dish_pizza", "v_mac_cheese", "v_weddingsoup",
        "v_lemon_thighs", "v_mongolian_beef", "v_shrimp_scampi", "v_pulled_chicken",
        "v_pork_chops", "v_turkey_tacos", "v_chicken_rice_soup", "v_smash_burgers",
        "v_eatout",
    }

    def clean_text(txt: str) -> str:
        if not isinstance(txt, str):
            return ""
        # Strip parenthetical metric conversions e.g. (220°C), (200 g), (250ml)
        txt = re.sub(r"\s*\(\s*\d+(?:\.\d+)?\s*(?:°\s*C|C\b|g\b|kg\b|ml\b|mL\b|L\b)\s*\)", "", txt)
        # Replace any accidental soft mozzarella mention with Low-FODMAP hard aged white sharp cheddar
        txt = re.sub(r"(?:low-moisture\s+)?mozzarella(?:\s+cheese)?", "aged white sharp cheddar cheese", txt, flags=re.I)
        return txt.strip()

    def norm_aisle(raw_aisle: str, item_name: str = "") -> str:
        a = (raw_aisle or "").lower()
        s = (item_name or "").lower()
        if any(k in a for k in ("meat", "seafood", "poultry")):
            return "Meat & Seafood"
        if any(k in a for k in ("produce", "veg", "fruit")):
            return "Produce"
        if any(k in a for k in ("dairy", "cheese", "egg", "butter")):
            return "Dairy & Eggs (Hard Cheese & Butter)"
        if any(k in a for k in ("pantry", "pasta", "grain", "bakery", "spice")):
            return "Pantry, Pasta & Grains"
        if any(k in s for k in ("chicken", "beef", "steak", "pork", "turkey", "shrimp", "pepperoni", "sausage")):
            return "Meat & Seafood"
        if any(k in s for k in ("butter", "parmesan", "pecorino", "cheddar", "cheese", "egg")):
            return "Dairy & Eggs (Hard Cheese & Butter)"
        if any(k in s for k in ("potato", "broccoli", "spinach", "carrot", "lettuce", "bean", "pepper", "lemon", "lime", "scallion", "ginger")):
            return "Produce"
        return "Pantry, Pasta & Grains"

    raw_updated_slots = result.get("updatedSlots") or {}
    sanitized_new_meals = {}
    id_remap = {"custom_thick_crust_pizza": "custom_chicago_deep_dish_pizza"}

    for raw_id, meal in (result.get("newCustomMeals") or {}).items():
        if not isinstance(meal, dict) or raw_id in DEPRECATED_MEAL_IDS:
            continue
        final_id = raw_id if str(raw_id).startswith("custom_") else f"custom_{raw_id}"
        if final_id in existing_meals_clean and existing_meals_clean[final_id].get("title") != meal.get("title"):
            suffix = datetime.datetime.now(datetime.timezone.utc).strftime("%H%M%S")
            final_id = f"{final_id}_{suffix}"
            id_remap[raw_id] = final_id
        meal["id"] = final_id
        meal["source"] = meal.get("source") or "Chef AI"
        meal["servings"] = 4
        title_low = (meal.get("title") or "").lower()
        if ("thick" in title_low or "deep" in title_low or "chicago" in title_low) and "pizza" in title_low:
            meal["imgKey"] = "v_deep_dish_pizza"
        elif "mac" in title_low and "cheese" in title_low:
            meal["imgKey"] = "v_mac_cheese"
        elif meal.get("imgKey") not in valid_img_keys:
            meal["imgKey"] = "w2_sun"
        meal["title"] = clean_text(meal.get("title") or "Chef AI Custom Low-FODMAP Dinner")
        meal["blurb"] = clean_text(meal.get("blurb") or "")
        meal["ingredients"] = [clean_text(x) for x in (meal.get("ingredients") or []) if clean_text(x)]
        meal["steps"] = [clean_text(x) for x in (meal.get("steps") or []) if clean_text(x)]
        meal["swaps"] = [clean_text(x) for x in (meal.get("swaps") or []) if clean_text(x)]
        cleaned_groc = []
        for g in (meal.get("groceries") or []):
            if isinstance(g, dict) and g.get("name"):
                nm = clean_text(g["name"])
                cleaned_groc.append({"aisle": norm_aisle(g.get("aisle", ""), nm), "name": nm})
        meal["groceries"] = cleaned_groc
        sanitized_new_meals[final_id] = meal

    # Merge updates safely under normalized ISO Sunday week keys
    updated_slots = {
        wk_k: [id_remap.get(x, x) for x in sl]
        for wk_k, sl in current_state.get("slots", {}).items()
        if isinstance(sl, list) and len(sl) == 7
    }
    for wk_id, sl in raw_updated_slots.items():
        if isinstance(sl, list) and len(sl) == 7:
            norm_wk = normalize_week_key(wk_id)
            updated_slots[norm_wk] = [id_remap.get(x, x) for x in sl]

    custom_meals = {
        **existing_meals_clean,
        **sanitized_new_meals,
    }
    custom_weeks = {
        **existing_weeks_clean,
        **migrate_week_dict(result.get("newCustomWeeks") or {}),
    }
    banner = clean_text(result.get("chefBanner") or current_state.get("chefBanner") or existing_overrides.get("chefBanner", ""))

    applied_notes = {**(watcher_state.get("appliedNotes") or {}), **cloud_applied}
    note_statuses = result.get("noteStatuses") or {}
    for item in pending:
        ts = item["ts"]
        processed.add(ts)
        applied_notes[ts] = note_statuses.get(ts, "✓ Auto-Applied by Cloud Chef AI")

    req_week = normalize_week_key(result.get("activeWeek")) if result.get("activeWeek") else None
    new_week = req_week if (req_week and req_week in migrate_week_dict(result.get("newCustomWeeks") or {})) else current_state.get("week", cal_win["thisWeekSunday"])
    new_state = {
        "week": normalize_week_key(new_week),
        "slots": updated_slots,
        "checked": current_state.get("checked", []),
        "customItems": current_state.get("customItems", {}),
        "userMeals": custom_meals,
        "customWeeks": custom_weeks,
        "appliedNotes": applied_notes,
        "chefBanner": banner,
    }

    # Push updated state back to Google Sheet via Apps Script POST (0-delay instant status & recipe sync!)
    post_req = urllib.request.Request(
        SYNC_URL,
        data=json.dumps({"state": new_state}).encode("utf-8"),
        headers={"Content-Type": "text/plain;charset=utf-8"},
        method="POST",
    )
    with urllib.request.urlopen(post_req, timeout=30) as resp:
        print("Synced new state to Google Sheet:", resp.read().decode("utf-8"))

    # Update cloud_watcher_state.json for GitHub Pages backup
    watcher_state["processedTimestamps"] = sorted(processed)
    watcher_state["appliedNotes"] = applied_notes
    watcher_state["aiOverrides"] = {
        "customMeals": custom_meals,
        "customWeeks": custom_weeks,
        "chefBanner": banner,
    }
    watcher_state["lastWatcherRun"] = datetime.datetime.now(datetime.timezone.utc).isoformat()

    with open(STATE_FILE, "w", encoding="utf-8") as f:
        json.dump(watcher_state, f, indent=2)

    print("Updated cloud_watcher_state.json successfully!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
