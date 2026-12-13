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

SYSTEM_PROMPT = """You are Chef AI for "The Family Table", a custom family dinner app.
Household: 2 Adults + Emerson (age 15, picky eater; prefers separate components; likes non-spicy chili/soups, pasta, pizza, tacos, Chinese food; 2-3 backup nights/wk OK).
Max active prep: 45 minutes.

STRICT LOW-FODMAP & DIETARY RULES (NEVER VIOLATE):
- NO onions, NO fresh garlic cloves, NO celery, NO peas, NOTHING spicy (no chili flakes, cayenne, jalapeño, hot sauce), NO honey.
- Minimal tomato: max 1x/week small amount (1-2 tbsp) of tomato paste; no marinara or canned tomato sauces.
- Dairy: Hard cheeses ONLY (Parmesan, Pecorino Romano, aged sharp cheddar) and butter. NO milk, heavy cream, sour cream, cream cheese, or ricotta.
- Allowed flavor builders: garlic powder, onion powder, scallion greens (green tops only), dried herbs & spices, lemon/lime/orange, soy sauce, ginger, toasted sesame oil, pure maple syrup or brown sugar.
- House staples always on hand: broccoli, spinach, carrots, lettuce, green beans. Also great: green bell peppers, potatoes, rice, GF/regular pasta, corn tortillas.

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
- v_eatout: Eating Out — Kitchen Night Off (0 groceries! Use whenever family says eating out / night off / busy / traveling)
- v_weddingsoup: Slow-Cooker Parmesan Meatball, Carrot & Spinach Wedding Soup (slow, soup)
- v_chowder: Slow-Cooker Velvety Chicken, Potato & Cheddar Chowder (slow, soup/chowder)
- v_tenders: Crispy Oven Parmesan Chicken Tenders & Roasted Carrot Fries (oven)
- v_teriyaki: 20-Minute Teriyaki Ground Turkey & Green Bean Rice Bowls (quick)
- v_steakbites: Herb-Butter Sirloin Steak Bites, Crispy Diced Potatoes & Broccoli (quick)
- v_eggroll: 15-Minute "Egg Roll in a Bowl" Crispy Pork Skillet (quick)
- v_pizzas: Crispy Thin-Crust Corn Tortilla Bar Pizzas (quick/oven)

If creating a brand-new recipe not in the built-in list, add it under `newCustomMeals` keyed by `"custom_<slug>"` with fields:
{
  "id": "custom_<slug>", "source": "Chef AI",
  "imgKey": "<closest key from: sun, mon, tue, wed, thu, fri, sat, w2_sun, w2_mon, w2_tue, w2_wed, w2_thu, w2_fri, w2_sat, v_tenders, v_teriyaki, v_steakbites, v_chowder, v_eggroll, v_pizzas, v_weddingsoup, v_eatout>",
  "pace": "Quick <=25m | Oven | Slow Cooker", "category": "quick | oven | slow", "time": "15m prep · 20m cook",
  "title": "...", "blurb": "...", "nytTitle": "...", "nytSearch": "...",
  "repurposeBadge": "Chef AI Custom", "repurposeNote": "...",
  "swaps": ["..."], "ingredients": ["..."],
  "groceries": [{"aisle": "Meat & Seafood | Produce | Dairy & Eggs (Hard Cheese & Butter) | Pantry, Pasta & Grains", "name": "..."}],
  "emerson": "...", "emersonShort": "Emerson Favorite | Easy Backup OK", "emersonBackup": false
}
If creating a brand-new week (e.g. Week 3 -> key "w3"), add it under `newCustomWeeks`:
{
  "w3": { "label": "Week 3", "heroTitle": "...", "heroDesc": "...", "defaultSlots": ["...", ...(7 IDs)] }
}

Respond ONLY with valid JSON matching this structure:
{
  "activeWeek": "w1 or w2 or w3...",
  "updatedSlots": { "w1": [7 IDs], "w2": [7 IDs] },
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


def call_low_tier_llm(user_payload: str) -> dict:
    gemini_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if gemini_key:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key={gemini_key}"
        body = {
            "systemInstruction": {"parts": [{"text": SYSTEM_PROMPT}]},
            "contents": [{"role": "user", "parts": [{"text": user_payload}]}],
            "generationConfig": {"responseMimeType": "application/json", "temperature": 0.2},
        }
        res = http_json(url, method="POST", payload=body)
        text = res["candidates"][0]["content"]["parts"][0]["text"]
        return parse_json_safely(text, "Gemini content")

    gh_token = os.environ.get("GITHUB_TOKEN", "").strip()
    if gh_token:
        url = "https://models.github.ai/inference/chat/completions"
        body = {
            "model": "openai/gpt-4o-mini",
            "temperature": 0.2,
            "messages": [
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": user_payload},
            ],
        }
        res = http_json(
            url,
            method="POST",
            payload=body,
            headers={
                "Authorization": f"Bearer {gh_token}",
                "Accept": "application/vnd.github+json",
                "X-GitHub-Api-Version": "2022-11-28",
            },
        )
        content = res["choices"][0]["message"]["content"]
        return parse_json_safely(content, "GitHub Models content")

    raise RuntimeError("Neither GEMINI_API_KEY nor GITHUB_TOKEN is set.")


def main():
    with open(STATE_FILE, "r", encoding="utf-8") as f:
        watcher_state = json.load(f)

    processed = set(watcher_state.get("processedTimestamps", []))
    cloud = http_json(SYNC_URL, method="GET")
    if not cloud.get("ok"):
        print("Sync endpoint did not return ok=true")
        return 0

    inbox = cloud.get("inbox") or []
    pending = [
        item for item in inbox
        if item.get("ts")
        and item.get("text", "").strip()
        and item["ts"] not in processed
        and not str(item.get("status", "")).startswith("✓")
    ]

    if not pending:
        if os.environ.get("SMOKE_TEST_LLM") == "true":
            sample = call_low_tier_llm(json.dumps({
                "currentState": {"week": "w2", "slots": {"w2": ["w2_sun","v_eatout","v_eatout","v_weddingsoup","w2_thu","w2_mon","w2_sat"]}},
                "newPostsToApply": [{"ts": "test", "author": "Husband", "text": "Swap Friday to crispy tortilla pizzas"}]
            }))
            print("SMOKE_TEST_SUCCESS:", json.dumps(sample))
            return 0
        print("No new posts in AI_Inbox — nothing to do.")
        return 0

    print(f"Found {len(pending)} new family post(s) to process!")
    current_state = cloud.get("state") or {
        "week": "w2",
        "slots": {
            "w1": ["w1_sun", "w1_mon", "w1_tue", "w1_wed", "w1_thu", "w1_fri", "w1_sat"],
            "w2": ["w2_sun", "w2_mon", "w2_tue", "w2_wed", "w2_thu", "w2_fri", "w2_sat"],
        },
        "checked": [],
        "customItems": {"w1": [], "w2": []},
    }
    reviews = cloud.get("reviews") or {}
    existing_overrides = watcher_state.get("aiOverrides") or {"customMeals": {}, "customWeeks": {}, "chefBanner": ""}

    prompt_data = json.dumps({
        "currentState": current_state,
        "existingCustomMeals": existing_overrides.get("customMeals", {}),
        "existingCustomWeeks": existing_overrides.get("customWeeks", {}),
        "familyRatingsAndNotes": reviews,
        "newPostsToApply": pending,
    }, indent=2)

    result = call_low_tier_llm(prompt_data)
    print("LLM Decision:", json.dumps(result, indent=2))

    # Merge updates safely
    updated_slots = {**current_state.get("slots", {}), **(result.get("updatedSlots") or {})}
    # Validate every week has 7 slots
    for wk_id, sl in list(updated_slots.items()):
        if not isinstance(sl, list) or len(sl) != 7:
            del updated_slots[wk_id]

    new_week = result.get("activeWeek") or current_state.get("week", "w2")
    new_state = {
        "week": new_week,
        "slots": updated_slots,
        "checked": current_state.get("checked", []),
        "customItems": current_state.get("customItems", {"w1": [], "w2": []}),
    }

    # Push updated state back to Google Sheet via Apps Script POST
    post_req = urllib.request.Request(
        SYNC_URL,
        data=json.dumps({"state": new_state}).encode("utf-8"),
        headers={"Content-Type": "text/plain;charset=utf-8"},
        method="POST",
    )
    with urllib.request.urlopen(post_req, timeout=30) as resp:
        print("Synced new state to Google Sheet:", resp.read().decode("utf-8"))

    # Update cloud_watcher_state.json for GitHub Pages
    custom_meals = {**existing_overrides.get("customMeals", {}), **(result.get("newCustomMeals") or {})}
    custom_weeks = {**existing_overrides.get("customWeeks", {}), **(result.get("newCustomWeeks") or {})}
    banner = result.get("chefBanner") or existing_overrides.get("chefBanner", "")

    applied_notes = watcher_state.get("appliedNotes", {})
    note_statuses = result.get("noteStatuses") or {}
    for item in pending:
        ts = item["ts"]
        processed.add(ts)
        applied_notes[ts] = note_statuses.get(ts, "✓ Auto-Applied by Cloud Chef AI")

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
