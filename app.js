/* ==========================================================================
   The Family Table v3 — Custom iOS Food App
   1-Tap Meal Swapper · Auto-Computed Groceries · Ratings · Direct Chef AI Sync
   ========================================================================== */

const IMAGE_SOURCES = window.__EMBEDDED_IMAGES__ || {
  sun: 'images/sun.jpg',
  mon: 'images/mon.jpg',
  tue: 'images/tue.jpg',
  wed: 'images/wed.jpg',
  thu: 'images/thu.jpg',
  fri: 'images/fri.jpg',
  sat: 'images/sat.jpg',
  w2_sun: 'images/w2_sun.jpg',
  w2_mon: 'images/w2_mon.jpg',
  w2_tue: 'images/w2_tue.jpg',
  w2_wed: 'images/w2_wed.jpg',
  w2_thu: 'images/w2_thu.jpg',
  w2_fri: 'images/w2_fri.jpg',
  w2_sat: 'images/w2_sat.jpg',
  v_tenders: 'images/v_tenders.jpg',
  v_teriyaki: 'images/v_teriyaki.jpg',
  v_steakbites: 'images/v_steakbites.jpg',
  v_chowder: 'images/v_chowder.jpg',
  v_eggroll: 'images/v_eggroll.jpg',
  v_pizzas: 'images/v_pizzas.jpg',
  v_eatout: 'images/v_eatout.jpg',
  v_weddingsoup: 'images/v_weddingsoup.jpg',
  v_lemon_thighs: 'images/v_lemon_thighs.jpg',
  v_mongolian_beef: 'images/v_mongolian_beef.jpg',
  v_shrimp_scampi: 'images/v_shrimp_scampi.jpg',
  v_pulled_chicken: 'images/v_pulled_chicken.jpg',
  v_pork_chops: 'images/v_pork_chops.jpg',
  v_turkey_tacos: 'images/v_turkey_tacos.jpg',
  v_chicken_rice_soup: 'images/v_chicken_rice_soup.jpg',
  v_smash_burgers: 'images/v_smash_burgers.jpg',
  v_mac_cheese: 'images/v_mac_cheese.jpg',
  v_deep_dish_pizza: 'images/v_deep_dish_pizza.jpg',
  w1_sun: 'images/sun.jpg',
  w1_mon: 'images/mon.jpg',
  w1_tue: 'images/tue.jpg',
  w1_wed: 'images/wed.jpg',
  w1_thu: 'images/thu.jpg',
  w1_fri: 'images/fri.jpg',
  w1_sat: 'images/sat.jpg'
};

const DAYS_OF_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DEFAULT_DAY_PACE = ['oven', 'quick', 'quick', 'slow', 'quick', 'quick', 'oven'];

/* ---------- Master Recipe Catalog (20 Dishes w/ Per-Recipe Grocery Items) ---------- */

const BASE_RECIPES = {
  "w1_sun": {
    "id": "w1_sun",
    "source": "Week 1",
    "imgKey": "sun",
    "servings": 4,
    "prepTime": "20 mins",
    "cookTime": "60 mins",
    "pace": "Oven · Anchor",
    "category": "oven",
    "time": "20m prep · 60m oven",
    "title": "Crispy Parmesan Roast Chicken & Butter-Broth Mashed Potatoes",
    "blurb": "Golden lemon-and-rosemary Parmesan-crusted roast chicken with caramelized carrots and silky milk-free mashed Yukon Gold potatoes.",
    "sourceName": "RecipeTin Eats & Melissa Clark Style (Adapted Low-FODMAP)",
    "sourceUrl": "https://www.recipetineats.com/roast-chicken/",
    "repurposeBadge": "Extra Chicken → Salads/Bowls",
    "repurposeNote": "Sized with a 4.5 to 5 lb whole bird so you plate 4 hearty dinner servings tonight PLUS yield about 3 cups (12 oz) of chilled shredded roast chicken for Tuesday's Crunchy Asian Chicken Salad.",
    "nutrition": {
      "calories": 660,
      "protein": "44g",
      "carbs": "49g",
      "fat": "32g",
      "saturatedFat": "13g",
      "fiber": "6g",
      "sodium": "760mg"
    },
    "ingredients": [
      "1 whole chicken (4.5 to 5 lb), giblets removed and patted very dry inside and out",
      "1 medium lemon, finely zested (about 1.5 tsp zest) and halved",
      "2.5 tsp Diamond Crystal kosher salt (or 1.75 tsp fine sea salt), divided",
      "1 tsp freshly ground black pepper, divided",
      "1.5 tsp dried crushed rosemary (plus 3 fresh rosemary sprigs for the cavity, optional)",
      "1/2 tsp garlic powder",
      "1/2 tsp onion powder",
      "2.5 tbsp extra-virgin olive oil, divided",
      "2/3 cup finely grated Parmesan cheese, divided (1/3 cup for chicken crust, 1/3 cup for potatoes)",
      "1 lb medium carrots, peeled, halved crosswise, and thick tops halved lengthwise",
      "2 lb Yukon Gold potatoes, peeled and cut into 1.5-inch chunks",
      "4 tbsp (1/2 stick) salted butter, cut into pieces",
      "2/3 cup warm low-FODMAP chicken broth (certified onion- and garlic-free), plus a splash more as needed"
    ],
    "steps": [
      "Heat the oven to 425°F with a rack in the center. Line a large rimmed sheet pan or roasting pan with parchment or foil for easy cleanup.",
      "In a small bowl, stir together the lemon zest, 2 tsp kosher salt, 3/4 tsp black pepper, dried rosemary, garlic powder, and onion powder. Pat the chicken completely dry with paper towels, then rub the seasoned lemon-herb salt evenly all over the skin and inside the cavity. Stuff 1 juiced or halved lemon piece and optional rosemary sprigs inside the cavity, tuck the wing tips under, and place breast-side up in the center of the pan. Drizzle the chicken skin with 1.5 tbsp olive oil.",
      "Toss the cut carrots on the sheet pan around the chicken with the remaining 1 tbsp olive oil, 1/4 tsp kosher salt, and a pinch of black pepper, spreading them in an even layer.",
      "Roast at 425°F for 30 minutes without opening the oven. Remove the pan briefly, turn the carrots with tongs, and evenly scatter 1/3 cup finely grated Parmesan over the chicken breast and legs. Return to the oven and roast for 25 to 30 minutes more, until the Parmesan skin is deep golden-crisp and an instant-read thermometer inserted into the thickest part of the thigh registers 165°F.",
      "Meanwhile, place the Yukon Gold potatoes in a medium pot and cover with cold water by 1 inch. Add a generous pinch of salt, bring to a boil over high heat, then reduce to a gentle boil and cook for 14 to 16 minutes until fork-tender. Drain well and return the potatoes to the warm pot over low heat for 30 seconds to evaporate excess moisture.",
      "Off the heat, mash the potatoes with the 4 tbsp salted butter, 2/3 cup warm low-FODMAP chicken broth, the remaining 1/3 cup finely grated Parmesan, 1/4 tsp kosher salt, and remaining 1/4 tsp black pepper until velvety and creamy (adding 1 to 2 tbsp extra warm broth if needed).",
      "Transfer the roasted chicken to a cutting board and rest uncovered for 10 minutes so the crust stays crisp. Squeeze half of the reserved lemon into the warm pan drippings and stir. Carve 4 generous dinner portions of crispy-skinned chicken and serve alongside the butter-broth mashed potatoes and roasted carrots. Once cool, shred the remaining breast and thigh meat (about 3 cups / 12 oz) and refrigerate in an airtight container for Tuesday's salad."
    ],
    "swaps": [
      "Zero milk or heavy cream: Yukon Gold potatoes whip up ultra-silky using salted butter, warm low-FODMAP chicken broth, and aged Parmesan.",
      "Zero fresh garlic cloves or onions: pantry garlic powder, onion powder, lemon zest, and rosemary build savory roast-house aroma safely.",
      "Zero red-pepper flakes for a 100% mild, kid-approved Parmesan crust."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Whole chicken (4.5–5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Yukon Gold potatoes (2 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Lemon (1)"
      },
      {
        "aisle": "Produce",
        "name": "Carrots (1 lb — check house staples)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Parmesan cheese (2 oz / 1/2 cup grated)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Salted butter (8 tbsp / 1 stick)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Low-FODMAP chicken broth (8 oz / 1 cup)"
      }
    ],
    "emerson": "Huge family favorite — crispy roast chicken, buttery mashed potatoes, and sweet roasted carrots plated in 100% separate sections.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "w1_mon": {
    "id": "w1_mon",
    "source": "Week 1",
    "imgKey": "mon",
    "servings": 4,
    "prepTime": "15 mins",
    "cookTime": "10 mins",
    "pace": "Quick ≤25m",
    "category": "quick",
    "time": "15m prep · 10m cook",
    "title": "Maple-Soy-Ginger Glazed Shrimp & Broccoli Bowls",
    "blurb": "Glossy sweet-savory jumbo shrimp and crisp-tender bright green broccoli served over fluffy steamed jasmine rice.",
    "sourceName": "NYT Cooking — Lidey Heuck (Adapted Low-FODMAP)",
    "sourceUrl": "https://cooking.nytimes.com/recipes/1026055-honey-garlic-shrimp",
    "repurposeBadge": "Double Rice → Fried Rice",
    "repurposeNote": "Cook a double batch of jasmine rice tonight (2.5 cups dry total) so you serve half warm with tonight's bowls and chill ~3.5 cups cooked rice in the fridge for Friday's 15-Minute Fried Rice.",
    "nutrition": {
      "calories": 465,
      "protein": "35g",
      "carbs": "61g",
      "fat": "9g",
      "saturatedFat": "2g",
      "fiber": "4g",
      "sodium": "710mg"
    },
    "ingredients": [
      "1.25 cups dry jasmine rice, rinsed until water runs clear (or cook 2.5 cups dry with 3.75 cups water to stash 3.5 cups cooked rice for Friday)",
      "1.25 lb large raw shrimp (21/25 count), peeled, deveined, and patted very dry",
      "1 large head broccoli (about 1 lb), cut into bite-sized florets",
      "3 tbsp low-sodium soy sauce (or gluten-free tamari)",
      "2.5 tbsp pure maple syrup",
      "1 tbsp unseasoned rice vinegar",
      "2 tbsp cold water",
      "1.5 tsp cornstarch",
      "2 tsp freshly grated ginger (or 3/4 tsp ground ginger)",
      "1/2 tsp garlic powder",
      "1/4 tsp onion powder",
      "1.5 tbsp avocado or canola oil",
      "1 tsp toasted sesame oil",
      "4 scallions, green tops only, thinly sliced (white bulbs discarded)",
      "1 tsp toasted sesame seeds (optional)"
    ],
    "steps": [
      "Cook the rice first: combine 1.25 cups rinsed jasmine rice with 1.75 cups water and 1/4 tsp kosher salt in a medium saucepan (or 2.5 cups rice + 3.5 cups water + 1/2 tsp salt if doubling for Friday). Bring to a boil, cover tightly, reduce heat to low, and simmer for 15 minutes. Remove from heat and let steam covered for 5 minutes, then fluff with a fork. (If doubled, spread 3.5 cups cooked rice on a tray to cool quickly, then refrigerate for Friday.)",
      "While the rice simmers, whisk the glaze in a small bowl: combine the soy sauce, pure maple syrup, rice vinegar, 2 tbsp cold water, cornstarch, grated ginger, garlic powder, and onion powder until smooth.",
      "Steam the broccoli: place the broccoli florets in a microwave-safe bowl with 3 tbsp water, cover with a plate, and microwave on High for 3 to 4 minutes until bright green and crisp-tender (or steam in a covered skillet with 1/4 cup water for 3 minutes, then drain and wipe the skillet dry). Season lightly with a pinch of salt.",
      "Heat 1.5 tbsp avocado or canola oil in a large 12-inch nonstick or stainless skillet over medium-high heat until shimmering. Arrange the patted-dry shrimp in a single layer, season lightly with a pinch of salt and black pepper, and sear undisturbed for 1.5 minutes until golden-pink on the bottom.",
      "Flip the shrimp, give the maple-soy-ginger bowl a quick re-whisk so the cornstarch is suspended, and pour the sauce into the skillet. Cook, tossing constantly, for 60 to 90 seconds until the shrimp are opaque and curled and the glaze bubbles into a glossy amber coating.",
      "Remove from the heat and drizzle with 1 tsp toasted sesame oil. Spoon warm jasmine rice into 4 bowls, top with the glazed shrimp and steamed broccoli, and garnish with sliced scallion green tops and sesame seeds."
    ],
    "swaps": [
      "Pure maple syrup replaces high-FODMAP honey 1:1 for a glossy caramel glaze with zero fructose overload.",
      "Pantry garlic powder, onion powder, and fresh ginger deliver bold takeout flavor without fresh garlic cloves.",
      "Uses scallion green tops only and zero crushed red-pepper flakes so every bite stays gentle and completely mild."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Large raw shrimp, peeled & deveined (1.25 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Broccoli (1 large head — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Scallions (1 bunch, green tops only)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh ginger root (small knob, or use ground)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Jasmine rice (2.5 cups dry — double batch for Mon & Fri)"
      }
    ],
    "emerson": "Easy Backup Night: If Emerson skips shrimp, serve warm chicken nuggets or a hot dog alongside plain jasmine rice and steamed broccoli.",
    "emersonShort": "Easy Backup OK",
    "emersonBackup": true
  },
  "w1_tue": {
    "id": "w1_tue",
    "source": "Week 1",
    "imgKey": "tue",
    "servings": 4,
    "prepTime": "15 mins",
    "cookTime": "0 mins",
    "pace": "Quick · No-Cook",
    "category": "quick",
    "time": "15m prep · No cook",
    "title": "California Chicken Cafe-Style Crunchy Asian Chicken Salad",
    "blurb": "Chilled shredded roast chicken tossed with crisp romaine and iceberg, shredded carrots, toasted almonds, crispy rice noodles, and amber ginger-sesame-maple dressing.",
    "sourceName": "FoodieCrush — California Chicken Cafe Style (Adapted Low-FODMAP)",
    "sourceUrl": "https://www.foodiecrush.com/craving-chinese-chicken-salad-with-sesame-dressing/",
    "repurposeBadge": "Uses Roast Chicken",
    "dependsOn": {
      "mealId": "w1_sun",
      "fallbackAisle": "Meat & Seafood",
      "fallbackName": "Cooked shredded/rotisserie chicken breast (12 oz / ~3 cups)"
    },
    "repurposeNote": "Uses 3 cups (about 12 oz) of Sunday's chilled shredded roast chicken — zero stove or oven time required on Tuesday night.",
    "nutrition": {
      "calories": 530,
      "protein": "33g",
      "carbs": "32g",
      "fat": "30g",
      "saturatedFat": "4g",
      "fiber": "6g",
      "sodium": "540mg"
    },
    "ingredients": [
      "3 cups (about 12 oz) chilled shredded roast chicken (reserved from Sunday's roast chicken, or plain cooked chicken breast)",
      "1 large head romaine lettuce, finely chopped into bite-sized ribbons (about 5 cups)",
      "1/2 medium head iceberg lettuce, finely shredded for signature restaurant crunch (about 3 cups)",
      "1 cup peeled, finely shredded or julienned carrots (about 2 medium carrots)",
      "5 scallions, green tops only, thinly sliced on a bias (white bulbs discarded)",
      "1/2 cup sliced almonds, lightly toasted",
      "1.5 cups crispy rice noodles (crunchy chow mein noodles or gluten-free puffed rice vermicelli)",
      "1/4 cup avocado oil or canola oil",
      "1 tbsp toasted sesame oil",
      "3 tbsp unseasoned rice vinegar",
      "1.5 tbsp pure maple syrup",
      "1 tbsp low-sodium soy sauce (or gluten-free tamari)",
      "1.5 tsp freshly grated ginger (or 1/2 tsp ground ginger)",
      "1/2 tsp garlic powder",
      "1 tbsp toasted sesame seeds",
      "1/4 tsp Diamond Crystal kosher salt and 1/4 tsp freshly ground black pepper"
    ],
    "steps": [
      "Make the ginger-sesame-maple dressing: add the avocado oil, toasted sesame oil, rice vinegar, pure maple syrup, soy sauce, grated ginger, garlic powder, sesame seeds, kosher salt, and black pepper to a mason jar with a tight lid (or a small bowl). Shake vigorously for 15 seconds (or whisk well) until emulsified and glossy.",
      "If your sliced almonds aren't pre-toasted, warm them in a dry small skillet over medium heat for 2 to 3 minutes, tossing frequently until lightly golden and fragrant, then transfer immediately to a plate to cool.",
      "In an extra-large salad bowl, combine the chopped romaine, shredded iceberg lettuce, chilled shredded chicken, shredded carrots, and sliced scallion green tops.",
      "Give the dressing one quick re-shake, pour about three-quarters of it over the salad, and toss thoroughly with tongs until every leaf and strand of chicken is evenly coated. Taste and drizzle in the remaining dressing as desired.",
      "Add the toasted sliced almonds and crispy rice noodles right at the end, toss once lightly so the noodles keep maximum crunch, and divide among 4 chilled wide bowls."
    ],
    "swaps": [
      "Homemade dressing swaps honey and raw grated garlic for pure maple syrup, freshly grated ginger, toasted sesame oil, and a pinch of garlic powder.",
      "Uses scallion green tops only and skips snow peas and raw red onions while doubling down on crisp romaine-iceberg crunch.",
      "Crispy rice vermicelli noodles keep the iconic LA salad crunch completely gluten-free friendly."
    ],
    "groceries": [
      {
        "aisle": "Produce",
        "name": "Romaine & iceberg lettuce (2 heads — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Carrots (2 medium — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Scallions, green tops only (1 bunch)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Crispy chow mein / rice noodles (1 cup)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Sliced toasted almonds (1/2 cup)"
      }
    ],
    "emerson": "Easy Backup Night: Serve Emerson a deconstructed plate of shredded chicken, carrot sticks, and crunchy noodles/chips, or an aged-cheddar quesadilla.",
    "emersonShort": "Easy Backup OK",
    "emersonBackup": true
  },
  "w1_wed": {
    "id": "w1_wed",
    "source": "Week 1",
    "imgKey": "wed",
    "servings": 4,
    "prepTime": "15 mins",
    "cookTime": "7–8 hrs",
    "pace": "Slow Cooker · Anchor",
    "category": "slow",
    "time": "15m AM · 7–8h Low",
    "title": "Slow-Cooker Citrus-Herb Pork Carnitas Tacos",
    "blurb": "Melt-in-your-mouth orange-and-lime braised pork shoulder crisped under the broiler and served on warm corn tortillas with sautéed green peppers and aged sharp cheddar.",
    "sourceName": "RecipeTin Eats — Nagi Maehashi (Adapted Low-FODMAP)",
    "sourceUrl": "https://www.recipetineats.com/pork-carnitas-mexican-slow-cooker-pulled-pork/",
    "repurposeBadge": "Extra Pork → Fried Rice",
    "repurposeNote": "Uses a 3.5 to 4 lb boneless pork shoulder so you serve 4 generous taco plates tonight PLUS pack away 2 cups (about 10 oz) of tender shredded pork for Friday's 15-Minute Crispy Pork Fried Rice.",
    "nutrition": {
      "calories": 615,
      "protein": "47g",
      "carbs": "42g",
      "fat": "29g",
      "saturatedFat": "12g",
      "fiber": "6g",
      "sodium": "690mg"
    },
    "ingredients": [
      "3.5 to 4 lb boneless pork shoulder (pork butt), excess thick fat cap trimmed and cut into 4 large chunks",
      "1 tbsp ground cumin",
      "1 tbsp dried oregano (Mexican oregano if available)",
      "1.5 tsp mild sweet or smoked paprika (zero cayenne)",
      "1 tsp garlic powder",
      "1 tsp onion powder",
      "2 tsp Diamond Crystal kosher salt (or 1.5 tsp fine sea salt)",
      "1/2 tsp freshly ground black pepper",
      "2 medium navel oranges, halved (yielding about 3/4 cup fresh juice)",
      "2 medium limes: 1 juiced into the slow cooker, 1 cut into wedges for serving",
      "2 medium green bell peppers, cored and thinly sliced into strips",
      "1 tbsp olive oil",
      "12 corn tortillas (6-inch), warmed",
      "1 cup (4 oz) shredded aged sharp cheddar cheese",
      "2 cups finely shredded romaine or iceberg lettuce",
      "3 scallions, green tops only, thinly sliced (white bulbs discarded)"
    ],
    "steps": [
      "In a small bowl, mix the cumin, dried oregano, mild smoked paprika, garlic powder, onion powder, kosher salt, and black pepper. Rub the spice blend thoroughly over all sides of the 4 pork shoulder chunks and place them snugly in a 5- to 6-quart slow cooker.",
      "Squeeze the juice of both oranges and 1 lime around the pork (not directly on top so the spice rub stays put), then tuck 2 of the squeezed orange halves in alongside the meat. Cover and cook on Low for 7 to 8 hours (or on High for 4.5 to 5 hours) until the pork is fall-apart fork-tender.",
      "Transfer the tender pork chunks to a large rimmed sheet pan, discard the spent orange halves, and shred the meat into bite-sized pieces with two forks. Skim excess fat from the slow-cooker citrus juices, then ladle about 3/4 cup of the savory juices over the shredded pork and toss gently to moisten.",
      "Before broiling tonight's taco meat, scoop out 2 cups (about 10 oz) of the moistened shredded pork with 2 tbsp of braising juice into an airtight container and refrigerate for Friday's fried rice.",
      "Position an oven rack 6 inches below the broiler and turn the broiler to High. Spread the remaining pork in an even layer on the sheet pan and broil for 4 to 6 minutes until the edges turn golden-brown and crispy, tossing once halfway and drizzling with another 2 to 3 tbsp of slow-cooker juices right after pulling from the oven.",
      "While the pork crisps, heat 1 tbsp olive oil in a large skillet over medium-high heat. Add the sliced green bell peppers with a pinch of salt and sauté for 5 to 6 minutes until tender-crisp and lightly charred at the edges. Warm the corn tortillas in a dry skillet for 30 seconds per side (or wrap in damp paper towels and microwave for 45 seconds).",
      "Serve the crispy carnitas family-style with warm corn tortillas, sautéed green peppers, shredded aged sharp cheddar, shredded lettuce, scallion green tops, and fresh lime wedges."
    ],
    "swaps": [
      "Zero onions, garlic cloves, or jalapeños in the braise: fresh orange juice, lime, cumin, oregano, and garlic/onion powder build authentic citrus-herb carnitas flavor.",
      "Hard cheese only: aged sharp cheddar replaces queso fresco and sour cream while staying 100% dairy-rule compliant.",
      "Zero salsa or tomato: bright citrus pan juices and charred green bell peppers keep the tacos juicy without acid or heat."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Boneless pork shoulder / butt (3.5–4 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Oranges (2)"
      },
      {
        "aisle": "Produce",
        "name": "Limes (2)"
      },
      {
        "aisle": "Produce",
        "name": "Green bell peppers (2 medium)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Aged sharp cheddar cheese (8 oz)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Corn tortillas, 6-inch (12-count pack)"
      }
    ],
    "emerson": "Taco night hit! Emerson builds his own plate with separate warm corn tortillas, crispy mild pork, shredded aged cheddar, and crisp lettuce.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "w1_thu": {
    "id": "w1_thu",
    "source": "Week 1",
    "imgKey": "thu",
    "servings": 4,
    "prepTime": "15 mins",
    "cookTime": "20 mins",
    "pace": "≤45m",
    "category": "quick",
    "time": "15m prep · 20m cook",
    "title": "Spaghetti Cacio e Pepe with Seared Steak & Lemon Spinach",
    "blurb": "Silky Pecorino-and-butter spaghetti paired with thinly sliced medium-rare pan-seared steak and bright lemon-wilted baby spinach.",
    "sourceName": "NYT Cooking — Mark Bittman (Adapted Low-FODMAP)",
    "sourceUrl": "https://cooking.nytimes.com/recipes/1017304-cacio-e-pepe",
    "repurposeBadge": "Hard Cheese Only",
    "repurposeNote": "Naturally Low-FODMAP and 100% compliant with the family's hard-aged-cheese-and-butter dairy rule — zero cream, garlic cloves, or shallots needed.",
    "nutrition": {
      "calories": 745,
      "protein": "49g",
      "carbs": "65g",
      "fat": "32g",
      "saturatedFat": "16g",
      "fiber": "4g",
      "sodium": "780mg"
    },
    "ingredients": [
      "12 oz gluten-free or regular spaghetti",
      "1.25 lb flank steak or top sirloin steak, patted dry",
      "1.25 tsp Diamond Crystal kosher salt, plus 1 tbsp for the pasta water",
      "1 tsp freshly cracked black pepper, divided (1/4 tsp for steak, 3/4 tsp for adult pasta finish)",
      "1/2 tsp garlic powder (for steak seasoning)",
      "1 tbsp extra-virgin olive oil",
      "4 tbsp (1/2 stick) unsalted butter, cut into cubes and divided",
      "1/2 cup (about 1.75 oz) very finely grated Pecorino Romano cheese (grated on a Microplane or fine star side of box grater)",
      "1/2 cup (about 1.75 oz) very finely grated Parmesan cheese, plus extra for passing",
      "1 bag (5 oz) fresh baby spinach",
      "1 medium lemon, halved (for wilting spinach and finishing steak)"
    ],
    "steps": [
      "Take the steak out of the fridge 15 minutes early, pat dry, and season evenly on both sides with 1.25 tsp kosher salt, 1/4 tsp black pepper, and 1/2 tsp garlic powder. Meanwhile, bring 3 quarts of water (using slightly less water concentrates the pasta starch!) with 1 tbsp salt to a boil in a large pot.",
      "Heat 1 tbsp olive oil and 1 tbsp unsalted butter in a heavy 12-inch skillet (cast-iron or stainless) over medium-high heat until foaming subsides. Sear the steak for 4 to 5 minutes per side for medium-rare (130°F to 135°F internal temperature), adjusting by 1 minute for thickness. Transfer the steak to a cutting board to rest for 8 minutes.",
      "Drop the spaghetti into the boiling water and cook, stirring frequently for the first 2 minutes, until 1 minute shy of al dente according to package directions. Before draining, scoop out and reserve 1.25 cups of the hot starchy pasta cooking water, then drain the pasta.",
      "While the steak rests and pasta finishes, add the baby spinach and 1 tbsp water to the warm steak skillet over medium heat. Toss with tongs for 60 to 90 seconds just until wilted, squeeze the juice of half the lemon over top, and transfer the lemon spinach to a warm serving bowl. Wipe out the skillet.",
      "Return the empty skillet (or pasta pot) over low heat and melt the remaining 3 tbsp unsalted butter with 1/2 cup of the hot starchy pasta water. Add the drained spaghetti and toss vigorously over low heat for 1 minute. Turn OFF the heat completely, wait 20 seconds so the pan isn't scorching, then sprinkle in the finely grated Pecorino Romano and Parmesan while tossing non-stop with tongs, adding 2 to 4 tbsp more pasta water as needed until a glossy, creamy cheese sauce coats every strand.",
      "Emerson tip: plate Emerson's creamy cheese-and-butter pasta portion right now before adding heavy black pepper! Stir the remaining 3/4 tsp freshly cracked black pepper into the rest of the pasta in the pan. Thinly slice the rested steak against the grain, pour any board juices over the slices, and serve alongside the cacio e pepe and lemon spinach with lemon wedges."
    ],
    "swaps": [
      "Blending finely grated Pecorino Romano with Parmesan plus starchy pasta water and butter creates a foolproof, lump-free creaminess with zero heavy cream.",
      "Works seamlessly with gluten-free corn/rice spaghetti (its extra starch actually makes the cheese emulsion even silkier!).",
      "Steak is seasoned with kosher salt, black pepper, and garlic powder — zero fresh garlic cloves to burn in the skillet."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Flank or top sirloin steak (1.25 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh spinach (1 bag — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Lemon (1)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Parmesan / Pecorino Romano cheese (3.5 oz / 1 cup grated)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Unsalted butter (3 tbsp)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Gluten-free or regular spaghetti (12–16 oz)"
      }
    ],
    "emerson": "Current family favorite! Pull Emerson's creamy butter-and-cheese pasta portion before stirring in the cracked black pepper, and serve sliced steak on the side.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "w1_fri": {
    "id": "w1_fri",
    "source": "Week 1",
    "imgKey": "fri",
    "servings": 4,
    "prepTime": "10 mins",
    "cookTime": "15 mins",
    "pace": "Quick ≤25m",
    "category": "quick",
    "time": "10m prep · 15m cook",
    "title": "15-Minute Crispy Pork, Egg & Green Bean Fried Rice",
    "blurb": "High-heat takeout-style skillet fried rice loaded with crispy caramelized pork, fluffy scrambled eggs, diced carrots, and pea-sized green beans.",
    "sourceName": "RecipeTin Eats — Nagi Maehashi (Adapted Low-FODMAP)",
    "sourceUrl": "https://www.recipetineats.com/egg-fried-rice/",
    "repurposeBadge": "Zero Peas · Takeout Hit",
    "dependsOn": {
      "mealId": "w1_wed",
      "fallbackAisle": "Meat & Seafood",
      "fallbackName": "Ground pork or diced pork loin (1 lb, for fried rice)"
    },
    "repurposeNote": "Fastest dinner of the week — transforms Monday's chilled double-batch jasmine rice and 2 cups of Wednesday's leftover carnitas pork into hot takeout-style fried rice in 15 minutes.",
    "nutrition": {
      "calories": 530,
      "protein": "30g",
      "carbs": "50g",
      "fat": "23g",
      "saturatedFat": "6g",
      "fiber": "3g",
      "sodium": "680mg"
    },
    "ingredients": [
      "3.5 cups cold cooked jasmine rice (chilled from Monday's double batch, clumps gently broken up with fingers)",
      "2 cups (about 10 oz) leftover shredded carnitas pork from Wednesday (or 1 lb raw ground pork / finely diced pork loin if cooking fresh)",
      "8 oz (1/2 lb) fresh green beans, trimmed and finely chopped into 1/4-inch pea-sized pieces",
      "2 medium carrots, peeled and finely diced into 1/4-inch cubes (about 3/4 cup)",
      "4 large eggs, beaten with a pinch of kosher salt",
      "2 tbsp avocado or canola oil, divided",
      "2.5 tbsp low-sodium soy sauce (or gluten-free tamari)",
      "2 tsp toasted sesame oil",
      "1.5 tsp freshly grated ginger (or 1/2 tsp ground ginger)",
      "1/2 tsp garlic powder",
      "1/2 tsp pure maple syrup or light brown sugar (balances the soy umami)",
      "4 scallions, green tops only, thinly sliced (white bulbs discarded)"
    ],
    "steps": [
      "Whisk the fried rice sauce in a small cup: combine the soy sauce, toasted sesame oil, grated ginger, garlic powder, and 1/2 tsp pure maple syrup (or brown sugar). Have all chopped veggies, beaten eggs, pork, and cold rice right next to the stove — once cooking starts, it takes under 12 minutes!",
      "Heat 1 tbsp avocado or canola oil in a large 12-inch skillet or wok over medium-high heat. Add the leftover shredded carnitas pork in an even layer and cook undisturbed for 2 to 3 minutes until crispy and caramelized underneath, then toss for 1 minute and transfer to a clean plate. (Fallback if using 1 lb raw ground/diced pork: brown with 1/2 tsp salt for 6 to 7 minutes until cooked through and crisp, then transfer to the plate.)",
      "Add 1/2 tbsp oil to the hot skillet along with the finely chopped green beans and diced carrots. Stir-fry over medium-high heat for 3 to 4 minutes until crisp-tender and bright in color. (If Emerson prefers plain pork-and-egg fried rice without veggies, scoop the cooked veggies onto half of the pork plate for a moment and fold them back in at the end!)",
      "Push the vegetables to one side of the skillet (or clear the pan), add the remaining 1/2 tbsp oil to the open space, and pour in the 4 beaten eggs. Let set for 15 seconds, then gently scramble into soft, fluffy ribbons without overcooking.",
      "Add the cold jasmine rice and crispy pork back to the skillet over high heat. Pour the soy-sesame-ginger sauce evenly over the rice and stir-fry constantly for 2 to 3 minutes, pressing out any remaining rice clumps with a flat spatula until every grain is hot, glossy, and lightly toasted.",
      "Remove from heat, fold in the sliced scallion green tops (plus the cooked green beans and carrots if you pulled a veggie-free scoop for Emerson first), and serve immediately."
    ],
    "swaps": [
      "Zero peas! Finely chopped 1/4-inch green beans and diced carrots give the exact colorful crunch of restaurant fried rice without high-FODMAP peas.",
      "Zero diced onions, scallion whites, or fresh garlic cloves — scallion green tops, ginger, garlic powder, and toasted sesame oil deliver authentic wok aroma.",
      "Cold day-old jasmine rice fries up distinct and toasted instead of steaming sticky."
    ],
    "groceries": [
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Eggs (½ dozen)"
      },
      {
        "aisle": "Produce",
        "name": "Green beans (½ lb — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Carrots (2 medium — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Scallions (green tops)"
      }
    ],
    "emerson": "Loves Chinese food! Pull out a bowl of plain crispy pork, fluffy egg, and soy-glazed rice before folding in the green beans, or use a Friday pizza / hot dog backup.",
    "emersonShort": "Chinese Food / Backup",
    "emersonBackup": true
  },
  "w1_sat": {
    "id": "w1_sat",
    "source": "Week 1",
    "imgKey": "sat",
    "servings": 4,
    "prepTime": "20 mins",
    "cookTime": "28 mins",
    "pace": "Oven · Sheet-Pan",
    "category": "oven",
    "time": "20m prep · 28m oven",
    "title": "Sheet-Pan Herb-Parmesan Turkey Meatballs, Crispy Potatoes & Broccoli",
    "blurb": "Juicy savory Parmesan-herb turkey meatballs roasted on one sheet pan alongside golden halved baby potatoes and charred broccoli florets.",
    "sourceName": "NYT Cooking — Sheet-Pan Baked Meatballs (Adapted Low-FODMAP)",
    "sourceUrl": "https://cooking.nytimes.com/recipes/1026057-baked-chicken-meatballs",
    "repurposeBadge": "1x Tomato Paste",
    "repurposeNote": "Uses 1.5 tbsp tomato paste folded directly into the meatball mixture (our 1x/week minimal tomato allowance) for rich savory depth and moisture with zero tomato sauce or milk.",
    "nutrition": {
      "calories": 600,
      "protein": "45g",
      "carbs": "44g",
      "fat": "27g",
      "saturatedFat": "8g",
      "fiber": "6g",
      "sodium": "690mg"
    },
    "ingredients": [
      "1.5 lb baby Yukon Gold or baby red potatoes, halved (or quartered if larger than 1.5 inches)",
      "3 tbsp extra-virgin olive oil, divided (1 tbsp for potatoes, 1 tbsp in meatballs, 1 tbsp for broccoli)",
      "1.75 tsp Diamond Crystal kosher salt, divided (1/2 tsp for potatoes, 1 tsp in meatballs, 1/4 tsp for broccoli)",
      "3/4 tsp freshly ground black pepper, divided",
      "1.5 lb ground turkey (93% lean / 7% fat — dark-meat blend stays juiciest)",
      "1 large egg",
      "1/2 cup (about 1.75 oz) finely grated Parmesan cheese, plus extra for serving",
      "1/3 cup gluten-free or regular panko breadcrumbs",
      "1.5 tbsp tomato paste (from a resealable tube)",
      "2 tbsp low-FODMAP chicken broth or water (hydrates breadcrumbs with zero milk!)",
      "1.5 tsp dried Italian herb seasoning (oregano, basil, thyme, rosemary — verify zero onion/garlic bits if blended, or use 3/4 tsp dried oregano + 3/4 tsp dried basil)",
      "2 tbsp finely chopped fresh flat-leaf parsley (or 1 tsp dried parsley)",
      "3/4 tsp garlic powder",
      "1/2 tsp onion powder",
      "1 large head broccoli (about 12 oz florets), cut into bite-sized florets"
    ],
    "steps": [
      "Heat the oven to 425°F with a rack in the lower-middle position. Toss the halved baby potatoes directly on an extra-large rimmed sheet pan (18 by 13 inches) with 1 tbsp olive oil, 1/2 tsp kosher salt, and 1/4 tsp black pepper. Arrange cut-side down on one third of the pan and roast for 12 minutes to give the potatoes a head start.",
      "While the potatoes roast, hydrate the panade in a large mixing bowl: whisk together the egg, 1.5 tbsp tomato paste, 2 tbsp low-FODMAP chicken broth (or water), 1 tbsp olive oil, panko breadcrumbs, grated Parmesan, dried Italian herbs, parsley, garlic powder, onion powder, 1 tsp kosher salt, and 1/2 tsp black pepper. Let sit for 2 minutes so the breadcrumbs soften.",
      "Add the 1.5 lb ground turkey to the bowl and mix gently with clean hands or a fork just until evenly combined (avoid overworking so the meatballs stay tender). Lightly dampen your hands with water and roll into 16 to 18 golf-ball-sized meatballs (about 1.5 inches wide).",
      "In a medium bowl, toss the broccoli florets with the remaining 1 tbsp olive oil and 1/4 tsp kosher salt.",
      "Remove the sheet pan from the oven after the potatoes' 12-minute head start (leave the potatoes cut-side down so their bottoms keep crisping!). Arrange the turkey meatballs in the center of the pan with a little space between each, and spread the oiled broccoli florets on the remaining side.",
      "Roast at 425°F for 16 to 18 minutes more, until the meatballs are golden underneath and register 165°F in the center, the baby potatoes have crisp golden cut faces, and the broccoli edges are lightly charred. Finish with an extra snowfall of grated Parmesan if desired and serve."
    ],
    "swaps": [
      "Zero milk or ricotta in the meatballs: hydrating panko with 2 tbsp broth, 1.5 tbsp umami-rich tomato paste, olive oil, and Parmesan keeps lean turkey ultra-juicy.",
      "Zero grated raw onion or fresh garlic cloves — pantry garlic powder, onion powder, and Italian herbs season the meatballs evenly.",
      "Giving halved baby potatoes a 12-minute head start at 425°F means everything finishes hot and crispy on a single sheet pan."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Lean ground turkey, 93/7 (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Baby Yukon Gold potatoes (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Broccoli (1 large head, ~1 lb — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh flat-leaf parsley (1 small bunch, optional)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Parmesan cheese (2 oz / 1/2 cup grated)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Large eggs (1)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Panko breadcrumbs, GF or regular (1/3 cup)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Tomato paste (1.5 tbsp — small tube)"
      }
    ],
    "emerson": "Saturday comfort classic with 100% separate components on the plate: tender Parmesan meatballs, crispy roasted potatoes, and broccoli.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "w2_sun": {
    "id": "w2_sun",
    "source": "Week 2",
    "imgKey": "w2_sun",
    "servings": 4,
    "prepTime": "15 min",
    "cookTime": "30 min",
    "pace": "Oven · Anchor",
    "category": "oven",
    "time": "15m prep · 30m oven",
    "title": "Sheet-Pan Herb-Butter Pork Tenderloin, Smashed Potatoes & Green Beans",
    "blurb": "Juicy rosemary-butter roasted pork tenderloin baked on one sheet pan alongside crispy Parmesan smashed baby potatoes and blistered green beans.",
    "sourceName": "The Family Table Original (NYT Cooking Style)",
    "sourceUrl": "",
    "repurposeBadge": "Extra Pork → Tue Bowls",
    "repurposeNote": "Roasts 2 pork tenderloins (2.5 lb total) side by side with zero extra effort: slice 1 tenderloin (1.25 lb) for 4 servings tonight and chill the 2nd whole tenderloin for Tuesday's 15-Minute Glazed Pork Rice Bowls.",
    "nutrition": {
      "calories": 535,
      "protein": "39g",
      "carbs": "36g",
      "fat": "27g",
      "saturatedFat": "12g",
      "fiber": "5g",
      "sodium": "620mg"
    },
    "ingredients": [
      "2 boneless pork tenderloins (about 1.25 lb each, 2.5 lb total), silver skin trimmed and patted dry",
      "1.5 lb baby Yukon Gold potatoes (about 1.5-inch diameter), scrubbed",
      "12 oz (3/4 lb) fresh green beans, stem ends trimmed",
      "4 tbsp salted butter, divided (2 tbsp softened for pork rub, 2 tbsp melted for potatoes)",
      "2 tbsp extra-virgin olive oil, divided",
      "1/2 cup (1.5 oz) finely grated Parmesan cheese",
      "1.5 tsp dried crushed rosemary (or 1 tbsp finely chopped fresh rosemary)",
      "1 tsp dried thyme leaves",
      "1 tsp garlic powder, divided (3/4 tsp for pork, 1/4 tsp for potatoes)",
      "3/4 tsp onion powder (for pork rub — zero fresh garlic or onion)",
      "2 tsp kosher salt, divided, plus 1 tbsp kosher salt for potato boiling water",
      "1/2 tsp freshly ground black pepper, divided"
    ],
    "steps": [
      "1. Preheat & par-boil potatoes: Position a rack in the upper-middle of the oven and preheat to 425°F. Place the 1.5 lb baby potatoes in a medium pot, cover with cold water by 1 inch, add 1 tbsp kosher salt, and bring to a boil over high heat. Simmer briskly for 10 to 12 minutes until easily pierced with a fork, then drain well and let steam-dry for 3 minutes.",
      "2. Mix the Low-FODMAP herb-butter rub: While the potatoes boil, mash together 2 tbsp softened salted butter, 1.5 tsp dried rosemary, 1 tsp dried thyme, 3/4 tsp garlic powder, 3/4 tsp onion powder, 1.25 tsp kosher salt, and 1/4 tsp black pepper in a small bowl until a fragrant paste forms.",
      "3. Smash & season potatoes: Arrange the drained potatoes on one side of a large 18x13-inch rimmed sheet pan. Use the flat bottom of a drinking glass or measuring cup to gently smash each potato to 1/2-inch thickness. Drizzle with 2 tbsp melted salted butter and 1 tbsp olive oil, then sprinkle with 1/4 tsp garlic powder, 1/2 tsp kosher salt, and 1/2 cup grated Parmesan.",
      "4. Add pork tenderloins & start roasting: Tuck the thin tail end of each pork tenderloin underneath so it cooks evenly, place both tenderloins down the center of the sheet pan, and rub all over with the herb butter. Roast at 425°F for 12 minutes so the potatoes start crisping and the pork develops color.",
      "5. Add green beans & finish roasting: Remove the pan briefly, pile the 12 oz trimmed green beans onto the open corner/side of the pan, and toss right on the tray with the remaining 1 tbsp olive oil, 1/4 tsp kosher salt, and 1/4 tsp black pepper. Return to the 425°F oven for 13 to 15 minutes until the green beans are blistered, the smashed potatoes are deep golden-crisp, and an instant-read thermometer in the thickest part of the pork registers 145°F.",
      "6. Rest, reserve & serve: Transfer both pork tenderloins to a cutting board and tent loosely with foil for 5 to 8 minutes so the juices redistribute. Cool and refrigerate 1 whole unsliced tenderloin in an airtight container for Tuesday's rice bowls; slice the other tenderloin into 1/2-inch medallions, spoon any buttery pan juices over top, and serve alongside the crispy Parmesan potatoes and green beans."
    ],
    "swaps": [
      "Zero fresh garlic cloves or shallots: garlic powder and onion powder whipped into softened rosemary-thyme butter create rich savory crust with zero FODMAP triggers.",
      "Dairy-compliant crunch: uses salted butter and aged grated Parmesan only on the smashed potatoes.",
      "Cook-Once-Eat-Twice anchor: nutrition reflects 1 of 4 dinner servings tonight (using 1 of the 2 tenderloins); the second 1.25 lb tenderloin chills for Tuesday."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "2 Pork tenderloins (about 2.5 lb total)"
      },
      {
        "aisle": "Produce",
        "name": "Baby Yukon Gold potatoes (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh green beans (12 oz / 3/4 lb — check staples)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Salted butter (8 tbsp / 1 stick)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Parmesan cheese (2 oz / 1/2 cup grated)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Dried rosemary, dried thyme, garlic powder & onion powder (check spice rack)"
      }
    ],
    "emerson": "Big comfort win — tender sliced pork medallions, crispy buttery Parmesan potatoes, and green beans plated completely separate.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "w2_mon": {
    "id": "w2_mon",
    "source": "Week 2",
    "imgKey": "w2_mon",
    "servings": 4,
    "prepTime": "10 min",
    "cookTime": "15 min",
    "pace": "Quick ≤25m",
    "category": "quick",
    "time": "10m prep · 15m cook",
    "title": "20-Minute Sesame-Ginger Ground Beef & Broccoli Bowls",
    "blurb": "Savory caramelized ground beef tossed in a glossy zero-heat soy, ginger, and toasted sesame glaze over fluffy jasmine rice with bright steamed broccoli.",
    "sourceName": "RecipeTin Eats — Quick Asian Ground Beef Bowls (Adapted Low-FODMAP)",
    "sourceUrl": "https://www.recipetineats.com/asian-beef-bowls/",
    "repurposeBadge": "Double Rice → Tue Bowls",
    "repurposeNote": "Cook 2 cups dry jasmine rice tonight (~6 cups cooked): serve half (3 cups) with tonight's beef bowls and refrigerate 3 cups for Tuesday's 15-Minute Glazed Pork Rice Bowls.",
    "nutrition": {
      "calories": 630,
      "protein": "41g",
      "carbs": "51g",
      "fat": "28g",
      "saturatedFat": "8g",
      "fiber": "4g",
      "sodium": "680mg"
    },
    "ingredients": [
      "1.5 lb lean ground beef (90/10 or 85/15)",
      "2 cups dry jasmine rice, rinsed until water runs clear (yields ~6 cups cooked: 3 cups for tonight + 3 cups reserved for Tuesday)",
      "3 cups water and 1/2 tsp kosher salt (for cooking the double batch of rice)",
      "1 large head broccoli (about 1 lb), cut into bite-size 1-inch florets (about 5 cups)",
      "1/3 cup reduced-sodium soy sauce (or gluten-free tamari)",
      "2 tbsp light brown sugar, packed (or 2 tbsp pure maple syrup — zero honey)",
      "1/4 cup water (for glaze)",
      "2 tsp cornstarch",
      "1 tbsp freshly grated peeled ginger (or 1 tsp ground ginger)",
      "3/4 tsp garlic powder",
      "1/2 tsp onion powder",
      "1 tbsp neutral cooking oil (avocado, canola, or vegetable oil)",
      "1 tbsp toasted sesame oil",
      "1/2 cup thinly sliced scallion green tops only (white bulbs discarded)",
      "1 tbsp toasted sesame seeds"
    ],
    "steps": [
      "1. Start the double-batch jasmine rice: Combine 2 cups rinsed jasmine rice, 3 cups water, and 1/2 tsp kosher salt in a medium saucepan with a tight lid. Bring to a boil over high heat, immediately reduce heat to low, cover, and simmer for 12 to 14 minutes until water is absorbed. Remove from heat and let stand covered for 5 minutes, then fluff with a fork (set aside half — about 3 cups — to cool and refrigerate for Tuesday).",
      "2. Whisk the Low-FODMAP sesame-ginger sauce: In a small bowl, whisk together 1/3 cup reduced-sodium soy sauce, 1/4 cup water, 2 tbsp packed light brown sugar, 2 tsp cornstarch, 1 tbsp grated fresh ginger, 3/4 tsp garlic powder, and 1/2 tsp onion powder until the cornstarch completely dissolves.",
      "3. Steam the broccoli crisp-tender: Place the 5 cups broccoli florets in a microwave-safe bowl with 3 tbsp water, cover loosely with a plate, and microwave on High for 2.5 to 3.5 minutes (or steam in a covered skillet over medium-high with 1/4 cup water for 3 minutes) until bright emerald green and fork-tender; drain well.",
      "4. Caramelize the ground beef: Heat 1 tbsp neutral oil in a large 12-inch skillet over high heat until shimmering. Add the 1.5 lb lean ground beef in an even layer and let sear undisturbed for 2.5 minutes to build deep browned crust, then break into bite-size crumbles with a wooden spoon and cook 3 to 4 minutes more until no pink remains (spoon off excess fat if using 85/15).",
      "5. Glaze & finish with sesame: Give the soy-ginger sauce a quick re-whisk, pour it over the hot beef, and simmer briskly for 60 to 90 seconds, stirring constantly, until the glaze turns glossy and coats every crumble. Remove from heat and stir in 1 tbsp toasted sesame oil and half of the sliced scallion green tops.",
      "6. Build the bowls: Divide 3 cups hot jasmine rice among 4 bowls (plating components side-by-side for Emerson), top with the glossy sesame-ginger beef and steamed broccoli florets, and garnish with the remaining scallion green tops and 1 tbsp toasted sesame seeds."
    ],
    "swaps": [
      "Zero fresh garlic, zero onion, zero scallion whites: grated fresh ginger + garlic powder + onion powder + scallion green tops deliver takeout aroma completely FODMAP-safe.",
      "Zero honey & zero heat: sweetened with light brown sugar (or pure maple syrup) with no red-pepper flakes or sriracha.",
      "Double-rice prep: nutrition reflects 1 serving tonight (3/4 cup cooked rice + 6 oz raw beef + broccoli); extra 3 cups rice chills for Tuesday."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Lean ground beef, 90/10 (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Broccoli (1 large head, ~1 lb — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Scallions, green tops only (1 bunch)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh ginger root (1 small knob)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Jasmine white rice (2 cups dry — double batch)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Low-sodium soy sauce or GF tamari (1/3 cup)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Toasted sesame seeds (1 tbsp)"
      }
    ],
    "emerson": "Loves Chinese food! Plate the mild sweet-savory beef, plain white rice, and steamed broccoli completely separate side-by-side.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "w2_tue": {
    "id": "w2_tue",
    "source": "Week 2",
    "imgKey": "w2_tue",
    "servings": 4,
    "prepTime": "10 min",
    "cookTime": "5 min",
    "pace": "Quick · Repurpose",
    "category": "quick",
    "time": "10m prep · 5m skillet",
    "title": "15-Minute Glazed Pork, Carrot & Scallion Rice Bowls",
    "blurb": "Thinly sliced chilled roast pork tenderloin gently warmed in an amber soy-maple-ginger glaze over jasmine rice with julienned carrots and crisp romaine.",
    "sourceName": "The Family Table Original (NYT Cooking Style)",
    "sourceUrl": "",
    "repurposeBadge": "Uses Sun Pork + Mon Rice",
    "repurposeNote": "Zero raw-meat cooking tonight — slices Sunday's chilled 1.25 lb roast pork tenderloin and warms Monday's reserved 3 cups jasmine rice for a 15-minute dinner.",
    "dependsOn": {
      "mealId": "w2_sun",
      "fallbackAisle": "Meat & Seafood",
      "fallbackName": "1 Pork tenderloin (1.25 lb — sear & slice)"
    },
    "nutrition": {
      "calories": 505,
      "protein": "36g",
      "carbs": "49g",
      "fat": "17g",
      "saturatedFat": "3.5g",
      "fiber": "3g",
      "sodium": "710mg"
    },
    "ingredients": [
      "1 chilled cooked roast pork tenderloin from Sunday (about 1.25 lb raw weight; or 1 fresh 1.25 lb pork tenderloin seared & sliced if cooking standalone)",
      "3 cups chilled cooked jasmine rice from Monday (or 1 cup dry jasmine rice freshly steamed with 1.5 cups water)",
      "2 medium carrots (about 6 oz), peeled and julienned into thin matchsticks or coarsely shredded (about 1.5 cups)",
      "1 heart romaine lettuce, thinly sliced into crisp ribbons (about 3 cups)",
      "1/2 cup thinly sliced scallion green tops only (white bulbs discarded)",
      "3 tbsp reduced-sodium soy sauce (or gluten-free tamari)",
      "1.5 tbsp pure maple syrup (zero honey)",
      "3 tbsp water",
      "2 tsp unseasoned rice vinegar",
      "1.5 tsp cornstarch",
      "2 tsp freshly grated peeled ginger (or 3/4 tsp ground ginger)",
      "1/2 tsp garlic powder",
      "1/4 tsp onion powder",
      "2 tsp neutral oil + 2 tsp toasted sesame oil",
      "1 tbsp toasted sesame seeds"
    ],
    "steps": [
      "1. Slice the chilled roast pork: On a clean cutting board, slice Sunday's cold roast pork tenderloin crosswise into thin 1/4-inch medallions (chilled pork slices paper-thin without shredding). Set aside a few plain slices to warm separately if Emerson prefers unglazed pork.",
      "2. Prep the fresh crunch toppings: Peel and julienne (or shred on a box grater) the 2 carrots, slice the romaine heart into crisp 1/4-inch ribbons, and slice 1/2 cup scallion green tops (discarding all white bulbs).",
      "3. Warm the jasmine rice: Place the 3 cups chilled cooked jasmine rice in a microwave-safe bowl, sprinkle with 2 tbsp water, cover loosely, and microwave on High for 2 to 2.5 minutes until steaming and fluffy (fluff with a fork).",
      "4. Simmer the glossy maple-ginger glaze: Whisk together 3 tbsp reduced-sodium soy sauce, 1.5 tbsp pure maple syrup, 3 tbsp water, 2 tsp rice vinegar, 1.5 tsp cornstarch, 2 tsp grated ginger, 1/2 tsp garlic powder, and 1/4 tsp onion powder in a small bowl. Heat 2 tsp neutral oil in a large 12-inch nonstick skillet over medium heat, pour in the glaze mixture, and simmer for 60 to 90 seconds, stirring, until bubbling, amber, and syrupy.",
      "5. Toss pork gently to warm through: Reduce skillet heat to low, add the sliced roast pork tenderloin, and toss gently in the glaze for just 60 to 90 seconds until warmed to 130°F–140°F and lacquered without overcooking the tender meat. Remove from heat and drizzle with 2 tsp toasted sesame oil.",
      "6. Assemble & serve: Divide the steaming jasmine rice among 4 bowls, arrange the glossy glazed pork, julienned carrots, and crisp romaine ribbons in colorful sections on top, and finish with scallion green tops and 1 tbsp toasted sesame seeds."
    ],
    "swaps": [
      "Pure maple syrup replaces honey 1:1 for glossy caramelization that stays strictly Low-FODMAP.",
      "Quick low-heat warm-up keeps leftover pork tenderloin rosy and juicy — never rubbery — with zero onions, fresh garlic, or chili heat.",
      "Standalone fallback: if Sunday Pork was skipped, sear 1.25 lb thinly sliced raw pork tenderloin in 1 tbsp oil over medium-high for 3 to 4 minutes before adding the glaze."
    ],
    "groceries": [
      {
        "aisle": "Produce",
        "name": "Carrots (2 medium — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Romaine lettuce hearts (2 heads — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Scallions, green tops only (1 bunch)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Pure maple syrup (2 tbsp — check pantry)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Unseasoned rice vinegar (1 tbsp — check pantry)"
      }
    ],
    "emerson": "Easy Backup Night: Serve plain warmed sliced pork + white rice + carrot sticks separately, or swap in chicken nuggets / hot dog.",
    "emersonShort": "Easy Backup OK",
    "emersonBackup": true
  },
  "w2_wed": {
    "id": "w2_wed",
    "source": "Week 2",
    "imgKey": "w2_wed",
    "servings": 4,
    "prepTime": "15 min",
    "cookTime": "6–7 hrs Low",
    "pace": "Slow Cooker · Anchor",
    "category": "slow",
    "time": "15m AM · 6–7h Low",
    "title": "Slow-Cooker Mild Beef & Green Pepper Chili",
    "blurb": "Deeply savory, velvety zero-heat beef chili slow-simmered with green bell peppers, sweet paprika, warm cumin, a hint of cocoa, and aged sharp cheddar.",
    "sourceName": "NYT Cooking — Slow-Cooker Chili by Sarah DiGregorio (Adapted Mild Low-FODMAP)",
    "sourceUrl": "https://cooking.nytimes.com/recipes/1019903-slow-cooker-chili",
    "repurposeBadge": "1x Tomato Paste · Feeds Fri",
    "repurposeNote": "Cooks a generous 2.25 lb beef batch: ladle 4 hearty bowls tonight and refrigerate ~2.75–3 cups of chili for Friday's Loaded Baked Potatoes.",
    "nutrition": {
      "calories": 570,
      "protein": "41g",
      "carbs": "26g",
      "fat": "32g",
      "saturatedFat": "13g",
      "fiber": "4g",
      "sodium": "685mg"
    },
    "ingredients": [
      "2.25 lb lean ground beef (90/10 or 85/15 — yields 4 bowls tonight + ~2.75 to 3 cups reserved for Friday)",
      "1 tbsp extra-virgin olive oil",
      "2 medium green bell peppers, seeded and diced into 1/2-inch pieces (about 2 cups)",
      "2 medium carrots, peeled and finely diced into 1/4-inch pieces (adds natural sweetness in place of onion)",
      "2 tbsp double-concentrated tomato paste (Week 2's single minimal-tomato use — zero canned tomatoes)",
      "2.5 cups low-FODMAP beef broth (verify label is onion- and garlic-free)",
      "2 tbsp sweet paprika (NOT hot paprika)",
      "1.5 tsp mild Spanish smoked paprika (sweet pimentón dulce — zero heat)",
      "1 tbsp ground cumin",
      "1.5 tsp dried oregano",
      "1.25 tsp garlic powder",
      "1 tsp onion powder",
      "1/2 tsp unsweetened cocoa powder (builds deep, slow-simmered chili richness with zero spice)",
      "2 tsp pure maple syrup (or light brown sugar)",
      "1.75 tsp kosher salt, plus more to taste",
      "1.5 tbsp masa harina (or 1 tbsp cornstarch) whisked with 2 tbsp cold water (for thickening at the end)",
      "4 oz (1 cup) shredded aged sharp cheddar cheese, for topping",
      "1/2 cup thinly sliced scallion green tops only (white bulbs discarded), for topping",
      "3 oz (about 3 cups) lightly salted corn tortilla chips, for serving"
    ],
    "steps": [
      "1. Brown the beef & bloom the spices (10 min): Heat 1 tbsp olive oil in a large 12-inch skillet or Dutch oven over medium-high heat. Add the 2.25 lb ground beef and 1.75 tsp kosher salt; cook for 6 to 7 minutes, breaking into meaty crumbles until well browned (spoon off excess rendered fat if needed).",
      "2. Toast tomato paste & mild aromatics: Add the 2 tbsp tomato paste, 2 tbsp sweet paprika, 1.5 tsp mild smoked paprika, 1 tbsp ground cumin, 1.5 tsp dried oregano, 1.25 tsp garlic powder, 1 tsp onion powder, and 1/2 tsp unsweetened cocoa powder directly to the hot beef. Stir constantly for 60 seconds until deep mahogany and fragrant.",
      "3. Deglaze & load the slow cooker: Pour 1 cup of the low-FODMAP beef broth into the skillet, scraping up all browned fond from the bottom, and transfer everything into a 5- to 6-quart slow cooker. Stir in the remaining 1.5 cups beef broth, 2 tsp pure maple syrup, diced green bell peppers, and finely diced carrots.",
      "4. Slow-cook until rich & tender: Cover and cook on LOW for 6 to 7 hours (or on HIGH for 3 to 3.5 hours) until the green peppers and finely diced carrots are meltingly tender and the beef has infused the broth.",
      "5. Thicken to velvety chili consistency: Fifteen minutes before serving, whisk 1.5 tbsp masa harina (or 1 tbsp cornstarch) with 2 tbsp cold water in a small cup until smooth. Stir the slurry into the bubbling chili, cover, and cook on HIGH for 10 to 15 minutes (stirring once) until thickened into a rich, spoon-coating chili. Taste and adjust salt if needed.",
      "6. Reserve Friday's portion & serve: Ladle 2.75 to 3 cups of the chili into a glass container to cool and refrigerate for Friday's Loaded Baked Potatoes. Divide the remaining hot chili among 4 bowls and top with shredded aged sharp cheddar, sliced scallion green tops, and crunchy corn tortilla chips (no sour cream needed)."
    ],
    "swaps": [
      "100% zero heat: uses sweet paprika, mild smoked paprika, cumin, oregano, and 1/2 tsp unsweetened cocoa powder — zero cayenne, zero hot chili powder, zero jalapeños.",
      "Minimal tomato (1x/week rule): 2 tbsp toasted tomato paste + low-FODMAP beef broth + masa harina slurry creates rich red-brown chili body with zero canned tomatoes or acidity.",
      "Zero onion, garlic cloves, celery, or beans: finely diced carrots + green bell peppers + garlic/onion powder keep every spoonful gentle and Low-FODMAP."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Lean ground beef, 90/10 (2.25 lb — feeds Wed + Fri)"
      },
      {
        "aisle": "Produce",
        "name": "Green bell peppers (2 medium)"
      },
      {
        "aisle": "Produce",
        "name": "Carrots (2 medium — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Scallions, green tops only (1 bunch)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Aged sharp cheddar cheese (4 oz)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Low-FODMAP beef broth (32 oz / 1 carton)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Tomato paste (2 tbsp — small tube)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Corn tortilla chips (1 bag)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Masa harina or cornstarch (2 tbsp)"
      }
    ],
    "emerson": "Emerson specifically loves mild, non-spicy chili! Serve warm in a bowl with shredded aged cheddar and crunchy corn tortilla chips on the side.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "w2_thu": {
    "id": "w2_thu",
    "source": "Week 2",
    "imgKey": "w2_thu",
    "servings": 4,
    "prepTime": "15 min",
    "cookTime": "20 min",
    "pace": "≤45m",
    "category": "quick",
    "time": "15m prep · 20m cook",
    "title": "Pan-Seared Lemon-Butter Chicken Cutlets & Parmesan Spinach Pasta",
    "blurb": "Golden flour-dusted chicken cutlets glazed in a silky lemon-butter pan sauce alongside Parmesan-butter penne tossed with tender baby spinach.",
    "sourceName": "NYT Cooking — Chicken Piccata / Lemon-Butter Cutlets by Ali Slagle (Adapted)",
    "sourceUrl": "https://cooking.nytimes.com/recipes/1019883-chicken-piccata",
    "repurposeBadge": "GF Friendly · Hard Cheese Only",
    "repurposeNote": "Works seamlessly with gluten-free 1-to-1 flour and gluten-free penne (or regular), using only butter and aged Parmesan — zero heavy cream, shallots, or fresh garlic.",
    "nutrition": {
      "calories": 765,
      "protein": "56g",
      "carbs": "72g",
      "fat": "28g",
      "saturatedFat": "13.5g",
      "fiber": "4g",
      "sodium": "640mg"
    },
    "ingredients": [
      "1.5 lb thin-sliced boneless, skinless chicken breast cutlets (6 to 8 cutlets, about 1/4-inch thick)",
      "12 oz gluten-free brown-rice/corn penne pasta (or regular penne pasta)",
      "1/3 cup gluten-free 1-to-1 all-purpose flour (or regular all-purpose flour), for dredging",
      "5 oz (1 bag, about 5 packed cups) fresh baby spinach",
      "2 large lemons (1 zested to yield 1 tsp zest and juiced to yield 3 tbsp juice; 1 cut into wedges for serving)",
      "3/4 cup low-FODMAP chicken broth (onion- and garlic-free)",
      "5 tbsp unsalted butter, cut into cubes and divided (1 tbsp for searing, 2 tbsp cold for lemon pan sauce, 2 tbsp for pasta)",
      "2 tbsp extra-virgin olive oil",
      "3/4 cup (about 2.25 oz) finely grated Parmesan cheese, plus extra for passing",
      "3/4 tsp garlic powder",
      "1/2 tsp onion powder",
      "1.5 tsp kosher salt, divided, plus 1 tbsp kosher salt for pasta water",
      "1/2 tsp freshly ground black pepper, divided",
      "2 tbsp finely chopped fresh flat-leaf parsley (optional garnish)"
    ],
    "steps": [
      "1. Boil pasta & reserve starchy water: Bring a large pot of water to a rolling boil with 1 tbsp kosher salt. Cook the 12 oz gluten-free or regular penne until al dente according to package directions (about 9 to 11 minutes). Scoop out and reserve 3/4 cup starchy pasta cooking water before draining.",
      "2. Season & dredge chicken cutlets: While the water heats, pat the 1.5 lb thin chicken cutlets completely dry with paper towels and season both sides with 1 tsp kosher salt and 1/4 tsp black pepper. On a shallow plate, stir together 1/3 cup GF or regular flour, 3/4 tsp garlic powder, and 1/2 tsp onion powder. Dredge each cutlet lightly in the seasoned flour, shaking off excess.",
      "3. Pan-sear cutlets golden: Heat 2 tbsp olive oil and 1 tbsp unsalted butter in a large 12-inch skillet over medium-high heat until foaming subsides. Sear half of the cutlets in an uncrowded single layer for 2.5 to 3 minutes per side until crisp-edged, golden brown, and cooked through to 165°F; transfer to a warm plate and repeat with remaining cutlets.",
      "4. Build the glossy lemon-butter pan sauce: Reduce skillet heat to medium and pour in 3/4 cup low-FODMAP chicken broth, 3 tbsp fresh lemon juice, and 1 tsp lemon zest, scraping up the golden browned bits with a wooden spoon. Simmer briskly for 2 to 3 minutes until reduced by nearly half, then remove from heat and swirl in 2 tbsp cold cubed unsalted butter until emulsified into a velvety, glossy sauce. Nestle the chicken cutlets back in to coat.",
      "5. Toss Parmesan pasta (pull Emerson's plain portion first!): Return the drained hot penne to the warm pasta pot off the heat. Toss vigorously with 2 tbsp unsalted butter, 3/4 cup finely grated Parmesan, 1/2 tsp kosher salt, and 1/3 cup reserved pasta water until silky and creamy (scoop out Emerson's plain buttered Parmesan pasta now before adding greens!).",
      "6. Wilt spinach & plate: Fold the 5 oz fresh baby spinach and remaining 1/4 tsp black pepper into the remaining hot pasta with another splash of reserved pasta water, tossing over low heat for 60 seconds until the spinach just wilts. Plate the chicken cutlets spooned with lemon-butter pan sauce alongside the Parmesan spinach pasta and lemon wedges."
    ],
    "swaps": [
      "Zero shallots, zero fresh garlic, zero caper brine overload: seasoned flour with garlic & onion powder thickens the lemon-broth pan sauce naturally.",
      "Hard cheese & butter only: starchy pasta water + butter + finely grated aged Parmesan creates a creamy pasta coating with zero heavy cream or milk.",
      "Emerson-ready workflow: Step 5 explicitly pulls a bowl of plain buttered Parmesan penne before folding in the baby spinach."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Thin-sliced chicken breast cutlets (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Lemons (2 large)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh baby spinach (5 oz bag — check staples)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Unsalted butter (5 tbsp)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Parmesan cheese (2 oz / 1/2 cup grated)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Gluten-free or regular penne pasta (12 oz box)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Low-FODMAP chicken broth (8 oz / 1 cup)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Gluten-free 1-to-1 flour or regular all-purpose flour (check pantry)"
      }
    ],
    "emerson": "Huge family hit — crispy golden chicken cutlets and plain buttered Parmesan penne (pulled before spinach) served completely separate.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "w2_fri": {
    "id": "w2_fri",
    "source": "Week 2",
    "imgKey": "w2_fri",
    "servings": 4,
    "prepTime": "10 min",
    "cookTime": "15 min",
    "pace": "Quick ≤25m",
    "category": "quick",
    "time": "10m prep · 15m cook",
    "title": "Loaded Mild Chili & Aged-Cheddar Baked Potatoes",
    "blurb": "Shatteringly crisp-skinned, cloud-fluffy russet potatoes split with salted butter and piled with warm mild beef chili, melted aged sharp cheddar, and a bright side salad.",
    "sourceName": "The Family Table Original (NYT Cooking Style)",
    "sourceUrl": "",
    "repurposeBadge": "Uses Wed Mild Chili",
    "repurposeNote": "Hybrid microwave + 425°F oven method delivers a true steakhouse-crisp baked potato skin in 20 minutes flat while Wednesday's reserved chili warms on the stove.",
    "dependsOn": {
      "mealId": "w2_wed",
      "fallbackAisle": "Meat & Seafood",
      "fallbackName": "1 lb ground beef + 1 tbsp tomato paste & cumin (quick skillet chili)"
    },
    "nutrition": {
      "calories": 670,
      "protein": "35g",
      "carbs": "58g",
      "fat": "34g",
      "saturatedFat": "16g",
      "fiber": "6g",
      "sodium": "640mg"
    },
    "ingredients": [
      "4 large russet baking potatoes (about 9 to 10 oz each), scrubbed clean and dried",
      "2.75 to 3 cups reserved Slow-Cooker Mild Beef & Green Pepper Chili from Wednesday",
      "2 tbsp salted butter, cut into 4 pats",
      "5 oz (about 1.25 cups) freshly shredded aged sharp cheddar cheese",
      "1/2 cup thinly sliced scallion green tops only (white bulbs discarded)",
      "2 tbsp extra-virgin olive oil, divided (1 tbsp for potato skins, 1 tbsp for salad dressing)",
      "1 tsp kosher salt, divided (3/4 tsp for potato skins, 1/4 tsp for salad)",
      "1 heart romaine lettuce, chopped (about 4 cups, for crisp side salad)",
      "1 medium carrot, peeled and coarsely shredded (about 1/2 cup, for side salad)",
      "2 tsp fresh lemon juice and a pinch of black pepper (for side salad)"
    ],
    "steps": [
      "1. Preheat & par-cook russets in microwave: Preheat the oven to 425°F. Pierce each scrubbed, dry russet potato 6 to 8 times all over with a fork. Arrange on a microwave-safe plate and microwave on High for 8 to 10 minutes (flipping halfway through) until the centers yield slightly when gently squeezed with an oven mitt.",
      "2. Crisp skins at 425°F: Transfer the hot potatoes to a rimmed sheet pan, rub skins all over with 1 tbsp olive oil and 3/4 tsp kosher salt, and set directly on the middle oven rack (or on the sheet pan). Bake at 425°F for 10 to 12 minutes until the skins are dry, crackly-crisp, and a paring knife slides effortlessly into the center (205°F internal).",
      "3. Warm Wednesday's mild chili: While the potatoes crisp in the oven, spoon the 2.75 to 3 cups reserved Mild Beef Chili into a small saucepan over medium-low heat (adding 2 tbsp water or beef broth if very thick). Simmer gently, stirring occasionally, for 5 to 6 minutes until piping hot (165°F).",
      "4. Toss the crisp lemon-carrot side salad: In a medium salad bowl, whisk together 1 tbsp olive oil, 2 tsp fresh lemon juice, 1/4 tsp kosher salt, and a pinch of black pepper. Add the 4 cups chopped romaine and 1/2 cup shredded carrot; toss just before serving.",
      "5. Split, fluff & load the potatoes: Slice each crispy potato lengthwise down the top, pinch the ends inward with a clean kitchen towel to pop open the fluffy interior, and mash 1/2 tbsp salted butter into the steamy flesh of each potato with a fork.",
      "6. Melt aged cheddar & serve: Ladle generous scoops of warm mild beef chili over each buttered potato, blanket with 1.25 cups shredded aged sharp cheddar (pop under the 425°F oven heat for 60 seconds if extra-melty cheese is desired), scatter with sliced scallion green tops, and serve alongside the crisp romaine salad."
    ],
    "swaps": [
      "Zero sour cream or soft cheese: salted butter mashed straight into the steaming potato + melted aged sharp cheddar makes every bite rich and dairy-compliant.",
      "20-minute hybrid bake: microwaving first cuts 40 minutes off oven time while 10–12 minutes bare at 425°F crisps the salted skins.",
      "Standalone fallback: if Wednesday Chili was skipped, brown 1 lb ground beef in 10 minutes with 1 tbsp tomato paste, 2 tsp sweet paprika, 1.5 tsp cumin, 1/2 tsp garlic powder, salt, and 3/4 cup low-FODMAP beef broth."
    ],
    "groceries": [
      {
        "aisle": "Produce",
        "name": "Russet potatoes (4 large, ~2.25 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Romaine lettuce (1 head — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Carrots (1 medium — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Scallions, green tops only (1/2 bunch)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Aged sharp cheddar cheese (5 oz)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Salted butter (3 tbsp)"
      }
    ],
    "emerson": "Flexible Friday Night: Serve a plain butter-and-melted-cheddar baked potato with warm mild chili in a side cup, OR Friday backup pizza / hot dog.",
    "emersonShort": "Flexible / Backup OK",
    "emersonBackup": true
  },
  "w2_sat": {
    "id": "w2_sat",
    "source": "Week 2",
    "imgKey": "w2_sat",
    "servings": 4,
    "prepTime": "15 min",
    "cookTime": "14 min",
    "pace": "Oven · Sheet-Pan",
    "category": "oven",
    "time": "15m prep · 14m oven",
    "title": "Sheet-Pan Lime-Cumin Steak Fajitas with Green Peppers",
    "blurb": "High-heat roasted and broiled flank steak strips and sweet charred green bell peppers tossed in a zesty lime-cumin-oregano marinade with warm corn tortillas and aged sharp cheddar.",
    "sourceName": "NYT Cooking — Steak Fajitas by Martha Rose Shulman (Adapted Sheet-Pan Low-FODMAP)",
    "sourceUrl": "https://cooking.nytimes.com/recipes/1018078-steak-fajitas",
    "repurposeBadge": "Zero Onion · Zero Heat",
    "repurposeNote": "Preheating the bare sheet pan at 450°F before adding the marinated steak and green peppers gives cast-iron sizzle and char in 14 minutes with one-pan cleanup.",
    "nutrition": {
      "calories": 630,
      "protein": "48g",
      "carbs": "40g",
      "fat": "31g",
      "saturatedFat": "12g",
      "fiber": "7g",
      "sodium": "600mg"
    },
    "ingredients": [
      "1.5 lb flank steak or trimmed skirt steak, sliced across the grain into thin 1/4-inch strips",
      "3 medium green bell peppers, cored, seeded, and sliced into 1/4-inch strips (ZERO onions, ZERO jalapeños)",
      "3 tbsp extra-virgin olive oil",
      "2 juicy limes (1 zested to yield 1 tsp zest and juiced to yield 2.5 tbsp fresh lime juice; 1 cut into 8 wedges for serving)",
      "2 tsp ground cumin",
      "1.5 tsp dried oregano (preferably Mexican oregano)",
      "1.5 tsp sweet paprika",
      "1/2 tsp mild Spanish smoked paprika (sweet, non-spicy)",
      "1 tsp garlic powder",
      "3/4 tsp onion powder",
      "1.25 tsp kosher salt",
      "1/4 tsp freshly ground black pepper",
      "12 small (6-inch) corn tortillas",
      "4 oz (1 cup) freshly shredded aged sharp cheddar cheese",
      "2 cups shredded romaine or iceberg lettuce",
      "1/3 cup thinly sliced scallion green tops only (white bulbs discarded)"
    ],
    "steps": [
      "1. Preheat oven & bare sheet pan to 450°F: Place a rack in the upper third of the oven (about 6 inches below the broiler element), set a large heavy 18x13-inch rimmed sheet pan inside, and preheat to 450°F so the metal gets searing-hot.",
      "2. Whisk the zero-heat lime-cumin marinade: In a large mixing bowl, whisk together 3 tbsp olive oil, 2.5 tbsp fresh lime juice, 1 tsp lime zest, 2 tsp ground cumin, 1.5 tsp dried oregano, 1.5 tsp sweet paprika, 1/2 tsp mild smoked paprika, 1 tsp garlic powder, 3/4 tsp onion powder, 1.25 tsp kosher salt, and 1/4 tsp black pepper.",
      "3. Slice & toss steak and green peppers: Slice the 1.5 lb flank or skirt steak strictly AGAINST the grain into 1/4-inch strips (about 2 to 3 inches long). Add the steak strips and sliced green bell peppers to the marinade bowl, toss thoroughly to coat every strip, and let marinate at room temperature for 5 to 10 minutes while the oven finishes preheating.",
      "4. Sizzle-roast & broil for charred edges: Carefully pull out the preheated 450°F sheet pan and spread the steak and green pepper strips into an even single layer (they should sizzle on contact; keep peppers toward the outer edges and steak slightly grouped so it stays juicy). Roast at 450°F for 9 to 10 minutes, then switch the oven to BROIL on High for 2 to 3 minutes until the pepper edges blister and the steak strips brown nicely (medium/medium-rare, ~135°F).",
      "5. Warm the corn tortillas: While the pan broils, toast the 12 corn tortillas in a dry skillet over medium-high heat for 20 to 30 seconds per side until pliable and lightly blistered (or wrap stacks of 6 in damp paper towels and microwave for 45 to 60 seconds), then wrap in a clean kitchen towel to keep steamy-warm.",
      "6. Serve family-style: Squeeze 2 lime wedges over the sizzling sheet pan and scatter with sliced scallion green tops. Serve family-style with warm corn tortillas, shredded aged sharp cheddar, crisp shredded lettuce, and remaining lime wedges."
    ],
    "swaps": [
      "100% onion-free & zero-jalapeño fajitas: 3 sweet green bell peppers + garlic powder + onion powder + scallion green tops give classic sizzling fajita flavor without FODMAP triggers.",
      "Zero chili heat, zero tomato salsa, zero sour cream: sweet & mild smoked paprika + fresh lime + aged sharp cheddar keep toppings bright, mild, and dairy-compliant.",
      "Preheated sheet-pan trick: dropping the marinated strips onto a 450°F pan prevents steaming and locks in tender steak juices."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Flank steak or skirt steak (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Green bell peppers (3 medium)"
      },
      {
        "aisle": "Produce",
        "name": "Limes (2)"
      },
      {
        "aisle": "Produce",
        "name": "Romaine or iceberg lettuce (check staples)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Aged sharp cheddar (4 oz / 1 cup shredded)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Corn tortillas, 6-inch (1 pack of 12+)"
      }
    ],
    "emerson": "Taco & fajita night hit! Emerson builds his own plate with plain seared steak strips, shredded aged cheddar, lettuce, and warm corn tortillas.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "v_tenders": {
    "id": "v_tenders",
    "source": "Swap Vault",
    "imgKey": "v_tenders",
    "servings": 4,
    "prepTime": "15 min",
    "cookTime": "20 min",
    "pace": "Oven · Sheet-Pan",
    "category": "oven",
    "time": "15m prep · 20m oven",
    "title": "Crispy Oven Parmesan Chicken Tenders & Roasted Carrot Fries",
    "blurb": "Crunchy golden Parmesan-herb panko chicken tenders drizzled with melted butter and baked on one sheet pan alongside caramelized carrot fries and fresh lemon wedges.",
    "sourceName": "RecipeTin Eats — Oven-Fried Parmesan Chicken Tenders (Low-FODMAP Adapted)",
    "sourceUrl": "https://www.recipetineats.com/oven-fried-parmesan-baked-chicken-tenders/",
    "repurposeBadge": "Swap Vault · Kid & Adult Hit",
    "repurposeNote": "Pre-toasting or butter-drizzling the Parmesan panko crust at 425°F delivers deep fried-chicken crunch in 20 minutes with zero skillet splatter; extra tenders reheat crisp in 5 minutes at 400°F.",
    "nutrition": {
      "calories": 515,
      "protein": "46g",
      "carbs": "32g",
      "fat": "22g",
      "saturatedFat": "9g",
      "fiber": "5g",
      "sodium": "810mg"
    },
    "ingredients": [
      "1.5 lb chicken breast tenders (about 10 to 12 tenders), patted dry",
      "1.5 lb medium carrots, peeled and cut into 3-inch by 1/2-inch fries",
      "2 large eggs",
      "1 1/4 cups gluten-free or regular panko breadcrumbs",
      "2/3 cup finely grated Parmesan cheese",
      "1 1/2 tsp dried Italian seasoning",
      "3/4 tsp garlic powder",
      "1/2 tsp onion powder",
      "3 tbsp salted butter, melted",
      "1 1/2 tbsp extra-virgin olive oil",
      "1 1/4 tsp kosher salt, divided, plus 1/4 tsp freshly ground black pepper",
      "1 medium lemon, cut into 4 wedges"
    ],
    "steps": [
      "Position an oven rack in the upper-middle third and preheat the oven to 425°F. Line an 18-by-13-inch rimmed sheet pan with parchment paper.",
      "On one half of the prepared sheet pan, toss the carrot fries with 1 1/2 tbsp olive oil, 1/2 tsp kosher salt, and a pinch of black pepper, then spread them in an even single layer.",
      "In a shallow medium bowl, whisk the 2 eggs with 1 tbsp water and 1/4 tsp kosher salt until smooth. In a second wide shallow dish, toss together the panko breadcrumbs, grated Parmesan, Italian seasoning, garlic powder, onion powder, remaining 1/2 tsp kosher salt, and remaining black pepper.",
      "Working with one tender at a time, dip the chicken into the beaten egg, let excess drip off, and press firmly into the Parmesan-panko mixture on both sides so a thick, even crust adheres. Arrange the breaded tenders in a single layer on the empty half of the sheet pan.",
      "Slowly drizzle the 3 tbsp melted salted butter evenly over the tops of the breaded chicken tenders so every crumb is lightly moistened for golden browning.",
      "Bake at 425°F for 18 to 20 minutes (flipping the carrot fries halfway through; no need to flip the tenders) until the chicken reaches 165°F internally with a crisp golden-brown crust and the carrot fries are tender with caramelized edges. Serve hot with lemon wedges."
    ],
    "swaps": [
      "Zero fresh garlic or onion: 3/4 tsp garlic powder and 1/2 tsp onion powder mixed into the Parmesan-panko coating give classic savory flavor without FODMAP triggers.",
      "Dairy-compliant crunch: uses finely grated aged Parmesan and melted salted butter instead of buttermilk marinades.",
      "Works 1:1 with gluten-free panko or regular panko breadcrumbs with zero spice and zero tomato."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Chicken breast tenders (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Carrots (1.5 lb, for carrot fries)"
      },
      {
        "aisle": "Produce",
        "name": "Lemon (1)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Parmesan cheese (3 oz / 3/4 cup grated)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Salted butter (3 tbsp)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Large eggs (2)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Panko breadcrumbs, GF or regular (1 1/4 cups)"
      }
    ],
    "emerson": "Ultimate family win — homemade crunchy Parmesan chicken tenders and sweet roasted carrot fries plated side-by-side with zero backup needed.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "v_teriyaki": {
    "id": "v_teriyaki",
    "source": "Swap Vault",
    "imgKey": "v_teriyaki",
    "servings": 4,
    "prepTime": "10 min",
    "cookTime": "12 min",
    "pace": "Quick ≤25m",
    "category": "quick",
    "time": "10m prep · 12m cook",
    "title": "20-Minute Teriyaki Ground Turkey & Green Bean Rice Bowls",
    "blurb": "Caramelized ground turkey and crisp-tender green beans tossed in a glossy homemade maple-soy-ginger teriyaki glaze over fluffy steamed jasmine rice.",
    "sourceName": "RecipeTin Eats — Quick Asian Ground Meat Rice Bowls (Low-FODMAP Teriyaki Adapted)",
    "sourceUrl": "https://www.recipetineats.com/asian-beef-bowls/",
    "repurposeBadge": "Swap Vault · 20-Min Skillet",
    "repurposeNote": "Whisking your own maple-soy-ginger glaze takes 60 seconds and avoids the hidden garlic, onion, and honey found in bottled teriyaki sauces.",
    "nutrition": {
      "calories": 560,
      "protein": "39g",
      "carbs": "68g",
      "fat": "14g",
      "saturatedFat": "3.5g",
      "fiber": "3g",
      "sodium": "840mg"
    },
    "ingredients": [
      "1.5 lb 93/7 lean ground turkey",
      "12 oz fresh green beans, trimmed and cut into 1 1/2-inch pieces",
      "1 1/2 cups dry jasmine rice, rinsed",
      "1 tbsp neutral cooking oil (avocado or canola oil)",
      "1/3 cup low-sodium soy sauce (or gluten-free tamari)",
      "3 tbsp pure maple syrup",
      "1 tbsp unseasoned rice vinegar",
      "1 tbsp freshly grated ginger (from a 1-inch peeled knob)",
      "3/4 tsp garlic powder",
      "2 tsp cornstarch whisked with 1/3 cup cold water",
      "1 1/2 tsp toasted sesame oil",
      "1/2 cup thinly sliced scallion green tops only, plus 2 tsp toasted sesame seeds"
    ],
    "steps": [
      "In a medium saucepan, combine the rinsed jasmine rice, 2 1/4 cups water, and 1/2 tsp kosher salt. Bring to a boil over high heat, cover tightly, reduce heat to low, and simmer for 14 minutes; remove from heat and let steam covered for 5 minutes before fluffing.",
      "Meanwhile, in a small bowl or liquid measuring cup, whisk together the soy sauce, pure maple syrup, rice vinegar, grated fresh ginger, garlic powder, and the cornstarch-water slurry until completely smooth.",
      "Heat a 12-inch skillet over medium-high heat with 1/4 cup water and the cut green beans. Cover and steam-sauté for 3 to 4 minutes until bright green and crisp-tender, then transfer the green beans to a plate and wipe the skillet dry.",
      "Return the 12-inch skillet to medium-high heat and warm 1 tbsp neutral cooking oil until shimmering. Add the ground turkey in an even layer, let it sear undisturbed for 2 minutes to build golden brown bits, then break into bite-sized crumbles and cook for 4 to 5 minutes until no pink remains.",
      "Give the teriyaki sauce bowl a quick re-whisk, pour it over the browned turkey, and return the green beans to the skillet (reserving a plain handful of green beans on the side if Emerson prefers them unglazed). Simmer, tossing constantly, for 1 to 2 minutes until the glaze bubbles into a thick, glossy coating.",
      "Remove from heat and drizzle with 1 1/2 tsp toasted sesame oil. Divide fluffy jasmine rice among 4 bowls, spoon the glazed teriyaki turkey and green beans on top, and garnish with sliced scallion green tops and toasted sesame seeds."
    ],
    "swaps": [
      "Honey-free & FODMAP-safe teriyaki: pure maple syrup replaces high-FODMAP honey, and 3/4 tsp garlic powder + fresh ginger replace fresh garlic cloves.",
      "Scallion green tops only (discard white bulbs) and zero chili flakes or sriracha keep the glaze 100% mild and gut-friendly.",
      "Use gluten-free tamari in place of soy sauce whenever a gluten-free bowl is needed."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Lean ground turkey, 93/7 (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh green beans (12 oz — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Scallions, green tops only (1 bunch)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh ginger root (1 small knob)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Jasmine white rice (1 1/2 cups dry)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Toasted sesame seeds (1 tbsp)"
      }
    ],
    "emerson": "Sweet-savory takeout-style glaze! Plate the teriyaki turkey, plain fluffy white rice, and crisp green beans in three separate sections on Emerson’s plate.",
    "emersonShort": "Emerson Friendly",
    "emersonBackup": false
  },
  "v_steakbites": {
    "id": "v_steakbites",
    "source": "Swap Vault",
    "imgKey": "v_steakbites",
    "servings": 4,
    "prepTime": "15 min",
    "cookTime": "15 min",
    "pace": "Quick ≤25m",
    "category": "quick",
    "time": "15m prep · 15m skillet",
    "title": "Herb-Butter Sirloin Steak Bites, Crispy Diced Potatoes & Broccoli",
    "blurb": "Crusty seared top sirloin cubes tossed off-heat in fragrant rosemary-parsley butter alongside golden skillet-crisped Yukon Gold potatoes and tender steamed broccoli.",
    "sourceName": "The Kitchn — Garlic Butter Steak Bites with Crispy Potatoes (Low-FODMAP Adapted)",
    "sourceUrl": "https://www.thekitchn.com/garlic-butter-steak-bites-with-potatoes-recipe-23709034",
    "repurposeBadge": "Swap Vault · Steakhouse Night",
    "repurposeNote": "Par-microwaving diced Yukon Golds for 4 minutes gives you fluffy centers and shatteringly crisp golden skillet edges in half the usual time.",
    "nutrition": {
      "calories": 555,
      "protein": "42g",
      "carbs": "34g",
      "fat": "27g",
      "saturatedFat": "10g",
      "fiber": "5g",
      "sodium": "820mg"
    },
    "ingredients": [
      "1.5 lb top sirloin steak, trimmed and cut into 1-inch cubes",
      "1.5 lb Yukon Gold potatoes, unpeeled and cut into 3/4-inch dice",
      "12 oz fresh broccoli crowns, cut into bite-sized florets (about 4 cups)",
      "2 tbsp neutral high-heat oil (avocado or canola oil), divided",
      "3 tbsp salted butter, divided",
      "1 tsp dried crushed rosemary (or 2 tsp finely minced fresh rosemary)",
      "2 tbsp finely chopped fresh flat-leaf parsley (or 1 1/2 tsp dried parsley)",
      "3/4 tsp garlic powder, divided",
      "1/2 tsp onion powder",
      "1 1/2 tsp kosher salt, divided",
      "1/2 tsp freshly ground black pepper, divided"
    ],
    "steps": [
      "Place the diced Yukon Gold potatoes in a microwave-safe bowl with 2 tbsp water, cover loosely, and microwave on High for 4 minutes until barely fork-tender; drain well and pat dry with paper towels.",
      "Pat the sirloin steak cubes thoroughly dry with paper towels, then toss in a bowl with 3/4 tsp kosher salt, 1/4 tsp black pepper, 1/4 tsp garlic powder, and 1/2 tsp onion powder.",
      "Heat 1 tbsp neutral oil and 1 tbsp salted butter in a heavy 12-inch cast-iron or stainless-steel skillet over medium-high heat. Add the par-cooked potatoes in a single layer, season with 1/2 tsp kosher salt and 1/4 tsp black pepper, and cook for 6 to 7 minutes, tossing every 2 minutes, until deep golden brown and crispy on all sides. Transfer potatoes to a warm serving platter.",
      "While the potatoes crisp, place the broccoli florets in a microwave-safe bowl with 3 tbsp water, cover, and steam in the microwave for 3 minutes (or steam in a saucepan steamer basket for 4 minutes) until bright green and tender-crisp; drain and season with the remaining 1/4 tsp kosher salt.",
      "Wipe out the skillet, return it to high heat with the remaining 1 tbsp neutral oil until just smoking, and arrange the seasoned steak bites in an uncrowded single layer (work in 2 quick batches if needed). Sear undisturbed for 2 minutes to form a deep brown crust, then toss and sear 1 to 2 minutes more for medium-rare to medium (130°F to 140°F).",
      "Turn off the heat, return all steak bites to the warm skillet, and immediately add the remaining 2 tbsp salted butter, rosemary, parsley, and remaining 1/2 tsp garlic powder, tossing for 30 seconds until the foamy herb butter coats every bite. Serve immediately alongside the crispy potatoes and broccoli."
    ],
    "swaps": [
      "Zero fresh garlic cloves: tossing the hot steak bites off-heat with salted butter, rosemary, parsley, and 1/2 tsp garlic powder delivers steakhouse flavor with zero burnt garlic bitterness and zero FODMAPs.",
      "100% dairy-compliant using pure salted butter only — no cream sauces needed.",
      "Naturally gluten-free, tomato-free, onion-free, and completely mild."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Top sirloin steak (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Yukon Gold potatoes (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Broccoli (12 oz crowns — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh flat-leaf parsley (1 small bunch)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Salted butter (4 tbsp / 1/2 stick)"
      }
    ],
    "emerson": "Steakhouse favorite with three 100% separate components on the plate: tender buttery sirloin bites, crispy golden diced potatoes, and steamed broccoli.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "v_chowder": {
    "id": "v_chowder",
    "source": "Swap Vault",
    "imgKey": "v_chowder",
    "servings": 4,
    "prepTime": "15 min",
    "cookTime": "6 hr Low (or 3 hr High)",
    "pace": "Slow Cooker",
    "category": "slow",
    "time": "15m AM · 6h Low",
    "title": "Slow-Cooker Velvety Chicken, Potato & Cheddar Chowder",
    "blurb": "Rich, golden milk-free chowder naturally thickened by mashing buttery Yukon Gold potatoes right in the slow cooker with tender shredded chicken, carrots, and melted aged sharp cheddar.",
    "sourceName": "The Rustic Foodie — Slow-Cooker Chicken Potato Soup (Low-FODMAP Cheddar Adapted)",
    "sourceUrl": "https://www.therusticfoodie.com/slow-cooker-chicken-potato-soup/",
    "repurposeBadge": "Swap Vault · Zero Cream/Celery",
    "repurposeNote": "Mashing one-third of the cooked Yukon Golds with salted butter builds a velvety, spoon-coating chowder body without a single drop of milk, heavy cream, or flour.",
    "nutrition": {
      "calories": 545,
      "protein": "43g",
      "carbs": "42g",
      "fat": "23g",
      "saturatedFat": "12g",
      "fiber": "5g",
      "sodium": "890mg"
    },
    "ingredients": [
      "1.5 lb boneless, skinless chicken thighs, trimmed",
      "2 lb Yukon Gold potatoes, peeled and cut into 3/4-inch cubes",
      "3 medium carrots (about 8 oz), peeled and cut into 1/2-inch dice",
      "4 cups low-FODMAP chicken broth",
      "1 tsp dried thyme leaves",
      "3/4 tsp garlic powder",
      "3/4 tsp onion powder",
      "1 dried bay leaf",
      "1 1/4 tsp kosher salt, plus 1/2 tsp freshly ground black pepper",
      "3 tbsp salted butter, cut into pieces",
      "1 1/2 cups (6 oz) freshly shredded aged sharp cheddar cheese, divided, plus 1/2 cup thinly sliced scallion green tops only"
    ],
    "steps": [
      "Arrange the cubed Yukon Gold potatoes and diced carrots in the bottom of a 5- to 6-quart slow cooker, then nestle the boneless, skinless chicken thighs on top.",
      "Sprinkle the dried thyme, garlic powder, onion powder, 1 1/4 tsp kosher salt, and 1/2 tsp black pepper evenly over the chicken and vegetables, tuck in the bay leaf, and pour in the 4 cups low-FODMAP chicken broth.",
      "Cover and cook on Low for 6 hours (or on High for 3 hours) until the potatoes are very tender when pierced with a fork and the chicken thighs reach at least 175°F and shred effortlessly.",
      "Discard the bay leaf and transfer the cooked chicken thighs to a cutting board; shred into bite-sized pieces using two forks.",
      "Add the 3 tbsp salted butter directly to the hot slow cooker and use a potato masher to mash roughly one-third of the tender potato cubes right in the broth until the soup turns thick, golden, and velvety while leaving plenty of soft potato chunks intact.",
      "Return the shredded chicken to the pot and stir in 1 cup of the shredded aged sharp cheddar over Low/Warm heat for 2 minutes until smoothly melted. Ladle into 4 warm bowls and top with the remaining 1/2 cup aged cheddar and sliced scallion green tops."
    ],
    "swaps": [
      "100% milk-free & cream-free chowder: naturally starchy Yukon Gold potatoes mashed with salted butter and aged sharp cheddar create rich chowder creaminess using only compliant hard cheese and butter.",
      "Zero celery, zero onions, zero fresh garlic cloves — make sure your chicken broth carton is certified low-FODMAP (no onion or celery extracts).",
      "Zero spice and zero tomato for a soothing, family-friendly slow-cooker night."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Boneless, skinless chicken thighs (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Yukon Gold potatoes (2 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Carrots (3 medium — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Scallions, green tops only (1 bunch)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Aged sharp cheddar cheese (6 oz)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Salted butter (3 tbsp)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Low-FODMAP chicken broth (32 oz / 1 carton)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Cornstarch (2 tbsp)"
      }
    ],
    "emerson": "Emerson loves cozy, non-spicy soups! Serve a warm bowl of mild chicken-and-potato chowder topped with extra shredded sharp cheddar (skip the scallion greens on his bowl).",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "v_eggroll": {
    "id": "v_eggroll",
    "source": "Swap Vault",
    "imgKey": "v_eggroll",
    "servings": 4,
    "prepTime": "10 min",
    "cookTime": "10 min",
    "pace": "Quick ≤25m",
    "category": "quick",
    "time": "10m prep · 10m cook",
    "title": "15-Minute \"Egg Roll in a Bowl\" Crispy Pork Skillet",
    "blurb": "Savory browned ground pork tossed in one skillet with shredded carrots, tender-crisp green cabbage, fresh ginger, toasted sesame oil, and crunchy romaine ribbons over steamed jasmine rice.",
    "sourceName": "Budget Bytes — Egg Roll in a Bowl (Low-FODMAP Adapted)",
    "sourceUrl": "https://www.budgetbytes.com/egg-roll-in-a-bowl/",
    "repurposeBadge": "Swap Vault · 15-Min Skillet",
    "repurposeNote": "Blending a strict Low-FODMAP portion of green cabbage (3/4 cup per serving) with crisp chopped romaine gives full takeout crunch while staying completely gentle on digestion.",
    "nutrition": {
      "calories": 585,
      "protein": "35g",
      "carbs": "54g",
      "fat": "24g",
      "saturatedFat": "7.5g",
      "fiber": "3.5g",
      "sodium": "790mg"
    },
    "ingredients": [
      "1.5 lb ground pork",
      "1 1/2 cups dry jasmine rice, rinsed",
      "1 tbsp neutral cooking oil (avocado or canola oil)",
      "3 cups thinly shredded green cabbage (about 8 oz — Low-FODMAP 3/4 cup per serving)",
      "1 1/2 cups coarsely shredded carrots (about 6 oz)",
      "2 cups crisp chopped romaine lettuce ribbons",
      "1 tbsp freshly grated ginger (from a 1-inch peeled knob)",
      "3/4 tsp garlic powder, plus 1/2 tsp onion powder",
      "1/4 cup low-sodium soy sauce (or gluten-free tamari)",
      "1 tbsp unseasoned rice vinegar, plus 1 tsp pure maple syrup",
      "2 tsp toasted sesame oil",
      "1/2 cup thinly sliced scallion green tops only, plus 1/4 tsp kosher salt and 1/4 tsp black pepper"
    ],
    "steps": [
      "In a medium saucepan, bring the rinsed jasmine rice, 2 1/4 cups water, and 1/4 tsp kosher salt to a boil over high heat. Cover tightly, reduce heat to low, and simmer for 14 minutes; let stand covered off-heat for 5 minutes, then fluff with a fork.",
      "Meanwhile, heat 1 tbsp neutral cooking oil in a 12-inch skillet or flat-bottomed wok over medium-high heat. Add the ground pork in a flat layer and sear undisturbed for 3 minutes until crispy brown edges form, then break up and cook 3 to 4 minutes more until cooked through (spoon off excess rendered fat if desired, leaving about 1 tbsp in the pan).",
      "Sprinkle the grated fresh ginger, 3/4 tsp garlic powder, 1/2 tsp onion powder, and 1/4 tsp black pepper over the pork and stir-fry for 30 seconds until fragrant. (If Emerson wants plain seasoned crispy pork on the side, scoop out his portion now.)",
      "Add the 3 cups shredded green cabbage and 1 1/2 cups shredded carrots to the skillet along with the soy sauce, rice vinegar, and 1 tsp pure maple syrup.",
      "Toss continuously over medium-high heat for 2 to 3 minutes just until the cabbage and carrots turn glossy and crisp-tender without going limp.",
      "Remove the skillet from the heat and fold in the 2 tsp toasted sesame oil, 2 cups crisp romaine ribbons, and half of the scallion green tops. Serve immediately over bowls of fluffy jasmine rice topped with the remaining scallion greens."
    ],
    "swaps": [
      "Low-FODMAP cabbage calibration: caps green cabbage at 3 cups total (3/4 cup per serving, well within Monash Low-FODMAP guidelines) and boosts volume with FODMAP-free shredded carrots and crisp romaine.",
      "Zero onions, zero garlic cloves, zero sriracha, and zero honey — seasoned with fresh ginger, garlic/onion powder, soy sauce, toasted sesame oil, and a touch of pure maple syrup.",
      "Swap soy sauce for gluten-free tamari if cooking 100% gluten-free."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Ground pork (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Shredded green cabbage or slaw mix (14 oz bag)"
      },
      {
        "aisle": "Produce",
        "name": "Carrots (2 medium — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Romaine lettuce (1 head — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Scallions, green tops only (1 bunch)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh ginger root (1 small knob)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Jasmine white rice (1 1/2 cups dry)"
      }
    ],
    "emerson": "Scoop out a portion of savory ginger-soy crispy pork before adding the cabbage slaw to serve alongside plain white rice and carrot sticks, or treat as an easy backup night (chicken nuggets or hot dog).",
    "emersonShort": "Easy Backup OK",
    "emersonBackup": true
  },
  "v_pizzas": {
    "id": "v_pizzas",
    "source": "Swap Vault",
    "imgKey": "v_pizzas",
    "servings": 4,
    "prepTime": "10 min",
    "cookTime": "12 min",
    "pace": "Oven · Quick",
    "category": "quick",
    "time": "10m prep · 12m oven",
    "title": "Crispy Thin-Crust Corn Tortilla Bar Pizzas (Cheese & Spinach)",
    "blurb": "Shatteringly crisp double-stacked corn tortilla personal bar pizzas brushed with herb-infused tomato paste and bubbling with aged sharp cheddar and Parmesan alongside a bright lemon romaine salad.",
    "sourceName": "Serious Eats — Extra-Crispy Bar-Style Tortilla Pizza by J. Kenji López-Alt (Low-FODMAP Adapted)",
    "sourceUrl": "https://www.seriouseats.com/extra-crispy-bar-style-tortilla-pizza-recipe",
    "repurposeBadge": "Swap Vault · 1x Tomato Paste",
    "repurposeNote": "Gluing two corn tortillas together with shredded aged cheddar creates a sturdy, crackly tavern-style thin crust in 12 minutes — using only 2 tbsp tomato paste across all 4 pizzas.",
    "nutrition": {
      "calories": 485,
      "protein": "24g",
      "carbs": "31g",
      "fat": "30g",
      "saturatedFat": "13g",
      "fiber": "5g",
      "sodium": "690mg"
    },
    "ingredients": [
      "8 (6-inch) corn tortillas",
      "2 tbsp double-concentrated tomato paste",
      "2 1/2 tbsp extra-virgin olive oil, divided",
      "1 tbsp warm water",
      "3/4 tsp dried oregano, plus 1/2 tsp dried basil",
      "1/2 tsp garlic powder, plus 1/4 tsp onion powder",
      "2 cups (8 oz) freshly shredded aged sharp cheddar cheese, divided",
      "1/2 cup (1.5 oz) finely grated Parmesan cheese",
      "2 cups packed fresh baby spinach (for adult pizzas)",
      "4 cups crisp chopped romaine lettuce (for side salad)",
      "2 tsp fresh lemon juice, plus 1/2 tsp kosher salt and 1/4 tsp freshly ground black pepper"
    ],
    "steps": [
      "Position oven racks in the upper and lower thirds and preheat the oven to 425°F. Brush two 18-by-13-inch rimmed sheet pans lightly with 1/2 tbsp of the olive oil and lay 4 corn tortillas flat (2 per pan).",
      "Sprinkle 1/2 cup of the shredded aged sharp cheddar evenly across those 4 bottom tortillas, then press the remaining 4 corn tortillas firmly on top to create 4 double-layer personal bar pizza crusts.",
      "In a small bowl, whisk together the 2 tbsp tomato paste, 1 tbsp olive oil, 1 tbsp warm water, dried oregano, dried basil, garlic powder, onion powder, and 1/4 tsp kosher salt until smooth. Brush this concentrated herb sauce in a thin, even layer all the way to the edges of all 4 tortilla crusts.",
      "In a dry skillet over medium heat (or in a microwave-safe bowl for 45 seconds), wilt the 2 cups baby spinach just until collapsed, press out any excess moisture with a paper towel, and scatter the spinach over 2 or 3 adult pizzas, leaving Emerson’s pizza(s) plain.",
      "Top all 4 pizzas evenly right to the edges with the remaining 1 1/2 cups shredded aged sharp cheddar and the 1/2 cup grated Parmesan so the cheese caramelizes along the tortilla rims. Bake at 425°F for 10 to 12 minutes, swapping pan positions halfway, until the edges are deep golden and crackling crisp and the cheese is bubbling.",
      "While the pizzas bake, toss the chopped romaine lettuce in a salad bowl with the remaining 1 tbsp olive oil, 2 tsp fresh lemon juice, remaining 1/4 tsp kosher salt, and 1/4 tsp black pepper. Let pizzas cool 2 minutes on a cutting board, slice into tavern-style squares or wedges, and serve with the crisp romaine salad."
    ],
    "swaps": [
      "Minimal-tomato marinara replacement: uses just 2 tbsp tomato paste total (1/2 tbsp per serving) whisked with olive oil and Italian herbs — skipping high-acid, garlic-heavy jarred pizza sauce.",
      "100% hard-cheese compliant: aged sharp cheddar + finely grated Parmesan melt into a savory, lacy bar-pizza crust with zero mozzarella or soft dairy.",
      "Naturally gluten-free with 100% corn tortillas and zero heat."
    ],
    "groceries": [
      {
        "aisle": "Produce",
        "name": "Fresh baby spinach (5 oz bag — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Romaine lettuce (1 head — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Lemon (1)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Aged sharp cheddar cheese (8 oz)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Parmesan cheese (2 oz / 1/2 cup grated)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Corn tortillas, 6-inch (8-count pack)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Tomato paste (2 tbsp — small tube)"
      }
    ],
    "emerson": "Pizza night win! Emerson gets his own crispy personal plain-cheese tortilla bar pizza cut into easy squares with zero greens mixed in.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "v_weddingsoup": {
    "id": "v_weddingsoup",
    "source": "Swap Vault",
    "imgKey": "v_weddingsoup",
    "servings": 4,
    "prepTime": "15 min",
    "cookTime": "6 hr Low (or 3 hr High)",
    "pace": "Slow Cooker · Soup",
    "category": "slow",
    "time": "15m AM · 6h Low",
    "title": "Slow-Cooker Parmesan Meatball, Carrot & Spinach Wedding Soup",
    "blurb": "Tender bite-sized herb-Parmesan meatballs slow-simmered in golden low-FODMAP chicken broth with sweet diced carrots, tiny soup pasta pearls, and fresh baby spinach.",
    "sourceName": "NYT Cooking — Italian Wedding Soup by Lidey Heuck (Low-FODMAP Slow-Cooker Adapted)",
    "sourceUrl": "https://cooking.nytimes.com/recipes/1024492-italian-wedding-soup",
    "repurposeBadge": "Swap Vault · Cozy Mild Soup",
    "repurposeNote": "Dropping raw 1-inch mini meatballs straight into the slow cooker keeps them feather-tender while infusing the broth with rich Parmesan-herb savoriness — zero stovetop browning required.",
    "nutrition": {
      "calories": 475,
      "protein": "41g",
      "carbs": "33g",
      "fat": "19g",
      "saturatedFat": "6.5g",
      "fiber": "3.5g",
      "sodium": "880mg"
    },
    "ingredients": [
      "1.25 lb lean ground turkey or 90/10 lean ground beef (or a 50/50 mix)",
      "1 large egg, lightly beaten",
      "3/4 cup finely grated Parmesan cheese, divided (1/2 cup for meatballs, 1/4 cup for serving), plus optional Parmesan rind",
      "1/3 cup gluten-free or regular plain breadcrumbs",
      "1 1/2 tsp dried Italian seasoning",
      "3/4 tsp garlic powder",
      "1/2 tsp onion powder",
      "1 1/4 tsp kosher salt, divided, plus 1/2 tsp freshly ground black pepper",
      "6 cups low-FODMAP chicken broth",
      "3 medium carrots (about 8 oz), peeled and cut into 1/4-inch dice",
      "2/3 cup dry small soup pasta (acini di pepe, ditalini, or gluten-free stelline)",
      "3 cups packed fresh baby spinach, roughly chopped, plus 1 tbsp extra-virgin olive oil"
    ],
    "steps": [
      "Pour the 6 cups low-FODMAP chicken broth into a 5- to 6-quart slow cooker and stir in the diced carrots, 1/4 tsp of the kosher salt, and a Parmesan rind if you have one on hand.",
      "In a large mixing bowl, combine the beaten egg, 1/2 cup grated Parmesan, breadcrumbs, dried Italian seasoning, garlic powder, onion powder, remaining 1 tsp kosher salt, 1/2 tsp black pepper, and 2 tbsp water into a uniform paste. Add the ground turkey (or beef) and mix gently with your hands just until combined without overworking.",
      "With lightly oiled hands (or a 1-tbsp scoop), roll the mixture into roughly 32 to 36 mini 1-inch meatballs and nestle them gently into the broth in the slow cooker.",
      "Cover and cook on Low for 5 1/2 to 6 hours (or on High for 2 1/2 to 3 hours) until the meatballs are firm, tender, and cooked through to 165°F and the carrots are soft.",
      "About 15 minutes before serving, cook the 2/3 cup small soup pasta in a small saucepan of salted boiling water according to package directions until al dente (8 to 9 minutes), then drain well so the pasta stays springy and doesn’t soak up all the broth.",
      "Remove the Parmesan rind if used. Ladle Emerson’s bowl with meatballs, carrots, broth, and cooked pasta first if he prefers no greens, then stir the remaining cooked pasta and chopped baby spinach into the hot slow cooker for 2 minutes until wilted. Serve in warm bowls finished with the remaining 1/4 cup grated Parmesan and a light drizzle of olive oil."
    ],
    "swaps": [
      "Zero mirepoix triggers: skips onions, celery, and fresh garlic cloves completely while layering rich umami from Parmesan, Italian herbs, carrots, and garlic/onion powder.",
      "Cooking the tiny pasta separately for 8 minutes keeps leftovers crystal-clear and lets you easily use gluten-free soup pasta.",
      "100% hard-cheese compliant (aged Parmesan only), zero tomato, and zero spice."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Lean ground turkey (1.25 lb, for mini meatballs)"
      },
      {
        "aisle": "Produce",
        "name": "Carrots (3 medium — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh baby spinach (5 oz bag — check staples)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Parmesan cheese (2.5 oz / 3/4 cup grated)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Large eggs (1)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Low-FODMAP chicken broth (48 oz / 6 cups)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Small soup pasta, acini di pepe or ditalini (3/4 cup)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Panko breadcrumbs, GF or regular (1/3 cup)"
      }
    ],
    "emerson": "Emerson loves non-spicy soups and pasta! Ladle mini Parmesan meatballs, tender carrots, golden broth, and tiny pasta pearls into his bowl before stirring the spinach into the main pot.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "v_lemon_thighs": {
    "id": "v_lemon_thighs",
    "source": "Swap Vault",
    "imgKey": "v_lemon_thighs",
    "servings": 4,
    "prepTime": "15 mins",
    "cookTime": "42 mins",
    "pace": "Oven · Sheet-Pan",
    "category": "oven",
    "time": "15m prep · 42m oven",
    "title": "Sheet-Pan Crispy Lemon-Herb Chicken Thighs & Golden Potatoes",
    "blurb": "Crackling-skin bone-in chicken thighs roasted alongside golden Yukon Gold potato wedges and crisp-tender green beans, finished with warm lemon-butter pan drippings.",
    "sourceName": "NYT Cooking (Low-FODMAP Adapted)",
    "sourceUrl": "https://cooking.nytimes.com/recipes/1020726-sheet-pan-chicken-and-potatoes-with-feta-lemon-and-dill",
    "repurposeBadge": "Swap Vault · 1-Pan Roast",
    "repurposeNote": "Roasting the chicken thighs and potato wedges together lets the potatoes crisp in savory rendered chicken drippings before the green beans jump onto the sheet pan for the final 14 minutes.",
    "nutrition": {
      "calories": 640,
      "protein": "41g",
      "carbs": "34g",
      "fat": "38g",
      "saturatedFat": "12g",
      "fiber": "5g",
      "sodium": "690mg"
    },
    "ingredients": [
      "2.25 lb bone-in, skin-on chicken thighs (4 to 6 thighs), patted very dry",
      "1.5 lb Yukon Gold potatoes, scrubbed and cut into 1-inch wedges",
      "12 oz fresh green beans, trimmed",
      "3 tbsp extra-virgin olive oil, divided",
      "2 tbsp salted butter, cut into small cubes",
      "1 large lemon (finely grated zest + 3 tbsp fresh lemon juice, plus extra wedges)",
      "1 1/2 tsp dried oregano",
      "1 tsp dried rosemary, lightly crushed between fingers",
      "1 tsp garlic powder",
      "3/4 tsp onion powder",
      "1 3/4 tsp kosher salt, divided",
      "1/2 tsp freshly ground black pepper"
    ],
    "steps": [
      "Preheat the oven to 425°F with a rack in the upper-middle position and line a large 18x13-inch rimmed sheet pan with parchment paper or foil for easy cleanup.",
      "In a small bowl, stir together 2 tbsp olive oil, the grated lemon zest, 1 tbsp lemon juice, dried oregano, crushed rosemary, garlic powder, onion powder, 1 1/2 tsp kosher salt, and black pepper.",
      "Place the dry chicken thighs and Yukon Gold potato wedges on the sheet pan, rub two-thirds of the lemon-herb mixture all over the chicken (working a little under the skin while keeping the skin intact), and toss the potato wedges in the remaining mixture.",
      "Arrange the chicken thighs skin-side up with space around them and turn the potato wedges cut-side down in a single layer; roast at 425°F for 28 minutes until the skin starts turning golden and crisp.",
      "Toss the trimmed green beans in a bowl with the remaining 1 tbsp olive oil and 1/4 tsp kosher salt, scatter them onto an open corner of the sheet pan (flipping the potato wedges while the pan is out), and roast 12 to 14 minutes longer until the chicken reaches 175°F to 185°F and the potatoes are deeply golden.",
      "Transfer the crispy chicken, potatoes, and green beans to separate sections of a warm platter, immediately whisk the 2 tbsp cubed salted butter and remaining 2 tbsp fresh lemon juice into the hot sheet-pan drippings, and spoon the glossy butter-lemon pan sauce over top."
    ],
    "swaps": [
      "100% dairy-compliant & Low-FODMAP: omits feta cheese, fresh garlic cloves, and shallots in favor of garlic powder, onion powder, and a glossy salted-butter lemon pan sauce.",
      "Adding the green beans for just the final 12–14 minutes keeps them bright green and crisp-tender while the bone-in thighs render shatteringly crispy skin."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Bone-in, skin-on chicken thighs (2.25 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Yukon Gold potatoes (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh green beans (12 oz)"
      },
      {
        "aisle": "Produce",
        "name": "Lemons (2)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Salted butter (2 tbsp)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Dried rosemary, dried oregano, garlic & onion powder"
      }
    ],
    "emerson": "Roast meat & potatoes home run! Crispy-skinned chicken thighs, golden potato wedges, and green beans roast in distinct zones so Emerson’s plate stays 100% separate.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "v_mongolian_beef": {
    "id": "v_mongolian_beef",
    "source": "Swap Vault",
    "imgKey": "v_mongolian_beef",
    "servings": 4,
    "prepTime": "15 mins",
    "cookTime": "10 mins",
    "pace": "Quick ≤25m",
    "category": "quick",
    "time": "15m prep · 10m cook",
    "title": "20-Minute Crispy Mongolian-Style Flank Steak & Scallion Greens",
    "blurb": "Thinly sliced flank steak tossed in cornstarch and seared to velvety-crisp perfection in a sweet-savory soy, ginger, and brown sugar glaze with scallion greens, broccoli, and jasmine rice.",
    "sourceName": "RecipeTin Eats (Low-FODMAP Adapted)",
    "sourceUrl": "https://www.recipetineats.com/crispy-sticky-mongolian-beef/",
    "repurposeBadge": "Swap Vault · Takeout Hit",
    "repurposeNote": "A light dusting of cornstarch gives thin flank steak restaurant-style crispy caramelized edges in 90 seconds per side without deep-frying.",
    "nutrition": {
      "calories": 615,
      "protein": "42g",
      "carbs": "66g",
      "fat": "19g",
      "saturatedFat": "5g",
      "fiber": "4g",
      "sodium": "940mg"
    },
    "ingredients": [
      "1.5 lb flank steak, sliced thinly (1/4-inch thick) against the grain",
      "1 1/2 cups dry jasmine rice, rinsed",
      "1 large head broccoli (about 12 oz florets), cut into bite-sized florets",
      "1/4 cup + 2 tsp cornstarch, divided",
      "3 tbsp neutral high-heat oil (avocado or vegetable oil), divided",
      "1/3 cup low-sodium soy sauce (or tamari for gluten-free)",
      "1/3 cup low-FODMAP chicken broth (or water)",
      "3 tbsp light brown sugar, lightly packed",
      "1 tbsp freshly grated ginger (or 1 tsp ground ginger)",
      "1 tsp garlic powder",
      "1/2 tsp onion powder",
      "1 tsp toasted sesame oil",
      "1 1/2 cups fresh scallion green tops only, cut into 1-inch pieces"
    ],
    "steps": [
      "Cook the rinsed jasmine rice with 2 1/4 cups water and a pinch of salt in a covered saucepan (or rice cooker) for 15 minutes until fluffy, and steam the broccoli florets until bright green and tender-crisp, about 4 minutes.",
      "Meanwhile, whisk together the soy sauce, low-FODMAP chicken broth, brown sugar, grated ginger, garlic powder, onion powder, toasted sesame oil, and 2 tsp cornstarch in a bowl until completely smooth.",
      "Pat the sliced flank steak dry with paper towels, place in a large bowl, and toss evenly with 1/4 cup cornstarch so every strip has a light, powdery coating (shake off any excess).",
      "Heat 2 tbsp neutral oil in a large 12-inch heavy skillet or wok over high heat until shimmering; sear half of the beef strips in a single uncrowded layer for 60 to 90 seconds per side until browned and crisp at the edges, transfer to a plate, and repeat with the remaining 1 tbsp oil and beef.",
      "Reduce skillet heat to medium, give the sauce bowl a quick re-whisk, and pour into the skillet; simmer for 1 to 1 1/2 minutes, stirring constantly, until thickened into a glossy amber glaze.",
      "Return the crispy beef and the 1-inch scallion green pieces to the skillet, toss for 30 seconds until coated, and serve immediately alongside the fluffy jasmine rice and steamed broccoli."
    ],
    "swaps": [
      "Zero fresh garlic cloves, zero white scallion bulbs, and zero dried red chilies — uses garlic powder, onion powder, fresh ginger, and 1 1/2 cups of 1-inch green scallion tops for classic P.F. Chang’s-style flavor with zero heat.",
      "Sweetened with brown sugar (never honey) and easily made gluten-free using tamari."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Flank steak (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Broccoli (1 large head, ~12 oz — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Scallions, green tops only (2 bunches)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh ginger root (1 small knob)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Jasmine white rice (1 1/2 cups dry)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Cornstarch (5 tbsp)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Low-sodium soy sauce or GF tamari (1/3 cup)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Light brown sugar (3 tbsp)"
      }
    ],
    "emerson": "Huge Chinese-takeout favorite! Sweet-savory mild crispy steak served side-by-side with plain steamed jasmine rice and broccoli (pull Emerson’s beef before tossing in scallion greens if preferred).",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "v_shrimp_scampi": {
    "id": "v_shrimp_scampi",
    "source": "Swap Vault",
    "imgKey": "v_shrimp_scampi",
    "servings": 4,
    "prepTime": "12 mins",
    "cookTime": "13 mins",
    "pace": "Quick ≤25m",
    "category": "quick",
    "time": "12m prep · 13m cook",
    "title": "Lemon-Butter & Parmesan Shrimp Pasta (Low-FODMAP Scampi)",
    "blurb": "Plump seared jumbo shrimp tossed with al dente linguine, baby spinach, and grated Parmesan in a silky lemon-butter pan sauce.",
    "sourceName": "NYT Cooking — Melissa Clark (Low-FODMAP Adapted)",
    "sourceUrl": "https://cooking.nytimes.com/recipes/9101-classic-shrimp-scampi",
    "repurposeBadge": "Swap Vault · 25-Min Pasta",
    "repurposeNote": "Emulsifying starchy pasta cooking water with cold salted butter and aged Parmesan creates a restaurant-glossy scampi sauce without a drop of heavy cream or fresh garlic.",
    "nutrition": {
      "calories": 590,
      "protein": "39g",
      "carbs": "64g",
      "fat": "20g",
      "saturatedFat": "9g",
      "fiber": "3g",
      "sodium": "820mg"
    },
    "ingredients": [
      "1.25 lb jumbo raw shrimp (16/20 count), peeled and deveined, patted dry",
      "12 oz gluten-free or regular linguine (or spaghetti)",
      "4 tbsp salted butter, divided",
      "2 tbsp extra-virgin olive oil",
      "1/2 cup low-FODMAP chicken broth (or 1/4 cup broth + 1/4 cup dry white wine)",
      "1 large lemon (1 1/2 tsp finely grated zest + 3 tbsp fresh lemon juice)",
      "1 tsp garlic powder, divided",
      "1/2 tsp onion powder",
      "4 oz (about 4 packed cups) fresh baby spinach",
      "2/3 cup finely grated Parmesan cheese, plus extra for serving",
      "1/4 cup chopped fresh flat-leaf parsley (or sliced scallion greens)",
      "1 tsp kosher salt + 1/4 tsp freshly ground black pepper"
    ],
    "steps": [
      "Bring a large pot of salted water to a boil and cook the linguine until just al dente according to package directions; reserve 3/4 cup of the starchy pasta water before draining.",
      "While the pasta boils, toss the dry shrimp in a medium bowl with 3/4 tsp kosher salt, black pepper, 1/2 tsp garlic powder, and 1/4 tsp onion powder.",
      "Heat 2 tbsp olive oil and 1 tbsp salted butter in a large 12-inch skillet over medium-high heat; add the shrimp in a single layer and sear for 1 1/2 to 2 minutes per side just until pink and opaque, then transfer immediately to a warm plate.",
      "Lower skillet heat to medium, pour in the low-FODMAP chicken broth (or broth and white wine), lemon zest, lemon juice, remaining 1/2 tsp garlic powder, and remaining 1/4 tsp onion powder, and simmer for 2 minutes to reduce slightly.",
      "Whisk in the remaining 3 tbsp salted butter along with 1/3 cup reserved pasta water until glossy, then add the drained linguine, baby spinach, and grated Parmesan, tossing vigorously for 1 minute until the spinach wilts and the sauce clings to every strand (splash in extra pasta water as needed).",
      "Return the seared shrimp and any plate juices to the skillet, toss gently with fresh parsley, and serve warm with extra grated Parmesan."
    ],
    "swaps": [
      "Zero fresh garlic cloves, zero shallots, and zero red-pepper flakes — garlic powder and onion powder bloom gently in the broth-lemon reduction without burning or triggering FODMAPs.",
      "Uses only salted butter and aged grated Parmesan (zero heavy cream)."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Jumbo raw shrimp, peeled & deveined (1.25 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Lemons (2)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh baby spinach (4 oz — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh flat-leaf parsley (1 small bunch)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Salted butter (4 tbsp / 1/2 stick)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Parmesan cheese (2 oz / 2/3 cup grated)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Gluten-free or regular linguine/spaghetti (12 oz)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Low-FODMAP chicken broth (4 oz / 1/2 cup)"
      }
    ],
    "emerson": "Pasta night option with built-in flexibility: set aside a bowl of plain buttered Parmesan linguine before adding the spinach and shrimp, and pair with quick pan-seared chicken tenders or nuggets if Emerson skips shrimp.",
    "emersonShort": "Easy Backup OK",
    "emersonBackup": true
  },
  "v_pulled_chicken": {
    "id": "v_pulled_chicken",
    "source": "Swap Vault",
    "imgKey": "v_pulled_chicken",
    "servings": 4,
    "prepTime": "15 mins",
    "cookTime": "4 hrs Low",
    "pace": "Slow Cooker",
    "category": "slow",
    "time": "15m prep · 4h Low",
    "title": "Slow-Cooker Maple-Dijon Pulled Chicken & Crispy Potato Wedges",
    "blurb": "Juicy slow-braised pulled chicken coated in a tangy-sweet pure maple and Dijon glaze—100% tomato-free—served alongside oven-crisped russet wedges and green beans.",
    "sourceName": "Damn Delicious (Low-FODMAP Adapted)",
    "sourceUrl": "https://damndelicious.net/2015/10/27/slow-cooker-maple-dijon-chicken-and-broccoli/",
    "repurposeBadge": "Swap Vault · Zero-Tomato BBQ",
    "repurposeNote": "Delivers all the sticky, smoky-sweet comfort of Carolina gold BBQ pulled chicken using pure maple syrup, Dijon mustard, and smoked paprika with zero tomato or honey.",
    "nutrition": {
      "calories": 610,
      "protein": "46g",
      "carbs": "58g",
      "fat": "21g",
      "saturatedFat": "6g",
      "fiber": "6g",
      "sodium": "780mg"
    },
    "ingredients": [
      "2 lb boneless, skinless chicken thighs (or half thighs, half breasts)",
      "1/3 cup pure maple syrup",
      "3 tbsp Dijon mustard",
      "1 1/2 tbsp apple cider vinegar",
      "2 tbsp salted butter, cut into pats",
      "1 1/4 tsp mild smoked paprika",
      "1 tsp garlic powder",
      "3/4 tsp onion powder",
      "1 1/2 tsp kosher salt + 1/2 tsp black pepper, divided",
      "2 tsp cornstarch mixed with 1 tbsp cold water",
      "1.75 lb russet potatoes, scrubbed and cut into 3/4-inch wedges",
      "12 oz fresh green beans, trimmed",
      "2 tbsp extra-virgin olive oil"
    ],
    "steps": [
      "In the slow cooker insert, whisk together the pure maple syrup, Dijon mustard, apple cider vinegar, mild smoked paprika, garlic powder, onion powder, 1 tsp kosher salt, and 1/4 tsp black pepper.",
      "Nestle the chicken thighs into the sauce, turn to coat, dot with the 2 tbsp salted butter, cover, and cook on LOW for 4 to 4 1/2 hours (or HIGH for 2 1/2 hours) until fork-tender.",
      "About 35 minutes before serving, preheat the oven to 425°F; toss the russet potato wedges on a large sheet pan with 1 1/2 tbsp olive oil, 1/2 tsp kosher salt, and remaining black pepper, arrange cut-side down, and roast for 18 minutes.",
      "Flip the potato wedges, toss the trimmed green beans with the remaining 1/2 tbsp olive oil and a pinch of salt on the open side of the sheet pan, and roast 12 to 15 minutes more until the wedges are crisp and golden.",
      "Transfer the tender chicken to a board and shred into bite-sized pieces with two forks; whisk the cornstarch slurry into the hot slow-cooker liquid (or simmer 2 minutes in a small saucepan) until thickened into a glossy gold glaze.",
      "Fold the shredded chicken back into the warm maple-Dijon glaze and serve plated separately alongside the crispy potato wedges and roasted green beans (or pile onto warm rolls or corn tortillas)."
    ],
    "swaps": [
      "Zero ketchup, zero tomato paste, zero honey, and zero fresh alliums — pure maple syrup + Dijon + apple cider vinegar + mild smoked paprika make an addictive Carolina-gold style pulled chicken.",
      "Boneless thighs stay ultra-juicy over 4 hours on LOW without drying out."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Boneless, skinless chicken thighs (2 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Russet potatoes (1.75 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh green beans (12 oz — check staples)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Salted butter (2 tbsp)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Pure maple syrup (1/3 cup)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Dijon mustard (3 tbsp)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Apple cider vinegar (1.5 tbsp)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Cornstarch (2 tsp)"
      }
    ],
    "emerson": "Comfort-food plate with 100% separate components: mild sweet-savory pulled chicken, crispy oven potato wedges, and green beans (optional burger bun or warm corn tortillas on the side).",
    "emersonShort": "Emerson Friendly",
    "emersonBackup": false
  },
  "v_pork_chops": {
    "id": "v_pork_chops",
    "source": "Swap Vault",
    "imgKey": "v_pork_chops",
    "servings": 4,
    "prepTime": "15 mins",
    "cookTime": "22 mins",
    "pace": "≤45m",
    "category": "quick",
    "time": "15m prep · 22m cook",
    "title": "Cast-Iron Rosemary-Butter Pork Chops, Mashed Potatoes & Carrots",
    "blurb": "Thick-cut center-cut pork chops seared golden in cast iron and basted with fragrant rosemary-thyme butter, paired with creamy milk-free Yukon Gold mashed potatoes and tender glazed carrots.",
    "sourceName": "RecipeTin Eats (Low-FODMAP Adapted)",
    "sourceUrl": "https://www.recipetineats.com/just-a-great-pork-rub/",
    "repurposeBadge": "Swap Vault · Classic Roast Plate",
    "repurposeNote": "Pulling thick pork chops from the skillet at 142°F–145°F and resting 5 minutes under foaming rosemary butter keeps them steakhouse-juicy.",
    "nutrition": {
      "calories": 655,
      "protein": "45g",
      "carbs": "42g",
      "fat": "33g",
      "saturatedFat": "15g",
      "fiber": "6g",
      "sodium": "760mg"
    },
    "ingredients": [
      "4 thick center-cut boneless or bone-in pork chops (about 1-inch thick, ~2 lb total)",
      "2 lb Yukon Gold potatoes, peeled and cut into 1 1/2-inch chunks",
      "1 lb carrots, peeled and sliced 1/2-inch thick on the bias",
      "6 tbsp salted butter, divided (3 tbsp for potatoes, 2 tbsp for chops, 1 tbsp for carrots)",
      "1/2 cup warm low-FODMAP chicken broth (plus 1/3 cup water for carrots)",
      "1/3 cup finely grated Parmesan cheese (optional, for mashed potatoes)",
      "1 1/2 tbsp neutral high-heat oil or olive oil",
      "2 sprigs fresh rosemary (or 1 tsp dried crushed rosemary) + 3 sprigs fresh thyme (or 3/4 tsp dried thyme)",
      "1 tsp pure maple syrup (for carrots)",
      "3/4 tsp garlic powder + 1/2 tsp onion powder",
      "2 tsp kosher salt, divided + 1/2 tsp freshly ground black pepper"
    ],
    "steps": [
      "Place the Yukon Gold potato chunks in a medium pot, cover with cold water by 1 inch, add 1 tsp kosher salt, bring to a boil, and simmer for 14 to 16 minutes until fork-tender.",
      "Meanwhile, combine the sliced carrots, 1/3 cup water, 1 tbsp salted butter, 1 tsp pure maple syrup, and 1/4 tsp kosher salt in a covered skillet or saucepan over medium heat; simmer 8 minutes covered, then uncover and cook 3 minutes until tender and glossy.",
      "Pat the pork chops very dry with paper towels, score the outer fat strip in 2 places so they stay flat, and season all over with garlic powder, onion powder, remaining 3/4 tsp kosher salt, and black pepper.",
      "Heat 1 1/2 tbsp oil in a large 12-inch cast-iron skillet over medium-high heat until shimmering; use tongs to sear the fat caps upright for 1 1/2 minutes, then lay the chops flat and sear 3 1/2 to 4 minutes per side until deeply golden.",
      "Reduce skillet heat to medium-low, drop in 2 tbsp salted butter along with the rosemary and thyme, tilt the pan, and spoon the foaming herb butter continuously over the chops for 1 to 1 1/2 minutes until an instant-read thermometer reads 145°F; transfer to a warm plate to rest 5 minutes.",
      "Drain the tender potatoes, mash until smooth with 3 tbsp salted butter, warm low-FODMAP chicken broth, and grated Parmesan (zero milk or cream needed!), and plate separately beside the rested pork chops (spooning pan butter on top) and glazed carrots."
    ],
    "swaps": [
      "Milk-free & cream-free mashed potatoes: buttery Yukon Golds whipped with salted butter, warm low-FODMAP chicken broth, and optional aged Parmesan taste rich and velvety with zero lactose.",
      "Zero shallots or garlic cloves in the cast-iron baste — fresh rosemary, thyme, and garlic/onion powder rub infuse the foaming butter cleanly."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Thick center-cut pork chops (4 chops, ~2 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Yukon Gold potatoes (2 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Carrots (1 lb — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Fresh rosemary & thyme sprigs (1 small pack, or use dried)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Salted butter (6 tbsp / 3/4 stick)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Parmesan cheese (1.5 oz / 1/3 cup grated)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Low-FODMAP chicken broth (4 oz / 1/2 cup)"
      }
    ],
    "emerson": "Classic meat-and-potatoes winner! Juicy pan-seared pork chop, creamy butter-broth mashed potatoes, and sweet carrots served 100% separate on the plate.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "v_turkey_tacos": {
    "id": "v_turkey_tacos",
    "source": "Swap Vault",
    "imgKey": "v_turkey_tacos",
    "servings": 4,
    "prepTime": "10 mins",
    "cookTime": "10 mins",
    "pace": "Quick ≤25m",
    "category": "quick",
    "time": "10m prep · 10m cook",
    "title": "20-Minute Crispy Ground Turkey & Aged-Cheddar Tacos",
    "blurb": "Savory skillet-browned ground turkey simmered in a homemade mild onion-free taco seasoning, tucked into crisp-warmed corn tortillas with aged sharp cheddar, romaine, and lime.",
    "sourceName": "Once Upon a Chef (Low-FODMAP Adapted)",
    "sourceUrl": "https://www.onceuponachef.com/recipes/chicken-tacos.html",
    "repurposeBadge": "Swap Vault · 1.5 Tbsp Tomato Paste",
    "repurposeNote": "Store-bought taco packets are packed with dehydrated onion, garlic, and cayenne — this 30-second pantry blend gives classic taco-night flavor with zero heat and just 1.5 tbsp tomato paste.",
    "nutrition": {
      "calories": 565,
      "protein": "43g",
      "carbs": "41g",
      "fat": "26g",
      "saturatedFat": "10g",
      "fiber": "6g",
      "sodium": "740mg"
    },
    "ingredients": [
      "1.5 lb 93/7 lean ground turkey",
      "1 1/2 tbsp extra-virgin olive oil (plus light brush for tortillas)",
      "2 tsp ground cumin",
      "2 tsp sweet paprika (plus 1/2 tsp mild smoked paprika, optional)",
      "1 tsp dried oregano",
      "1 tsp garlic powder",
      "3/4 tsp onion powder",
      "1 1/4 tsp kosher salt + 1/4 tsp freshly ground black pepper",
      "1.5 tbsp tomato paste",
      "1/2 cup low-FODMAP chicken broth",
      "12 corn tortillas (6-inch)",
      "1 1/2 cups (6 oz) shredded aged sharp cheddar cheese",
      "2 cups finely shredded crisp romaine lettuce + 1 lime, cut into wedges (plus optional sliced scallion greens)"
    ],
    "steps": [
      "Preheat the oven to 400°F (or heat a second dry cast-iron skillet over medium-high) so you can crisp-warm the corn tortillas while the turkey cooks.",
      "In a small bowl, mix the homemade mild taco seasoning: ground cumin, sweet paprika, dried oregano, garlic powder, onion powder, kosher salt, and black pepper.",
      "Heat 1 1/2 tbsp olive oil in a large 12-inch skillet over medium-high heat; add the ground turkey and cook for 5 to 6 minutes, breaking it into fine crumbles with a wooden spoon, until cooked through and lightly browned.",
      "Sprinkle the taco spice blend and add the 1.5 tbsp tomato paste directly over the turkey; stir constantly for 45 seconds so the spices bloom and the tomato paste caramelizes slightly.",
      "Pour in the 1/2 cup low-FODMAP chicken broth, scraping up any browned bits from the pan, and simmer 2 minutes until the liquid reduces into a rich, juicy coating that clings to the meat.",
      "Arrange the corn tortillas on a baking sheet, lightly brush or mist with olive oil, and warm at 400°F for 4 to 5 minutes until pliable with lightly crisp edges (or fold around cheese to bake crisp); serve build-your-own style with the seasoned turkey, aged sharp cheddar, shredded romaine, and lime wedges."
    ],
    "swaps": [
      "Strictly zero cayenne, zero chili flakes, zero onions, and max 1.5 tbsp tomato paste across all 4 servings for rich umami without tomato sauce acidity.",
      "Skip sour cream and Mexican cheese blends with unaged cheeses — use 100% aged sharp cheddar."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Lean ground turkey, 93/7 (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Romaine lettuce (1 head — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Limes (2)"
      },
      {
        "aisle": "Produce",
        "name": "Scallions, green tops only (1/2 bunch, optional)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Aged sharp cheddar cheese (6 oz)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Corn tortillas, 6-inch (12-count pack)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Tomato paste (1.5 tbsp — small tube)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Low-FODMAP chicken broth (4 oz / 1/2 cup)"
      }
    ],
    "emerson": "Taco night automatic win! Emerson builds his own crispy corn tacos from separate bowls of mild seasoned turkey, shredded aged cheddar, and crisp romaine.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "v_chicken_rice_soup": {
    "id": "v_chicken_rice_soup",
    "source": "Swap Vault",
    "imgKey": "v_chicken_rice_soup",
    "servings": 4,
    "prepTime": "15 mins",
    "cookTime": "4.5 hrs Low",
    "pace": "Slow Cooker · Soup",
    "category": "slow",
    "time": "15m prep · 4.5h Low",
    "title": "Slow-Cooker Lemony Chicken, Carrot & Jasmine Rice Soup",
    "blurb": "Golden, deeply savory Parmesan-rind chicken broth loaded with tender shredded chicken, sweet carrots, and plush jasmine rice, brightened at the end with salted butter and fresh lemon.",
    "sourceName": "RecipeTin Eats (Low-FODMAP Adapted)",
    "sourceUrl": "https://www.recipetineats.com/chicken-and-rice-soup/",
    "repurposeBadge": "Swap Vault · Cozy Mild Soup",
    "repurposeNote": "Stirring uncooked jasmine rice in for just the final 35–45 minutes keeps every grain plump and silky instead of mushy, while a Parmesan rind infuses deep umami without onions or celery.",
    "nutrition": {
      "calories": 485,
      "protein": "44g",
      "carbs": "39g",
      "fat": "16g",
      "saturatedFat": "7g",
      "fiber": "3g",
      "sodium": "850mg"
    },
    "ingredients": [
      "1.5 lb boneless, skinless chicken breasts or thighs",
      "7 cups low-FODMAP chicken broth",
      "4 medium carrots (about 12 oz), peeled and diced into 1/2-inch coins",
      "1 piece Parmesan cheese rind (2 to 3 inches, optional) + 1/2 cup finely grated Parmesan for serving",
      "3/4 tsp dried thyme",
      "1 dried bay leaf",
      "1 tsp garlic powder",
      "3/4 tsp onion powder",
      "1 1/4 tsp kosher salt + 1/4 tsp freshly ground black pepper",
      "3/4 cup uncooked jasmine rice, rinsed",
      "2 tbsp salted butter",
      "2 1/2 tbsp fresh lemon juice (from 1 juicy lemon, plus extra wedges)",
      "1/2 cup thinly sliced scallion green tops only (plus chopped fresh parsley, optional)"
    ],
    "steps": [
      "Combine the chicken, 7 cups low-FODMAP chicken broth, diced carrots, Parmesan rind (if using), dried thyme, bay leaf, garlic powder, onion powder, kosher salt, and black pepper in a 5- to 6-quart slow cooker.",
      "Cover and cook on LOW for 3 1/2 to 4 hours (or HIGH for 2 hours) until the chicken is very tender and the carrots are sweet.",
      "Turn the slow cooker to HIGH, remove the chicken to a cutting board, stir the rinsed jasmine rice directly into the hot broth, and re-cover immediately so the heat stays trapped.",
      "Shred the warm chicken into bite-sized pieces with two forks, return it to the slow cooker, and cook covered on HIGH for 35 to 45 minutes until the jasmine rice is tender and plush.",
      "Lift out and discard the bay leaf and softened Parmesan rind, then turn off the heat and stir in the 2 tbsp salted butter and 2 1/2 tbsp fresh lemon juice until melted and velvety.",
      "Taste for salt, ladle into warm bowls, and top with finely grated Parmesan and sliced scallion greens (keeping garnishes on the side for build-your-own bowls)."
    ],
    "swaps": [
      "Zero onions, zero celery, zero fresh garlic cloves, and zero heavy cream — a Parmesan rind + salted butter finish gives the broth rich golden body.",
      "Fresh lemon juice goes in at the very end off-heat so the soup tastes bright and cozy, never sour."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Boneless, skinless chicken breasts (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Carrots (12 oz / 4 medium — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Lemon (1)"
      },
      {
        "aisle": "Produce",
        "name": "Scallions, green tops only (1 bunch)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Parmesan cheese (2 oz wedge + rind)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Salted butter (2 tbsp)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Low-FODMAP chicken broth (56 oz / 7 cups)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Jasmine white rice (3/4 cup dry)"
      }
    ],
    "emerson": "Emerson loves cozy non-spicy soups! Mild golden chicken-and-rice broth with tender shredded chicken and carrots — serve scallion greens on the side and add extra grated Parmesan on top.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "v_smash_burgers": {
    "id": "v_smash_burgers",
    "source": "Swap Vault",
    "imgKey": "v_smash_burgers",
    "servings": 4,
    "prepTime": "15 mins",
    "cookTime": "28 mins",
    "pace": "≤45m",
    "category": "quick",
    "time": "15m prep · 28m total",
    "title": "Cast-Iron Cheddar Smash Burgers & Crispy Oven Fries",
    "blurb": "Crispy lacy-edged cast-iron beef smash burgers topped with melted aged sharp cheddar on toasted buns, served with golden oven-baked russet fries and a crisp green salad.",
    "sourceName": "Serious Eats — J. Kenji López-Alt (Low-FODMAP Adapted)",
    "sourceUrl": "https://www.seriouseats.com/ultra-smashed-cheeseburger-recipe-food-lab",
    "repurposeBadge": "Swap Vault · Diner Burger Night",
    "repurposeNote": "Roast the russet fries at 450°F first; the smash burgers take just 2 1/2 minutes per batch in a dry blazing-hot cast-iron skillet right before dinner hits the table.",
    "nutrition": {
      "calories": 740,
      "protein": "44g",
      "carbs": "54g",
      "fat": "38g",
      "saturatedFat": "15g",
      "fiber": "5g",
      "sodium": "860mg"
    },
    "ingredients": [
      "1.5 lb 85/15 ground beef, kept cold and loosely divided into 8 equal (3-oz) balls",
      "1.5 lb russet potatoes (about 3 medium-large), scrubbed and cut into 3/8-inch matchstick fries",
      "2 tbsp extra-virgin olive oil (for fries and salad)",
      "4 oz thinly sliced or freshly shredded aged sharp cheddar cheese",
      "4 gluten-free or regular potato burger buns (or crisp iceberg/romaine lettuce wraps)",
      "2 tbsp salted butter, softened (for toasting buns)",
      "1 3/4 tsp kosher salt, divided",
      "1/2 tsp freshly ground black pepper",
      "1/2 tsp garlic powder + 1/4 tsp onion powder (mixed with salt for burgers & fries)",
      "4 cups crisp romaine or green leaf lettuce, torn (for burger toppings & simple side salad)",
      "1 tsp Dijon or yellow mustard + 1 tbsp lemon juice (whisked with 1 tbsp olive oil for quick salad dressing, plus garlic-free dill pickle chips for burgers)"
    ],
    "steps": [
      "Preheat the oven to 450°F; soak or rinse the cut russet fries in cold water to remove surface starch, pat thoroughly dry with a clean dish towel, toss on a large sheet pan with 1 tbsp olive oil, 3/4 tsp kosher salt, and a pinch of garlic powder, and spread in an uncrowded single layer.",
      "Bake the fries at 450°F for 26 to 30 minutes, flipping halfway through with a spatula, until deeply golden and crisp at the edges.",
      "While the fries finish baking, heat a large 12-inch cast-iron skillet over medium-high heat, butter the cut sides of the burger buns with the softened salted butter, toast cut-side down for 60 seconds until golden, and set buns aside on plates.",
      "Crank the dry cast-iron skillet to high heat until lightly smoking (open a window or run the hood fan), and mix the remaining 1 tsp kosher salt, black pepper, remaining garlic powder, and onion powder in a small pinch bowl.",
      "Working with 2 to 4 loose beef balls at a time, place in the hot dry skillet, cover each with a small square of parchment paper, smash ultra-flat with a stiff metal spatula (pressing another tool on top for leverage), peel off parchment, season generously with the salt mix, and sear undisturbed for 90 seconds until lacy brown crusts form.",
      "Scrape thoroughly underneath each patty with a sharp metal spatula to keep all the crispy crust intact, flip, top immediately with aged sharp cheddar for 30 to 45 seconds until melted, stack double-patty style onto the toasted buns (or lettuce wraps) with crisp lettuce, garlic-free pickles, and mustard, and serve hot with the crispy oven fries and lemon-dressed green salad."
    ],
    "swaps": [
      "Zero tomato & zero American cheese: uses real aged sharp cheddar (lactose-free hard cheese) and skips raw onion, ketchup, and tomato slices completely — mustard, garlic-free dill pickles, and crisp lettuce keep them classic and Low-FODMAP.",
      "Gluten-free buns or crisp lettuce wraps work effortlessly side-by-side with regular buns."
    ],
    "groceries": [
      {
        "aisle": "Meat & Seafood",
        "name": "Lean ground beef, 85/15 (1.5 lb)"
      },
      {
        "aisle": "Produce",
        "name": "Russet potatoes (1.5 lb, for oven fries)"
      },
      {
        "aisle": "Produce",
        "name": "Romaine lettuce (1 head — check staples)"
      },
      {
        "aisle": "Produce",
        "name": "Lemon (1)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Aged sharp cheddar cheese (4 oz)"
      },
      {
        "aisle": "Dairy & Eggs (Hard Cheese & Butter)",
        "name": "Salted butter (2 tbsp)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Burger buns, GF or regular (4-pack)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Garlic-free dill pickle chips (1 jar)"
      },
      {
        "aisle": "Pantry, Pasta & Grains",
        "name": "Dijon or yellow mustard (1 tbsp)"
      }
    ],
    "emerson": "Ultimate burger-and-fries hit! Double cheddar smash burger on a toasted buttered bun alongside crispy homemade oven fries — zero onions, zero tomato, zero backup needed.",
    "emersonShort": "Emerson Favorite",
    "emersonBackup": false
  },
  "v_eatout": {
    "id": "v_eatout",
    "isNoCook": true,
    "source": "Night Off",
    "imgKey": "v_eatout",
    "servings": 4,
    "prepTime": "0 mins",
    "cookTime": "0 mins",
    "pace": "No Cooking · 0m Prep",
    "category": "quick",
    "time": "0 prep · 0 groceries",
    "title": "No Cooked Meal Tonight",
    "blurb": "Eating out, leftovers, or fend-for-yourself night — zero prep, zero groceries, and any linked meals automatically adjust.",
    "sourceName": "Night Off",
    "sourceUrl": "",
    "repurposeBadge": "0 Groceries · Linked Meals Auto-Adjust",
    "repurposeNote": "Setting any night to No Cooked Meal Tonight removes its groceries, scales down any earlier double-batch roast that was feeding tonight, or adds standalone ingredients if a later dinner relied on tonight.",
    "ingredients": [
      "Zero groceries needed tonight!"
    ],
    "steps": [
      "No cooking tonight — enjoy a night off! Tap ⇄ Swap anytime to put a dinner back on this night."
    ],
    "swaps": [],
    "groceries": [],
    "emerson": "Night off — eating out, leftovers, or easy favorites!",
    "emersonShort": "No Cooking",
    "emersonBackup": false
  }
};

const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const EPOCH_SUNDAY_KEY = '2026-12-13';
const LEGACY_WEEK_MAP = {
  w1: '2026-12-13',
  w2: '2026-12-20',
  w3: '2026-12-27'
};
const DEPRECATED_MEAL_IDS = new Set(['custom_thick_crust_pizza']);

const WEEK_ROTATION_TEMPLATES = [
  {
    heroTitle: 'Crispy Parmesan roast chicken, carnitas tacos & cacio e pepe.',
    heroDesc: 'Built around your NYT Cooking favorites with ≤45m active prep, separate components for Emerson, and 1-tap swapping on every night.',
    defaultSlots: ['w1_sun', 'w1_mon', 'w1_tue', 'w1_wed', 'w1_thu', 'w1_fri', 'w1_sat']
  },
  {
    heroTitle: 'Herb-butter pork tenderloin, cozy mild chili & sizzling fajitas.',
    heroDesc: 'Sheet-pan pork tenderloin, 20-minute sesame-ginger beef bowls, Emerson-approved mild chili, lemon-butter chicken cutlets, and onion-free steak fajitas.',
    defaultSlots: ['w2_sun', 'w2_mon', 'w2_tue', 'w2_wed', 'w2_thu', 'w2_fri', 'w2_sat']
  },
  {
    heroTitle: 'Crispy lemon-herb chicken thighs, shrimp scampi & smash burgers.',
    heroDesc: 'Golden sheet-pan chicken thighs & potatoes, crispy Mongolian flank steak, 20-minute turkey cheddar tacos, slow-cooker maple-Dijon pulled chicken, lemon-butter shrimp scampi, and cast-iron cheddar smash burgers.',
    defaultSlots: ['v_lemon_thighs', 'v_mongolian_beef', 'v_turkey_tacos', 'v_pulled_chicken', 'v_shrimp_scampi', 'v_smash_burgers', 'v_tenders']
  },
  {
    heroTitle: 'Velvety chicken chowder, rosemary-butter pork chops & steak bites.',
    heroDesc: 'Slow-cooker chicken & cheddar potato chowder, 20-minute teriyaki turkey rice bowls, crispy egg-roll-in-a-bowl pork skillet, lemony chicken & jasmine rice soup, cast-iron rosemary pork chops, crispy tortilla bar pizzas, and herb-butter sirloin steak bites.',
    defaultSlots: ['v_chowder', 'v_teriyaki', 'v_eggroll', 'v_chicken_rice_soup', 'v_pork_chops', 'v_pizzas', 'v_steakbites']
  }
];

function dateToIsoKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function isoKeyToDate(key) {
  const parts = String(key || '').split('-').map(Number);
  if (parts.length !== 3 || !parts[0]) return new Date();
  return new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0, 0);
}

function getSundayOfLocalDate(d = new Date()) {
  const noon = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12, 0, 0, 0);
  noon.setDate(noon.getDate() - noon.getDay());
  return noon;
}

function addDaysToIsoKey(isoKey, offsetDays) {
  const d = isoKeyToDate(isoKey);
  d.setDate(d.getDate() + offsetDays);
  return dateToIsoKey(d);
}

function formatMonthDayFromKey(isoKey) {
  const d = isoKeyToDate(isoKey);
  return `${SHORT_MONTHS[d.getMonth()]} ${d.getDate()}`;
}

function formatWeekRangeFromKey(sunKey) {
  const satKey = addDaysToIsoKey(sunKey, 6);
  const sDate = isoKeyToDate(sunKey);
  const eDate = isoKeyToDate(satKey);
  const sStr = `Sun, ${SHORT_MONTHS[sDate.getMonth()]} ${sDate.getDate()}`;
  const eStr = `Sat, ${SHORT_MONTHS[eDate.getMonth()]} ${eDate.getDate()}`;
  return sDate.getFullYear() !== eDate.getFullYear()
    ? `${sStr}, ${sDate.getFullYear()} – ${eStr}, ${eDate.getFullYear()}`
    : `${sStr} – ${eStr}, ${sDate.getFullYear()}`;
}

function formatDayWithDate(sunKey, dayIdx, short = false) {
  const dayKey = addDaysToIsoKey(sunKey, dayIdx);
  const md = formatMonthDayFromKey(dayKey);
  return `${short ? SHORT_DAYS[dayIdx] : DAYS_OF_WEEK[dayIdx]}, ${md}`;
}

function getCalendarWeekWindow() {
  const currKey = dateToIsoKey(getSundayOfLocalDate(new Date()));
  const prevKey = addDaysToIsoKey(currKey, -7);
  const nextKey = addDaysToIsoKey(currKey, 7);
  const thirdKey = addDaysToIsoKey(currKey, 14);
  return {
    prevKey,
    currKey,
    nextKey,
    thirdKey,
    activeKeys: [currKey, nextKey, thirdKey],
    allWindowKeys: [prevKey, currKey, nextKey, thirdKey]
  };
}

function normalizeWeekKey(rawKey) {
  if (!rawKey) return getCalendarWeekWindow().currKey;
  const s = String(rawKey).trim();
  if (LEGACY_WEEK_MAP[s]) return LEGACY_WEEK_MAP[s];
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    return dateToIsoKey(getSundayOfLocalDate(isoKeyToDate(s)));
  }
  return getCalendarWeekWindow().currKey;
}

function migrateWeekKeyedObject(obj) {
  if (!obj || typeof obj !== 'object') return {};
  const out = {};
  // First copy ISO Sunday keys
  Object.entries(obj).forEach(([k, val]) => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(k)) {
      const sunK = normalizeWeekKey(k);
      out[sunK] = val;
    }
  });
  // Then migrate legacy w1/w2/w3 keys without clobbering existing ISO keys
  Object.entries(obj).forEach(([k, val]) => {
    if (LEGACY_WEEK_MAP[k] && !out[LEGACY_WEEK_MAP[k]]) {
      out[LEGACY_WEEK_MAP[k]] = val;
    }
  });
  return out;
}

function buildWeekDefinition(sunKey) {
  const win = getCalendarWeekWindow();
  const diffWeeks = Math.round((isoKeyToDate(sunKey) - isoKeyToDate(EPOCH_SUNDAY_KEY)) / (7 * 86400000));
  const rotIdx = ((diffWeeks % WEEK_ROTATION_TEMPLATES.length) + WEEK_ROTATION_TEMPLATES.length) % WEEK_ROTATION_TEMPLATES.length;
  const tpl = WEEK_ROTATION_TEMPLATES[rotIdx];
  const customOverride = (state && state.aiOverrides && state.aiOverrides.customWeeks && state.aiOverrides.customWeeks[sunKey]) || {};

  const shortDate = formatMonthDayFromKey(sunKey);
  const sunLabel = `Sun, ${shortDate}`;
  const rangeLabel = formatWeekRangeFromKey(sunKey);

  let role = 'upcoming';
  let tabTag = '';
  let contextPrefix = 'Upcoming Week';
  if (sunKey === win.prevKey) {
    role = 'prev';
    tabTag = 'Prev';
    contextPrefix = 'Previous Week';
  } else if (sunKey === win.currKey) {
    role = 'current';
    tabTag = 'This Wk';
    contextPrefix = 'This Week';
  } else if (sunKey === win.nextKey) {
    role = 'next';
    tabTag = 'Next Wk';
    contextPrefix = 'Next Week';
  }

  return {
    id: sunKey,
    role,
    tabTag,
    shortDate,
    label: sunLabel,
    rangeLabel,
    fullContextLabel: `${contextPrefix} · ${rangeLabel}`,
    heroTitle: customOverride.heroTitle || tpl.heroTitle,
    heroDesc: customOverride.heroDesc || tpl.heroDesc,
    defaultSlots: Array.isArray(customOverride.defaultSlots) && customOverride.defaultSlots.length === 7
      ? [...customOverride.defaultSlots]
      : [...tpl.defaultSlots]
  };
}

const PANTRY_STAPLES = [
  'Broccoli, spinach, carrots, lettuce, green beans (house staples)',
  'Olive oil & neutral oil', 'Toasted sesame oil', 'Soy sauce / Tamari',
  'Rice vinegar', 'Pure maple syrup or brown sugar', 'Garlic powder',
  'Onion powder', 'Dried rosemary, thyme & oregano', 'Ground cumin & sweet paprika',
  'Ground ginger', 'Kosher salt & black pepper'
];

const STORAGE_KEY = 'family_table_v3_state';
const SYNC_URL_KEY = 'family_table_sync_url';
const DEFAULT_SYNC_URL = 'https://script.google.com/macros/s/AKfycbwYxr7ozyLDw6RsYx4-A3NOjw2VO_VITWpqiuNBY8n7sQJpUTxiciOk7B0r7tl5Pa7HDQ/exec';

const INITIAL_WIN = getCalendarWeekWindow();
let state = {
  week: INITIAL_WIN.currKey,
  view: 'menu',
  filter: 'all',
  groceryDisplayMode: 'combined', // 'combined' | 'by_recipe'
  vaultFilter: 'all',
  vaultSearch: '',
  slots: {},
  checked: new Set(),
  customItems: {},
  userMeals: {},
  reviews: {},
  feedback: [],
  appliedNotes: {},
  feedbackAuthor: 'Husband',
  aiOverrides: { customMeals: {}, customWeeks: {}, chefBanner: '' },
  syncUrl: DEFAULT_SYNC_URL,
  syncOnline: false,
  swapTargetIndex: 0,
  swapFilter: 'recommended',
  createMode: 'ai'
};

// Track locally modified fields between cloud pulls so pushes never clobber other weeks or Chef AI edits
const dirtyTracker = {
  hasUserSelectedWeek: false,
  slotWeeks: new Set(),
  groceriesDirty: false,
  userMealsDirty: false
};

/* ---------- Catalog Accessors (Base + User On-the-Fly + AI-Pushed Recipes/Weeks) ---------- */

function sanitizeCustomMealsMap(mealsObj) {
  const out = {};
  Object.entries(mealsObj || {}).forEach(([k, v]) => {
    if (!DEPRECATED_MEAL_IDS.has(k) && v && typeof v === 'object') {
      out[k] = v;
    }
  });
  return out;
}

function getAllRecipesMap() {
  return {
    ...BASE_RECIPES,
    ...sanitizeCustomMealsMap(state.userMeals),
    ...sanitizeCustomMealsMap(state.aiOverrides && state.aiOverrides.customMeals)
  };
}

function getAllWeeksMap() {
  const win = getCalendarWeekWindow();
  const map = {};
  win.allWindowKeys.forEach((sunKey) => {
    map[sunKey] = buildWeekDefinition(sunKey);
  });
  return map;
}

function ensureValidActiveWeek() {
  const win = getCalendarWeekWindow();
  const norm = normalizeWeekKey(state.week);
  state.week = win.allWindowKeys.includes(norm) ? norm : win.currKey;
  return state.week;
}

function getRecipe(id) {
  if (id === 'custom_thick_crust_pizza') id = 'custom_chicago_deep_dish_pizza';
  const map = getAllRecipesMap();
  return map[id] || map.w2_sun;
}

function getActiveSlots(weekId = state.week) {
  const sunKey = normalizeWeekKey(weekId);
  const wkDef = buildWeekDefinition(sunKey);
  if (!state.slots[sunKey] || state.slots[sunKey].length !== 7) {
    state.slots[sunKey] = [...wkDef.defaultSlots];
  }
  return state.slots[sunKey];
}

function getReview(mealId) {
  return state.reviews[mealId] || { stars: 0, verdict: '', emerson: '', notes: '' };
}

function hasReviewContent(r) {
  return r && (r.stars > 0 || r.verdict || r.emerson || (r.notes && r.notes.trim().length > 0));
}

/* ---------- Persistence, URL Sync & Two-Way Cloud Sync ---------- */

function loadState() {
  try {
    const savedUrl = localStorage.getItem(SYNC_URL_KEY);
    state.syncUrl = savedUrl || DEFAULT_SYNC_URL;
  } catch (e) {
    state.syncUrl = DEFAULT_SYNC_URL;
  }

  // Check URL hash (#sync=...) for instant link sharing between phones
  if (window.location.hash && window.location.hash.startsWith('#sync=')) {
    try {
      const parsed = JSON.parse(decodeURIComponent(atob(window.location.hash.slice('#sync='.length))));
      applyExternalState(parsed, { adoptWeek: true });
      dirtyTracker.hasUserSelectedWeek = true;
      if (parsed.u) {
        state.syncUrl = parsed.u;
        try { localStorage.setItem(SYNC_URL_KEY, parsed.u); } catch (e) {}
      }
      saveToStorage();
      showToast('Loaded shared menu, swaps & groceries!');
    } catch (e) {}
  } else {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const localParsed = JSON.parse(raw);
        applyExternalState(localParsed, { adoptWeek: true });
        if (localParsed && localParsed.week) dirtyTracker.hasUserSelectedWeek = true;
      }
    } catch (e) {}
  }

  ensureValidActiveWeek();
  updateSyncBadge();
  if (state.syncUrl) {
    pullFromCloud(true);
  }
}

function applyExternalState(parsed, opts = {}) {
  if (!parsed) return;
  const win = getCalendarWeekWindow();
  if ((parsed.w || parsed.week) && (opts.adoptWeek || !dirtyTracker.hasUserSelectedWeek)) {
    const candidate = normalizeWeekKey(parsed.w || parsed.week);
    state.week = win.allWindowKeys.includes(candidate) ? candidate : win.currKey;
  }
  if (parsed.gmode || parsed.groceryDisplayMode) {
    const gm = parsed.gmode || parsed.groceryDisplayMode;
    if (gm === 'combined' || gm === 'by_recipe') state.groceryDisplayMode = gm;
  }
  if (parsed.s || parsed.slots) {
    const incomingSlots = migrateWeekKeyedObject(parsed.s || parsed.slots);
    const mergedSlots = migrateWeekKeyedObject(state.slots);
    Object.entries(incomingSlots).forEach(([wk, arr]) => {
      // Do not overwrite a week whose slots were locally edited and haven't pushed yet
      if (!dirtyTracker.slotWeeks.has(wk) && Array.isArray(arr) && arr.length === 7) {
        mergedSlots[wk] = arr.map((mid) => mid === 'custom_thick_crust_pizza' ? 'custom_chicago_deep_dish_pizza' : mid);
      }
    });
    state.slots = mergedSlots;
  }
  if (!dirtyTracker.groceriesDirty) {
    if (Array.isArray(parsed.c || parsed.checked)) state.checked = new Set(parsed.c || parsed.checked);
    if (parsed.x || parsed.customItems) {
      state.customItems = {
        ...migrateWeekKeyedObject(state.customItems),
        ...migrateWeekKeyedObject(parsed.x || parsed.customItems)
      };
    }
  }
  if (parsed.m || parsed.userMeals) {
    state.userMeals = {
      ...sanitizeCustomMealsMap(state.userMeals),
      ...sanitizeCustomMealsMap(parsed.m || parsed.userMeals)
    };
  }
  if (parsed.r || parsed.reviews) state.reviews = { ...state.reviews, ...(parsed.r || parsed.reviews) };
  if (Array.isArray(parsed.f || parsed.feedback)) state.feedback = parsed.f || parsed.feedback;
  if (parsed.appliedNotes && typeof parsed.appliedNotes === 'object') {
    state.appliedNotes = { ...(state.appliedNotes || {}), ...parsed.appliedNotes };
  }
  if (parsed.customWeeks && typeof parsed.customWeeks === 'object') {
    state.aiOverrides = {
      ...(state.aiOverrides || {}),
      customWeeks: {
        ...migrateWeekKeyedObject((state.aiOverrides && state.aiOverrides.customWeeks) || {}),
        ...migrateWeekKeyedObject(parsed.customWeeks)
      }
    };
  }
  if (parsed.chefBanner) {
    state.aiOverrides = { ...(state.aiOverrides || {}), chefBanner: parsed.chefBanner };
  }
}

function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      week: state.week,
      groceryDisplayMode: state.groceryDisplayMode,
      slots: state.slots,
      checked: Array.from(state.checked),
      customItems: state.customItems,
      userMeals: state.userMeals,
      reviews: state.reviews,
      feedback: state.feedback,
      appliedNotes: state.appliedNotes || {}
    }));
  } catch (e) {}
}

function hasPendingAIRequests() {
  return (state.feedback || []).some((f) => {
    const st = String((f && f.status) || '');
    return st && !st.startsWith('✓') && /queued|synced to ai|generating/i.test(st);
  });
}

let pushTimer = null;
let reviewsPushTimer = null;
let isPushing = false;

function scheduleCloudPush(opts = {}) {
  if (opts.slotWeek) dirtyTracker.slotWeeks.add(normalizeWeekKey(opts.slotWeek));
  if (opts.groceries) dirtyTracker.groceriesDirty = true;
  if (opts.userMeals) dirtyTracker.userMealsDirty = true;
  saveToStorage();
  if (!state.syncUrl) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    pushTimer = null;
    pushStateToCloud();
  }, 350);
}

function scheduleReviewsPush() {
  saveToStorage();
  if (!state.syncUrl) return;
  clearTimeout(reviewsPushTimer);
  reviewsPushTimer = setTimeout(() => {
    reviewsPushTimer = null;
    pushReviewsOnlyToCloud();
  }, 400);
}

async function pushFeedbackOnlyToCloud(newFeedbackItem) {
  saveToStorage();
  if (!state.syncUrl || !newFeedbackItem) return;
  try {
    const res = await fetch(state.syncUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ newFeedback: newFeedbackItem })
    });
    const data = await res.json();
    if (data && data.ok) {
      state.syncOnline = true;
      updateSyncBadge();
    }
  } catch (e) {
    state.syncOnline = false;
    updateSyncBadge();
  }
}

async function pushReviewsOnlyToCloud() {
  if (!state.syncUrl) return;
  try {
    const res = await fetch(state.syncUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ reviews: state.reviews })
    });
    const data = await res.json();
    if (data && data.ok) {
      state.syncOnline = true;
      updateSyncBadge();
    }
  } catch (e) {
    state.syncOnline = false;
    updateSyncBadge();
  }
}

function buildUncachedSyncUrl() {
  const sep = state.syncUrl.includes('?') ? '&' : '?';
  return `${state.syncUrl}${sep}_t=${Date.now()}`;
}

async function pullFromCloud(silent = false) {
  if (!state.syncUrl || pushTimer || isPushing) return;
  const hadPendingBefore = hasPendingAIRequests();
  const prevMealCount = Object.keys(getAllRecipesMap()).length;
  const prevSlotsJson = JSON.stringify(state.slots);
  try {
    const [res, watcherRes] = await Promise.all([
      fetch(buildUncachedSyncUrl(), { method: 'GET', cache: 'no-store' }),
      window.location.protocol.startsWith('http')
        ? fetch(`cloud_watcher_state.json?t=${Date.now()}`, { cache: 'no-store' }).catch(() => null)
        : Promise.resolve(null)
    ]);
    const data = await res.json();
    const watcherData = (watcherRes && watcherRes.ok) ? await watcherRes.json().catch(() => null) : null;
    if (pushTimer || isPushing) return;
    if (data && data.ok) {
      const sheetOverrides = data.aiOverrides || {};
      const gitOverrides = (watcherData && watcherData.aiOverrides) || {};
      const stateFromSheet = data.state || {};
      state.aiOverrides = {
        customMeals: sanitizeCustomMealsMap({
          ...(sheetOverrides.customMeals || {}),
          ...(gitOverrides.customMeals || {}),
          ...(stateFromSheet.userMeals || {})
        }),
        customWeeks: {
          ...migrateWeekKeyedObject(sheetOverrides.customWeeks || {}),
          ...migrateWeekKeyedObject(gitOverrides.customWeeks || {}),
          ...migrateWeekKeyedObject(stateFromSheet.customWeeks || {})
        },
        chefBanner: stateFromSheet.chefBanner || gitOverrides.chefBanner || sheetOverrides.chefBanner || ''
      };
      if (data.state) applyExternalState(data.state, { adoptWeek: false });
      if (data.reviews && Object.keys(data.reviews).length > 0) {
        state.reviews = { ...data.reviews, ...state.reviews };
      }
      const appliedMap = {
        ...(state.appliedNotes || {}),
        ...(stateFromSheet.appliedNotes || {}),
        ...((watcherData && watcherData.appliedNotes) || {})
      };
      state.appliedNotes = appliedMap;
      if (Array.isArray(data.inbox) && data.inbox.length > 0) {
        state.feedback = data.inbox.map((item) => ({
          ...item,
          status: appliedMap[item.ts] || item.status
        }));
      }
      state.syncOnline = true;
      saveToStorage();
      updateSyncBadge();
      renderAll();
      const newMealCount = Object.keys(getAllRecipesMap()).length;
      const slotsChanged = JSON.stringify(state.slots) !== prevSlotsJson;
      if ((hadPendingBefore && !hasPendingAIRequests()) || (silent && (newMealCount > prevMealCount || slotsChanged))) {
        showToast(state.aiOverrides.chefBanner || '✦ Chef AI updated your menu & recipes!');
      } else if (!silent) {
        showToast('Synced live with Cloud & Chef AI!');
      }
    }
  } catch (e) {
    state.syncOnline = false;
    updateSyncBadge();
    if (!silent) showToast('Could not reach Sync URL — saved locally.');
  }
}

async function pushStateToCloud() {
  if (!state.syncUrl) return;
  isPushing = true;
  const dirtyWeeksSnapshot = new Set(dirtyTracker.slotWeeks);
  try {
    // Pull latest cloud state first so we only overwrite fields/weeks edited on this device!
    let cloudState = {};
    try {
      const preRes = await fetch(buildUncachedSyncUrl(), { method: 'GET', cache: 'no-store' });
      const preData = await preRes.json();
      if (preData && preData.ok && preData.state) cloudState = preData.state;
    } catch (e) {}

    const cloudSlotsMigrated = migrateWeekKeyedObject(cloudState.slots || {});
    const localSlotsMigrated = migrateWeekKeyedObject(state.slots || {});
    const mergedSlots = { ...cloudSlotsMigrated, ...localSlotsMigrated };
    Object.entries(cloudSlotsMigrated).forEach(([wk, arr]) => {
      if (!dirtyWeeksSnapshot.has(wk) && Array.isArray(arr) && arr.length === 7) {
        mergedSlots[wk] = [...arr];
      }
    });
    state.slots = mergedSlots;

    const mergedMeals = sanitizeCustomMealsMap({
      ...(cloudState.userMeals || {}),
      ...((state.aiOverrides && state.aiOverrides.customMeals) || {}),
      ...(state.userMeals || {})
    });
    state.userMeals = mergedMeals;

    const mergedWeeks = {
      ...migrateWeekKeyedObject(cloudState.customWeeks || {}),
      ...migrateWeekKeyedObject((state.aiOverrides && state.aiOverrides.customWeeks) || {})
    };
    const mergedApplied = {
      ...(cloudState.appliedNotes || {}),
      ...(state.appliedNotes || {})
    };
    state.appliedNotes = mergedApplied;
    const mergedBanner = cloudState.chefBanner || (state.aiOverrides && state.aiOverrides.chefBanner) || '';

    const body = {
      state: {
        week: normalizeWeekKey(cloudState.week || state.week),
        slots: mergedSlots,
        checked: Array.from(state.checked),
        customItems: migrateWeekKeyedObject(state.customItems),
        userMeals: mergedMeals,
        customWeeks: mergedWeeks,
        appliedNotes: mergedApplied,
        chefBanner: mergedBanner
      }
    };
    const res = await fetch(state.syncUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (data && data.ok) {
      dirtyWeeksSnapshot.forEach((wk) => dirtyTracker.slotWeeks.delete(wk));
      dirtyTracker.groceriesDirty = false;
      dirtyTracker.userMealsDirty = false;
      state.syncOnline = true;
      saveToStorage();
      updateSyncBadge();
    }
  } catch (e) {
    state.syncOnline = false;
    updateSyncBadge();
  } finally {
    isPushing = false;
  }
}

// Backwards-compatible alias for manual Connect button
function pushToCloud() {
  return pushStateToCloud();
}

function updateSyncBadge() {
  const btn = document.getElementById('sync-status-btn');
  const lbl = document.getElementById('sync-status-label');
  if (!btn || !lbl) return;
  if (state.syncUrl && state.syncOnline) {
    btn.classList.add('connected');
    lbl.textContent = 'Live Sync';
  } else if (state.syncUrl) {
    btn.classList.remove('connected');
    lbl.textContent = 'Syncing…';
  } else {
    btn.classList.remove('connected');
    lbl.textContent = 'Cloud Sync';
  }
}

/* ---------- Navigation & Calendar Sunday Week Tabs ---------- */

function renderWeekTabs() {
  ensureValidActiveWeek();
  const win = getCalendarWeekWindow();
  const weeks = getAllWeeksMap();

  const prevSlot = document.getElementById('prev-week-slot');
  if (prevSlot) {
    const prevWk = weeks[win.prevKey];
    const isPrevActive = state.week === win.prevKey;
    prevSlot.innerHTML = `
      <button type="button" id="prev-week-btn" class="week-prev-btn ${isPrevActive ? 'active' : ''}"
        onclick="setWeek('${win.prevKey}')"
        title="View previous week (${escapeHtml(prevWk.rangeLabel)})">
        <span aria-hidden="true">←</span>
        <span>Prev · ${escapeHtml(prevWk.label)}</span>
      </button>
    `;
  }

  const container = document.getElementById('week-tabs-container');
  container.innerHTML = win.activeKeys.map((wkId) => {
    const wk = weeks[wkId];
    const isActive = state.week === wkId;
    return `
      <button type="button" class="week-tab ${isActive ? 'active' : ''}" role="tab" aria-selected="${isActive}"
        onclick="setWeek('${wkId}')" title="${escapeHtml(wk.rangeLabel)}">
        <span>${escapeHtml(wk.label)}</span>
        ${wk.tabTag ? `<span class="week-tab-tag">${escapeHtml(wk.tabTag)}</span>` : ''}
      </button>
    `;
  }).join('');
}

function setWeek(weekId) {
  state.week = normalizeWeekKey(weekId);
  ensureValidActiveWeek();
  dirtyTracker.hasUserSelectedWeek = true;
  state.filter = 'all';
  document.querySelectorAll('.filter-chip[data-filter]').forEach((c) => c.classList.toggle('active', c.dataset.filter === 'all'));
  saveToStorage();
  renderAll();
}

function setView(viewName) {
  state.view = viewName;
  document.querySelectorAll('.view-section').forEach((sec) => sec.classList.toggle('active', sec.id === `view-${viewName}`));
  document.querySelectorAll('.nav-pill').forEach((btn) => {
    if (btn.dataset.view === viewName) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
  document.querySelectorAll('.mobile-nav-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.view === viewName));
  if (viewName === 'groceries') renderGroceries();
  if (viewName === 'reviews') renderReviewsView();
  if (viewName === 'ai') renderAIView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- Hero & 7-Day Menu Cards (with 1-Tap Swap!) ---------- */

function openHeroRecipe() {
  const sunMealId = getActiveSlots()[0];
  openRecipe(sunMealId, 0);
}

/* ---------- Cook-Once-Eat-Twice Dependency Rules ---------- */

const EXTRA_DEPENDENCIES = {
  w1_fri: [
    { mealId: 'w1_wed', label: 'Wed Carnitas Pork', fallbackAisle: 'Meat & Seafood', fallbackName: 'Diced pork chops or ground pork (1 lb — since Wed Carnitas is off)' },
    { mealId: 'w1_mon', label: 'Mon Double-Batch Rice', fallbackAisle: 'Pantry, Pasta & Grains', fallbackName: 'Jasmine white rice (1.5 cups dry — since Mon Rice Bowls are off)' }
  ],
  w1_tue: [
    { mealId: 'w1_sun', label: 'Sun Roast Chicken', fallbackAisle: 'Meat & Seafood', fallbackName: 'Cooked shredded/rotisserie chicken breast (1 lb / 3 cups — since Sun Roast Chicken is off)' }
  ],
  w2_tue: [
    { mealId: 'w2_sun', label: 'Sun Pork Tenderloin', fallbackAisle: 'Meat & Seafood', fallbackName: 'Pork tenderloin (1.25 lb — sear & slice since Sun Pork is off)' },
    { mealId: 'w2_mon', label: 'Mon Double-Batch Rice', fallbackAisle: 'Pantry, Pasta & Grains', fallbackName: 'Jasmine white rice (1 cup dry — since Mon Beef Bowls are off)' }
  ],
  w2_fri: [
    { mealId: 'w2_wed', label: 'Wed Mild Beef Chili', fallbackAisle: 'Meat & Seafood', fallbackName: 'Lean ground beef, 90/10 (1.25 lb — quick skillet chili since Wed Chili is off)' },
    { mealId: 'w2_wed', label: 'Wed Mild Beef Chili', fallbackAisle: 'Pantry, Pasta & Grains', fallbackName: 'Tomato paste (1.5 tbsp — small tube)' }
  ]
};

function getMealMissingDependencies(mealId, slots) {
  const m = getRecipe(mealId);
  const rules = EXTRA_DEPENDENCIES[mealId] || (m.dependsOn ? [{
    mealId: m.dependsOn.mealId,
    label: getRecipe(m.dependsOn.mealId).title.split('&')[0].trim(),
    fallbackAisle: m.dependsOn.fallbackAisle,
    fallbackName: m.dependsOn.fallbackName
  }] : []);
  return rules.filter((r) => !slots.includes(r.mealId));
}

function getMealActiveDependents(anchorMealId, slots) {
  const dependents = [];
  slots.forEach((slotMealId, dayIdx) => {
    const m = getRecipe(slotMealId);
    const rules = EXTRA_DEPENDENCIES[slotMealId] || (m.dependsOn ? [m.dependsOn] : []);
    if (rules.some((r) => r.mealId === anchorMealId)) {
      dependents.push({ dayIdx, mealId: slotMealId, title: m.title });
    }
  });
  return dependents;
}

function renderHeroAndBanner() {
  ensureValidActiveWeek();
  const win = getCalendarWeekWindow();
  const weeks = getAllWeeksMap();
  const wk = weeks[state.week];
  const slots = getActiveSlots();
  const sunMeal = getRecipe(slots[0]);

  document.getElementById('hero-img').src = IMAGE_SOURCES[sunMeal.imgKey] || IMAGE_SOURCES.w2_sun;
  document.getElementById('hero-kicker').textContent = wk.fullContextLabel;
  document.getElementById('hero-title').textContent = wk.heroTitle;
  document.getElementById('hero-desc').textContent = wk.heroDesc;
  const sunShortDate = formatMonthDayFromKey(state.week);
  document.getElementById('hero-primary-btn').textContent = sunMeal.id === 'v_eatout'
    ? `Sun, ${sunShortDate}: No Cooked Meal`
    : `Sun, ${sunShortDate}: ${sunMeal.title.split('&')[0].trim()}`;

  const headingEl = document.getElementById('lineup-section-heading');
  if (headingEl) {
    headingEl.textContent = wk.role === 'prev'
      ? `Previous Week (${wk.label})`
      : (wk.role === 'current' ? `This Week’s Lineup (${wk.label})` : `Menu for Week of ${wk.label}`);
  }

  const defSlots = wk.defaultSlots || slots;
  const swapCount = slots.filter((id, i) => id !== defSlots[i]).length;
  const noCookCount = slots.filter((id) => id === 'v_eatout').length;
  const cookedCount = 7 - noCookCount;

  const prefixMeta = wk.role === 'prev' ? `Previous Week (${wk.rangeLabel}) · ` : `${wk.rangeLabel} · `;
  document.getElementById('week-meta-label').textContent = prefixMeta + (noCookCount > 0
    ? `${cookedCount} cooked dinner${cookedCount === 1 ? '' : 's'} · ${noCookCount} night${noCookCount === 1 ? '' : 's'} off`
    : (swapCount > 0 ? `${swapCount} custom swap${swapCount > 1 ? 's' : ''} active` : '3 weeks ahead + 1 week back'));

  // Inspect active links & broken links across the 7 slots (deduplicate by dayIdx+mealId)
  const activeLinks = [];
  const seenWarnDays = new Set();
  const adjustedWarnings = [];

  slots.forEach((id, idx) => {
    if (id === 'v_eatout') return;
    const m = getRecipe(id);
    const rules = EXTRA_DEPENDENCIES[id] || (m.dependsOn ? [{
      mealId: m.dependsOn.mealId,
      label: getRecipe(m.dependsOn.mealId).title.split('&')[0].trim(),
      fallbackName: m.dependsOn.fallbackName
    }] : []);

    rules.forEach((r) => {
      const anchorIdx = slots.indexOf(r.mealId);
      if (anchorIdx !== -1) {
        const linkStr = `<strong>${SHORT_DAYS[anchorIdx]}</strong> feeds <strong>${SHORT_DAYS[idx]}</strong>`;
        if (!activeLinks.includes(linkStr)) activeLinks.push(linkStr);
      } else if (!seenWarnDays.has(`${idx}_${r.mealId}`)) {
        seenWarnDays.add(`${idx}_${r.mealId}`);
        adjustedWarnings.push({
          dayIdx: idx,
          dayShort: SHORT_DAYS[idx],
          mealTitle: m.title.split('&')[0].trim(),
          missingLabel: r.label,
          fallbackName: r.fallbackName
        });
      }
    });
  });

  // Also note reverse portion scaling (anchor active, dependent off!)
  const scaledDownNotes = [];
  if (slots.includes('w1_sun') && !slots.includes('w1_tue')) scaledDownNotes.push('Sun chicken scaled to 1 meal');
  if (slots.includes('w1_wed') && !slots.includes('w1_fri')) scaledDownNotes.push('Wed pork scaled to 2.5 lb');
  if (slots.includes('w2_sun') && !slots.includes('w2_tue')) scaledDownNotes.push('Sun pork scaled to 1 tenderloin');
  if (slots.includes('w2_wed') && !slots.includes('w2_fri')) scaledDownNotes.push('Wed chili scaled to 1.25 lb beef');

  const banner = document.getElementById('prep-inline-banner');
  const warningHtml = adjustedWarnings.map((w) => `
    <div style="margin-top:8px; padding:9px 12px; border-radius:10px; background:var(--terracotta-soft); border:1px solid rgba(184,74,39,0.28); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;">
      <span style="font-size:0.82rem; color:var(--ink);">
        <strong style="color:var(--terracotta);">⚠ ${w.dayShort} (${escapeHtml(w.mealTitle)})</strong> relied on <em>${escapeHtml(w.missingLabel)}</em> — standalone ingredients were added to Groceries.
      </span>
      <span style="display:inline-flex; gap:6px; flex-wrap:wrap;">
        <button type="button" class="btn-secondary" style="padding:4px 10px; font-size:0.74rem; background:var(--surface);" onclick="openSwapModal(${w.dayIdx})">⇄ Swap ${w.dayShort}</button>
        <button type="button" class="btn-secondary" style="padding:4px 10px; font-size:0.74rem; background:var(--surface);" onclick="setNoCookNight(${w.dayIdx})">✕ No Meal ${w.dayShort}</button>
      </span>
    </div>
  `).join('');

  const summaryBits = [...activeLinks, ...scaledDownNotes];
  const prevReturnBtnHtml = wk.role === 'prev'
    ? `<button type="button" class="btn-primary" style="padding:6px 13px; font-size:0.76rem;" onclick="setWeek('${win.currKey}')">This Week (${escapeHtml(weeks[win.currKey].label)}) →</button>`
    : '';
  banner.innerHTML = `
    <div style="flex:1; min-width:250px;">
      <div class="kicker">${wk.role === 'prev' ? `Previous Week History (${escapeHtml(wk.rangeLabel)})` : `Meal Links &amp; Portion Scaling (Week of ${escapeHtml(wk.label)})`}</div>
      <div style="font-size:0.85rem; color:var(--ink-secondary); margin-top:4px;">
        ${wk.role === 'prev'
          ? 'Review or rate last week’s dinners — or tap any dish to slot it onto an upcoming week.'
          : (summaryBits.length ? summaryBits.join(' &nbsp;·&nbsp; ') : 'All active dinners are standalone — Groceries combine automatically across your cooked nights.')}
      </div>
      ${warningHtml}
    </div>
    <div style="display:flex; gap:8px; flex-wrap:wrap;">
      ${swapCount > 0 ? `<button type="button" class="btn-secondary" style="padding:6px 13px; font-size:0.76rem;" onclick="resetWeekSwaps()">Reset ${escapeHtml(wk.shortDate)}</button>` : ''}
      ${prevReturnBtnHtml}
    </div>
  `;

  // Live Chef AI Status Strip right on the main Menu view
  const aiStrip = document.getElementById('menu-ai-live-strip');
  if (aiStrip) {
    const pending = hasPendingAIRequests();
    const bannerMsg = (state.aiOverrides && state.aiOverrides.chefBanner) || '';
    if (pending) {
      aiStrip.style.display = 'flex';
      aiStrip.innerHTML = `
        <div style="flex:1; min-width:240px;">
          <div class="kicker" style="color:var(--terracotta);">⏳ Cloud Chef AI · Working Live</div>
          <div style="font-size:0.86rem; color:var(--ink); margin-top:3px;">
            Generating your custom 4-serving Low-FODMAP recipe (~15s) — it will appear here automatically!
          </div>
        </div>
        <button type="button" class="btn-secondary" style="padding:6px 12px; font-size:0.76rem;" onclick="pullFromCloud(false)">↻ Check Now</button>
      `;
    } else if (bannerMsg) {
      aiStrip.style.display = 'flex';
      aiStrip.innerHTML = `
        <div style="flex:1; min-width:240px;">
          <div class="kicker">✦ Latest from Chef AI</div>
          <div style="font-size:0.86rem; color:var(--ink); margin-top:3px;">${escapeHtml(bannerMsg)}</div>
        </div>
        <button type="button" class="btn-secondary" style="padding:6px 12px; font-size:0.76rem;" onclick="setView('ai')">Chef AI Log →</button>
      `;
    } else {
      aiStrip.style.display = 'none';
    }
  }
}

function setFilter(filter) {
  state.filter = filter;
  document.querySelectorAll('.filter-chip[data-filter]').forEach((c) => c.classList.toggle('active', c.dataset.filter === filter));
  renderMeals();
}

function setNoCookNight(dayIdx) {
  const slots = getActiveSlots();
  const prevMealId = slots[dayIdx];
  if (prevMealId === 'v_eatout') {
    openSwapModal(dayIdx);
    return;
  }
  const dayDateLabel = formatDayWithDate(state.week, dayIdx, true);
  const dependents = getMealActiveDependents(prevMealId, slots).filter((d) => d.dayIdx !== dayIdx);
  selectSwapMeal(dayIdx, 'v_eatout');
  if (dependents.length > 0) {
    const depNames = dependents.map((d) => SHORT_DAYS[d.dayIdx]).join(', ');
    showToast(`${dayDateLabel} set to No Cooked Meal · ${depNames} groceries auto-adjusted!`);
  } else {
    showToast(`${dayDateLabel}: No Cooked Meal Tonight (groceries updated)`);
  }
}

function renderMeals() {
  ensureValidActiveWeek();
  const weeks = getAllWeeksMap();
  const wk = weeks[state.week];
  const defSlots = wk.defaultSlots || [];
  const slots = getActiveSlots();
  const todayKey = dateToIsoKey(new Date());
  const grid = document.getElementById('meal-grid');
  grid.innerHTML = '';

  slots.forEach((mealId, dayIdx) => {
    const m = getRecipe(mealId);
    const isNoCook = m.id === 'v_eatout' || m.isNoCook;
    if (state.filter !== 'all') {
      if (state.filter === 'emerson' && (m.emersonBackup || isNoCook)) return;
      if (state.filter !== 'emerson' && m.category !== state.filter) return;
    }

    const dayIso = addDaysToIsoKey(state.week, dayIdx);
    const dayMonthDay = formatMonthDayFromKey(dayIso).toUpperCase();
    const isToday = dayIso === todayKey;
    const dayBadgeLabel = `${DAYS_OF_WEEK[dayIdx].toUpperCase()} · ${dayMonthDay}${isToday ? ' · TODAY' : ''}`;

    const isSwapped = defSlots[dayIdx] && defSlots[dayIdx] !== mealId;
    const missingDeps = isNoCook ? [] : getMealMissingDependencies(mealId, slots);
    const rev = getReview(m.id);
    const hasRev = !isNoCook && hasReviewContent(rev);
    let badgeHtml = '';
    if (hasRev) {
      const starText = rev.stars ? `<span class="star-filled">★</span> ${rev.stars}/5` : '';
      const verdictText = rev.verdict ? `${starText ? ' · ' : ''}${escapeHtml(rev.verdict)}` : '';
      const noteDot = (!starText && !verdictText && rev.notes) ? '✎ Note' : '';
      badgeHtml = `<span class="card-rating-badge">${starText}${verdictText}${noteDot}</span>`;
    }

    const card = document.createElement('article');
    card.className = `meal-card ${isNoCook ? 'is-nocook' : ''}`;
    card.onclick = () => isNoCook ? openSwapModal(dayIdx) : openRecipe(m.id, dayIdx);

    card.innerHTML = `
      <div class="meal-card-media">
        <img src="${IMAGE_SOURCES[m.imgKey] || IMAGE_SOURCES.w2_sun}" alt="${escapeHtml(m.title)}" />
        <span class="day-badge ${isToday ? 'is-today' : ''}">${dayBadgeLabel}</span>
        ${badgeHtml}
        ${m.repurposeBadge ? `<span class="repurpose-badge">${escapeHtml(m.repurposeBadge)}</span>` : ''}
        <div class="card-action-group">
          ${!isNoCook ? `
            <button type="button" class="card-nomeal-btn" onclick="event.stopPropagation(); setNoCookNight(${dayIdx});" title="No cooked meal tonight">
              ✕ No Meal
            </button>
          ` : ''}
          <button type="button" class="card-swap-btn" onclick="event.stopPropagation(); openSwapModal(${dayIdx});" aria-label="Swap ${DAYS_OF_WEEK[dayIdx]} dinner">
            ${isNoCook ? '+ Pick Dinner' : '⇄ Swap'}
          </button>
        </div>
      </div>
      <div class="meal-card-body">
        <div class="meal-meta">
          <span>${escapeHtml(m.pace)} ${isSwapped && !isNoCook ? '<span class="swapped-indicator">Swapped</span>' : ''}</span>
          <span class="meal-time">${escapeHtml(m.time)}</span>
        </div>
        <h3 class="meal-title">${escapeHtml(m.title)}</h3>
        <p class="meal-blurb">${escapeHtml(m.blurb)}</p>
        ${missingDeps.length ? `
          <div class="dep-warning-pill">
            ⚠ ${escapeHtml(missingDeps[0].label)} is off — standalone ingredients added to Groceries
          </div>
        ` : ''}
        <div class="meal-footer">
          <span class="emerson-tag ${m.emersonBackup ? 'backup' : ''}">${isNoCook ? '0 groceries tonight' : `${m.nutrition ? m.nutrition.calories + ' cal · ' : ''}Emerson: ${escapeHtml(m.emersonShort)}`}</span>
          <span class="open-link">${isNoCook ? 'Put a Meal Back →' : (hasRev ? 'Rated · Edit →' : 'Rate & Recipe →')}</span>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* ---------- 1-Tap Swap Dinner Vault Modal ---------- */

function openSwapModal(dayIdx, filter = 'recommended') {
  state.swapTargetIndex = dayIdx;
  state.swapFilter = filter;
  const dayName = formatDayWithDate(state.week, dayIdx, false);
  const slots = getActiveSlots();
  const currentMeal = getRecipe(slots[dayIdx]);
  const isCurrentlyNoCook = currentMeal.id === 'v_eatout' || currentMeal.isNoCook;
  const defMealId = (getAllWeeksMap()[state.week].defaultSlots || [])[dayIdx];
  const targetPace = DEFAULT_DAY_PACE[dayIdx];

  const allMeals = Object.values(getAllRecipesMap()).filter((m) => m.id !== currentMeal.id && m.id !== 'v_eatout');
  const filtered = allMeals.filter((m) => {
    if (filter === 'recommended') return m.category === targetPace || m.source === 'Swap Vault' || m.source === 'Chef AI' || m.source === 'Custom';
    if (filter === 'vault') return m.source === 'Swap Vault' || m.source === 'Chef AI' || m.source === 'Custom';
    if (filter === 'emerson') return !m.emersonBackup;
    if (filter === 'quick' || filter === 'oven' || filter === 'slow') return m.category === filter;
    return true;
  });

  filtered.sort((a, b) => {
    const ra = getReview(a.id).stars || 0;
    const rb = getReview(b.id).stars || 0;
    if (rb !== ra) return rb - ra;
    const aAi = (a.source === 'Chef AI' || a.source === 'Custom') ? 2 : (a.source === 'Swap Vault' ? 1 : 0);
    const bAi = (b.source === 'Chef AI' || b.source === 'Custom') ? 2 : (b.source === 'Swap Vault' ? 1 : 0);
    return bAi - aAi;
  });

  const filters = [
    { id: 'recommended', label: `Best for ${SHORT_DAYS[dayIdx]}` },
    { id: 'vault', label: 'Vault & Chef AI' },
    { id: 'emerson', label: 'Emerson Hits' },
    { id: 'quick', label: 'Quick ≤25m' },
    { id: 'oven', label: 'Oven' },
    { id: 'slow', label: 'Slow Cooker' },
    { id: 'all', label: `All (${allMeals.length})` }
  ];

  const drawer = document.getElementById('swap-drawer-content');
  drawer.innerHTML = `
    <div class="drawer-body" style="padding-top:22px;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
        <div>
          <div class="kicker">${dayName} · Change Plan</div>
          <h2 class="drawer-title" style="font-size:1.45rem;">Update ${dayName}’s Dinner</h2>
          <div style="font-size:0.82rem; color:var(--ink-muted); margin-top:3px;">
            Currently: <strong>${escapeHtml(currentMeal.title)}</strong> · Tap any dish title to preview recipe.
          </div>
        </div>
        <button type="button" class="btn-secondary" style="padding:6px 12px;" onclick="closeSwapModal()">Close</button>
      </div>

      <!-- Big Top Actions: No Cooked Meal Tonight + Make New Recipe on the Fly -->
      <div class="swap-top-actions">
        ${!isCurrentlyNoCook ? `
          <button type="button" class="swap-QuickCard" onclick="setNoCookNight(${dayIdx})">
            <strong>✕ No Cooked Meal Tonight</strong>
            <span>Eating out, leftovers, or fend-for-yourself — zeroes tonight’s groceries &amp; adjusts linked meals.</span>
          </button>
        ` : (defMealId ? `
          <button type="button" class="swap-QuickCard" onclick="selectSwapMeal(${dayIdx}, '${defMealId}')">
            <strong>↺ Restore ${SHORT_DAYS[dayIdx]}’s Planned Meal</strong>
            <span>Put back ${escapeHtml(getRecipe(defMealId).title.split('&')[0].trim())}</span>
          </button>
        ` : '')}
        <button type="button" class="swap-QuickCard" onclick="closeSwapModal(); openCreateRecipeModal(${dayIdx});">
          <strong>✦ Make New Recipe on the Fly</strong>
          <span>Generate a custom Low-FODMAP dinner with Chef AI or quick-add your own in seconds.</span>
        </button>
      </div>

      ${(!isCurrentlyNoCook && defMealId && defMealId !== currentMeal.id) ? `
        <div>
          <button type="button" class="btn-secondary" style="font-size:0.8rem; padding:7px 14px;"
            onclick="selectSwapMeal(${dayIdx}, '${defMealId}')">
            ↺ Restore Original (${escapeHtml(getRecipe(defMealId).title.split('&')[0].trim())})
          </button>
        </div>
      ` : ''}

      <div class="filter-bar">
        ${filters.map((f) => `
          <button type="button" class="filter-chip ${filter === f.id ? 'active' : ''}"
            onclick="openSwapModal(${dayIdx}, '${f.id}')">${f.label}</button>
        `).join('')}
      </div>

      <div class="vault-list">
        ${filtered.map((m) => {
          const rev = getReview(m.id);
          const alreadyUsedIdx = slots.indexOf(m.id);
          return `
            <div class="vault-item">
              <img class="vault-thumb" style="cursor:pointer;" onclick="closeSwapModal(); openRecipe('${m.id}', null);"
                src="${IMAGE_SOURCES[m.imgKey] || IMAGE_SOURCES.w2_sun}" alt="${escapeHtml(m.title)}" />
              <div class="vault-info" style="cursor:pointer;" onclick="closeSwapModal(); openRecipe('${m.id}', null);">
                <div class="vault-meta">
                  <span style="color:var(--terracotta); font-weight:700;">${escapeHtml(m.source)}</span>
                  <span>· ${escapeHtml(m.pace)}</span>
                  <span>· ${escapeHtml(m.time)}</span>
                  ${m.nutrition ? `<span>· ${m.nutrition.calories} cal</span>` : ''}
                  ${rev.stars ? `<span style="color:var(--terracotta); font-weight:700;">· ★ ${rev.stars}/5</span>` : ''}
                </div>
                <h3 class="vault-title">${escapeHtml(m.title)}</h3>
                <div style="font-size:0.78rem; color:var(--ink-secondary);">
                  Emerson: ${escapeHtml(m.emersonShort)}
                  ${alreadyUsedIdx !== -1 ? ` · <em>Currently on ${SHORT_DAYS[alreadyUsedIdx]} (will swap days)</em>` : ''}
                </div>
              </div>
              <button type="button" class="vault-choose-btn" onclick="selectSwapMeal(${dayIdx}, '${m.id}')">
                ${alreadyUsedIdx !== -1 ? `Swap w/ ${SHORT_DAYS[alreadyUsedIdx]}` : `Put on ${SHORT_DAYS[dayIdx]}`}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  document.getElementById('swap-backdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function selectSwapMeal(dayIdx, newMealId) {
  const slots = [...getActiveSlots()];
  const existingIdx = slots.indexOf(newMealId);
  // Allow "No Cooked Meal Tonight" (v_eatout) on multiple nights without swapping days!
  if (newMealId !== 'v_eatout' && existingIdx !== -1 && existingIdx !== dayIdx) {
    const temp = slots[dayIdx];
    slots[dayIdx] = newMealId;
    slots[existingIdx] = temp;
  } else {
    slots[dayIdx] = newMealId;
  }
  state.slots[state.week] = slots;
  closeSwapModal();
  scheduleCloudPush({ slotWeek: state.week });
  renderAll();
  if (newMealId !== 'v_eatout') {
    showToast(`${DAYS_OF_WEEK[dayIdx]} updated → Groceries & linked meals adjusted!`);
  }
}

function assignMealFromDrawer(mealId, targetDayIdx) {
  closeRecipe();
  selectSwapMeal(targetDayIdx, mealId);
  if (state.view !== 'menu') {
    setView('menu');
  }
}

function resetWeekSwaps() {
  const wk = getAllWeeksMap()[state.week];
  if (wk && wk.defaultSlots) {
    state.slots[state.week] = [...wk.defaultSlots];
    scheduleCloudPush({ slotWeek: state.week });
    renderAll();
    showToast(`Restored original ${wk.label} lineup`);
  }
}

function closeSwapModal() {
  document.getElementById('swap-backdrop').classList.remove('open');
  document.body.style.overflow = '';
}

/* ---------- Recipe Drawer with Ratings, Notes & Swap Button ---------- */

const completedCookSteps = {}; // mealId -> Set(stepIdx)

function toggleCookStep(mealId, stepIdx) {
  if (!completedCookSteps[mealId]) completedCookSteps[mealId] = new Set();
  if (completedCookSteps[mealId].has(stepIdx)) completedCookSteps[mealId].delete(stepIdx);
  else completedCookSteps[mealId].add(stepIdx);
  const el = document.getElementById(`cook-step-${mealId}-${stepIdx}`);
  if (el) el.classList.toggle('done', completedCookSteps[mealId].has(stepIdx));
}

function openRecipe(mealId, dayIdx = null, preserveScroll = false) {
  const m = getRecipe(mealId);
  if (!m) return;

  const rev = getReview(m.id);
  const drawer = document.getElementById('recipe-drawer-content');
  const prevScroll = preserveScroll ? drawer.scrollTop : 0;
  const doneSteps = completedCookSteps[m.id] || new Set();

  const starsHtml = [1, 2, 3, 4, 5].map((n) => `
    <button type="button" class="star-btn ${rev.stars >= n ? 'active' : ''}"
      onclick="setMealStar('${m.id}', ${n}, ${dayIdx === null ? 'null' : dayIdx})" aria-label="Rate ${n} stars">★</button>
  `).join('');

  const verdicts = ['Keeper', 'Tweak & Retry', 'Skip Next Time'];
  const verdictsHtml = verdicts.map((v) => `
    <button type="button" class="verdict-chip ${rev.verdict === v ? 'active' : ''}"
      onclick="toggleMealField('${m.id}', 'verdict', '${v}', ${dayIdx === null ? 'null' : dayIdx})">${v}</button>
  `).join('');

  const emersonOpts = ['Emerson Ate It', 'Partial / Separate', 'Needed Backup'];
  const emersonHtml = emersonOpts.map((v) => `
    <button type="button" class="verdict-chip ${rev.emerson === v ? 'emerson-active' : ''}"
      onclick="toggleMealField('${m.id}', 'emerson', '${v}', ${dayIdx === null ? 'null' : dayIdx})">${v}</button>
  `).join('');

  const dayLabel = dayIdx !== null ? formatDayWithDate(state.week, dayIdx, false) : m.source;
  const servingsCount = m.servings || 4;
  const prepLabel = m.prepTime || (m.time ? m.time.split('·')[0].trim() : '≤45 mins');
  const cookLabel = m.cookTime || (m.time && m.time.includes('·') ? m.time.split('·')[1].trim() : 'See steps');

  const stepsArr = Array.isArray(m.steps) && m.steps.length
    ? m.steps
    : ['Prepare ingredients using US Imperial amounts listed above and cook until tender and golden.'];

  const nut = m.nutrition || null;
  const nutritionHtml = nut ? `
    <div class="drawer-block">
      <h4>Standard Nutritional Information · Per Serving (1 of ${servingsCount})</h4>
      <div class="nutrition-grid">
        <div class="nutri-box"><span class="nutri-val">${escapeHtml(String(nut.calories))}</span><span class="nutri-lbl">Calories</span></div>
        <div class="nutri-box"><span class="nutri-val">${escapeHtml(nut.protein || '—')}</span><span class="nutri-lbl">Protein</span></div>
        <div class="nutri-box"><span class="nutri-val">${escapeHtml(nut.carbs || '—')}</span><span class="nutri-lbl">Carbs</span></div>
        <div class="nutri-box"><span class="nutri-val">${escapeHtml(nut.fat || '—')}</span><span class="nutri-lbl">Total Fat</span></div>
        <div class="nutri-box"><span class="nutri-val">${escapeHtml(nut.saturatedFat || '—')}</span><span class="nutri-lbl">Sat. Fat</span></div>
        <div class="nutri-box"><span class="nutri-val">${escapeHtml(nut.fiber || '—')}</span><span class="nutri-lbl">Fiber</span></div>
        <div class="nutri-box"><span class="nutri-val">${escapeHtml(nut.sodium || '—')}</span><span class="nutri-lbl">Sodium</span></div>
      </div>
    </div>
  ` : '';

  const hasVerifiedUrl = m.sourceUrl && /^https?:\/\//.test(m.sourceUrl) && !m.sourceUrl.includes('/search?');
  const sourceLabel = m.sourceName || m.nytTitle || 'The Family Table Cookbook';
  const sourceFooterHtml = hasVerifiedUrl ? `
    <div class="source-attribution">
      <span>Complete Low-FODMAP recipe is above · Primary source: <strong>${escapeHtml(sourceLabel)}</strong></span>
      <a href="${escapeHtml(m.sourceUrl)}" target="_blank" rel="noopener noreferrer">Original Recipe ↗</a>
    </div>
  ` : `
    <div class="source-attribution">
      <span>Source: <strong>${escapeHtml(sourceLabel)}</strong> · All measurements in US Imperial (${servingsCount} servings)</span>
    </div>
  `;

  const activeWeekObj = getAllWeeksMap()[state.week] || buildWeekDefinition(state.week);
  const activeSlots = getActiveSlots();
  const quickAssignBarHtml = (dayIdx === null && m.id !== 'v_eatout') ? `
    <div class="drawer-block" style="padding:12px 14px; background:var(--surface-warm);">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;">
        <span style="font-size:0.78rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--terracotta);">
          Put on ${escapeHtml(activeWeekObj.label)} Menu:
        </span>
        <div style="display:flex; flex-wrap:wrap; gap:6px;">
          ${SHORT_DAYS.map((sd, idx) => {
            const isCurrent = activeSlots[idx] === m.id;
            const dateTip = formatDayWithDate(state.week, idx, true);
            return `<button type="button" class="filter-chip ${isCurrent ? 'active' : ''}" style="padding:5px 10px; font-size:0.76rem;"
              title="${escapeHtml(dateTip)}"
              onclick="assignMealFromDrawer('${m.id}', ${idx})">${sd}${isCurrent ? ' ✓' : ''}</button>`;
          }).join('')}
        </div>
      </div>
    </div>
  ` : '';

  drawer.innerHTML = `
    <div class="drawer-media">
      <img src="${IMAGE_SOURCES[m.imgKey] || IMAGE_SOURCES.w2_sun}" alt="${escapeHtml(m.title)}" />
      <button type="button" class="drawer-close" onclick="closeRecipe()" aria-label="Close recipe">×</button>
    </div>
    <div class="drawer-body">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
        <div style="flex:1; min-width:220px;">
          <div class="kicker">${escapeHtml(dayLabel)} · ${escapeHtml(m.pace)}</div>
          <h2 class="drawer-title">${escapeHtml(m.title)}</h2>
          <p style="margin:6px 0 0; font-size:0.88rem; color:var(--ink-secondary);">${escapeHtml(m.blurb || '')}</p>
        </div>
        ${dayIdx !== null ? `
          <button type="button" class="btn-secondary" style="padding:8px 14px; font-size:0.8rem;"
            onclick="closeRecipe(); openSwapModal(${dayIdx});">
            ⇄ Swap ${SHORT_DAYS[dayIdx]}
          </button>
        ` : ''}
      </div>

      ${quickAssignBarHtml}

      <!-- 4-Serving Specs Bar -->
      <div class="recipe-specs-bar">
        <div class="spec-cell">
          <span class="spec-label">Servings</span>
          <span class="spec-val">${servingsCount} Servings</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Active Prep</span>
          <span class="spec-val">${escapeHtml(prepLabel)}</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Cook Time</span>
          <span class="spec-val">${escapeHtml(cookLabel)}</span>
        </div>
      </div>

      <!-- Complete Measured Ingredients (US Imperial) -->
      <div class="drawer-block">
        <h4>Ingredients · ${servingsCount} Servings (US Imperial · Low-FODMAP Ready)</h4>
        <ul class="ingredients-checklist">
          ${(m.ingredients || []).map((ing) => `
            <li class="ing-item">
              <span class="ing-bullet">•</span>
              <span>${escapeHtml(ing)}</span>
            </li>
          `).join('')}
        </ul>
      </div>

      <!-- Step-by-Step In-App Cooking Instructions -->
      <div class="drawer-block">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; gap:8px; flex-wrap:wrap;">
          <h4 style="margin:0;">Step-by-Step Instructions</h4>
          <span style="font-size:0.74rem; color:var(--ink-muted);">Tap any step to check off as you cook</span>
        </div>
        <div class="steps-list">
          ${stepsArr.map((st, idx) => `
            <div id="cook-step-${m.id}-${idx}" class="step-card ${doneSteps.has(idx) ? 'done' : ''}"
              onclick="toggleCookStep('${m.id}', ${idx})">
              <span class="step-num-circle">${idx + 1}</span>
              <div class="step-text">${escapeHtml(String(st).replace(/^(?:step\s*\d+\s*[:.)\-]\s*|\d+\s*[.)]\s*)/i, ''))}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Emerson & Cook-Once-Eat-Twice Notes -->
      <div class="drawer-two-col">
        <div class="drawer-block"><h4>Emerson’s Plate</h4><p>${escapeHtml(m.emerson)}</p></div>
        <div class="drawer-block"><h4>Prep &amp; Repurpose</h4><p>${escapeHtml(m.repurposeNote)}</p></div>
      </div>

      <!-- Standard Nutritional Information -->
      ${nutritionHtml}

      <!-- Low-FODMAP Adaptation Summary -->
      ${(m.swaps && m.swaps.length) ? `
        <details class="drawer-block">
          <summary style="cursor:pointer; font-size:0.8rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--sage);">
            ✓ Low-FODMAP &amp; Family Adaptations Built Into This Recipe
          </summary>
          <ul style="margin-top:10px;">${m.swaps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
        </details>
      ` : ''}

      <!-- Rating & Family Notes Panel -->
      <div class="rating-panel">
        <h4>Rate &amp; Leave Notes (Auto-Saved for Chef AI)</h4>
        <div class="star-row">
          ${starsHtml}
          <span style="font-size:0.8rem; color:var(--ink-muted); margin-left:4px;">
            ${rev.stars ? `${rev.stars} / 5 stars` : 'Tap to rate'}
          </span>
        </div>
        <div class="verdict-row">${verdictsHtml}</div>
        <div class="verdict-row">${emersonHtml}</div>
        <textarea class="notes-textarea"
          placeholder="Notes for next time (e.g. 'Double the glaze', 'Emerson loved the pork + rice', 'Cook 3 min less')…"
          oninput="setMealNotes('${m.id}', this.value)">${escapeHtml(rev.notes || '')}</textarea>
      </div>

      <!-- Primary Source Attribution (Secondary, Non-Blocking) -->
      ${sourceFooterHtml}

      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button type="button" class="btn-primary" onclick="closeRecipe()">Done</button>
        <button type="button" class="btn-secondary" onclick="closeRecipe(); setView('groceries');">View Groceries</button>
      </div>
    </div>
  `;

  document.getElementById('recipe-backdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
  if (preserveScroll) drawer.scrollTop = prevScroll;
}

function closeRecipe() {
  document.getElementById('recipe-backdrop').classList.remove('open');
  document.body.style.overflow = '';
  renderMeals();
  updateReviewCounts();
  if (state.view === 'reviews') renderReviewsView();
}

function setMealStar(mealId, stars, dayIdx) {
  const r = { ...getReview(mealId) };
  r.stars = r.stars === stars ? 0 : stars;
  r.updatedAt = new Date().toISOString();
  state.reviews[mealId] = r;
  scheduleReviewsPush();
  openRecipe(mealId, dayIdx, true);
  updateReviewCounts();
}

function toggleMealField(mealId, field, value, dayIdx) {
  const r = { ...getReview(mealId) };
  r[field] = r[field] === value ? '' : value;
  r.updatedAt = new Date().toISOString();
  state.reviews[mealId] = r;
  scheduleReviewsPush();
  openRecipe(mealId, dayIdx, true);
  updateReviewCounts();
}

function setMealNotes(mealId, value) {
  const r = { ...getReview(mealId) };
  r.notes = value;
  r.updatedAt = new Date().toISOString();
  state.reviews[mealId] = r;
  scheduleReviewsPush();
  updateReviewCounts();
}

/* ---------- Dynamic Auto-Computed Grocery List (Combined & By-Recipe Split Modes) ---------- */

const AISLE_DISPLAY_ORDER = [
  'Added by Us',
  'Meat & Seafood',
  'Produce',
  'Dairy & Eggs (Hard Cheese & Butter)',
  'Pantry, Pasta & Grains',
  'Emerson Backup Stash (Optional)'
];

function normalizeAisleName(rawAisle, itemName = '') {
  const a = String(rawAisle || '').toLowerCase();
  if (a === 'added by us') return 'Added by Us';
  if (a.includes('backup')) return 'Emerson Backup Stash (Optional)';
  if (a.includes('meat') || a.includes('seafood') || a.includes('poultry')) return 'Meat & Seafood';
  if (a.includes('produce') || a.includes('veg') || a.includes('fruit')) return 'Produce';
  if (a.includes('dairy') || a.includes('cheese') || a.includes('egg') || a.includes('butter')) {
    return 'Dairy & Eggs (Hard Cheese & Butter)';
  }
  if (a.includes('pantry') || a.includes('pasta') || a.includes('grain') || a.includes('bakery') || a.includes('spice')) {
    return 'Pantry, Pasta & Grains';
  }
  return guessAisleForIngredient(itemName);
}

function setGroceryDisplayMode(mode) {
  state.groceryDisplayMode = mode === 'by_recipe' ? 'by_recipe' : 'combined';
  saveToStorage();
  renderGroceries();
}

const UNICODE_FRACTIONS = {
  '¼': 0.25, '½': 0.5, '¾': 0.75,
  '⅓': 1 / 3, '⅔': 2 / 3,
  '⅛': 0.125, '⅜': 0.375, '⅝': 0.625, '⅞': 0.875
};

function normalizeNumberText(str) {
  let s = String(str || '');
  // Strip lean-meat ratios and non-quantity hyphenated descriptors so they aren't parsed as amounts
  s = s.replace(/\b(?:80\/20|85\/15|90\/10|93\/7|1-to-1|6-inch|8-inch|10-inch|12-inch|32-oz)\b/gi, ' ');
  Object.entries(UNICODE_FRACTIONS).forEach(([ch, val]) => {
    const decStr = String(Math.round(val * 1000) / 1000).slice(1); // e.g. ".5"
    // "1 ½" or "1½" -> "1.5"
    s = s.replace(new RegExp(`(\\d+)\\s*${ch}`, 'g'), (_, whole) => String(Number(whole) + val));
    s = s.replace(new RegExp(ch, 'g'), ` 0${decStr} `);
  });
  // Convert mixed fractions "1 1/2" -> "1.5"
  s = s.replace(/(\d+)\s+(\d+)\/(\d+)/g, (_, w, n, d) => String(Number(w) + Number(n) / Number(d)));
  // Convert simple fractions "1/2" -> "0.5"
  s = s.replace(/\b(\d+)\/(\d+)\b/g, (_, n, d) => (Number(d) ? String(Number(n) / Number(d)) : n));
  // Collapse numeric ranges like "3.5–4" or "12-16" to midpoint for summing
  s = s.replace(/(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)(?=\s*(?:lb|oz|cup|tbsp|tsp|head|pack|count)\b)/gi,
    (_, a, b) => String((Number(a) + Number(b)) / 2));
  return s;
}

function extractUnitValue(cleanText, unitRegex) {
  const re = new RegExp(`(?:~|about\\s+)?(\\d+(?:\\.\\d+)?)\\s*(?:${unitRegex})`, 'i');
  const m = cleanText.match(re);
  return m ? parseFloat(m[1]) : null;
}

function formatImperialNumber(val) {
  const rounded = Math.round(val * 100) / 100;
  const whole = Math.floor(rounded + 1e-6);
  const frac = rounded - whole;
  const candidates = [
    [0, ''], [0.125, '⅛'], [0.25, '¼'], [1 / 3, '⅓'], [0.375, '⅜'],
    [0.5, '½'], [0.625, '⅝'], [2 / 3, '⅔'], [0.75, '¾'], [0.875, '⅞'], [1, '+1']
  ];
  let best = null;
  let bestDiff = 0.045;
  candidates.forEach(([f, sym]) => {
    const diff = Math.abs(frac - f);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = [f, sym];
    }
  });
  if (best) {
    if (best[1] === '+1') return String(whole + 1);
    if (best[1] === '') return String(whole);
    return whole > 0 ? `${whole} ${best[1]}` : best[1];
  }
  return String(Number(rounded.toFixed(2)));
}

function formatWeightFromOz(totalOz, preferLb = true) {
  if (totalOz <= 0) return '';
  if (!preferLb && totalOz < 16) {
    return `${formatImperialNumber(totalOz)} oz`;
  }
  if (totalOz < 16) {
    return `${formatImperialNumber(totalOz)} oz`;
  }
  const lbsDecimal = totalOz / 16;
  const nearQuarterLb = Math.abs(lbsDecimal * 4 - Math.round(lbsDecimal * 4)) < 0.06;
  if (preferLb && nearQuarterLb) {
    return `${Number((Math.round(lbsDecimal * 4) / 4).toFixed(2))} lb`;
  }
  const wholeLb = Math.floor(totalOz / 16 + 1e-6);
  const remOz = Math.round((totalOz - wholeLb * 16) * 10) / 10;
  if (remOz < 0.2) return `${wholeLb} lb`;
  if (!preferLb) {
    return `${wholeLb} lb ${formatImperialNumber(remOz)} oz (${formatImperialNumber(totalOz)} oz)`;
  }
  return `${wholeLb} lb ${formatImperialNumber(remOz)} oz`;
}

const CANONICAL_INGREDIENT_RULES = [
  // Dairy & Eggs (Hard Cheese & Butter)
  {
    key: 'butter',
    test: (s) => /\bbutter\b/.test(s) && !/peanut|almond|butternut|butterfl/.test(s),
    label: 'Salted butter',
    dim: 'butter_tbsp'
  },
  {
    key: 'cheddar_cheese',
    test: (s) => /\bcheddar\b/.test(s),
    label: 'Aged sharp cheddar cheese',
    dim: 'weight_oz'
  },
  {
    key: 'parmesan_pecorino',
    test: (s) => /\b(parmesan|pecorino)\b/.test(s),
    label: 'Parmesan / Pecorino Romano cheese',
    dim: 'weight_oz'
  },
  {
    key: 'eggs',
    test: (s) => /\beggs?\b/.test(s) && !/egg\s*roll|eggplant|noodle/.test(s),
    label: 'Large eggs',
    dim: 'eggs'
  },

  // Meat & Seafood
  {
    key: 'whole_chicken',
    test: (s) => /\bwhole\s+chicken\b/.test(s),
    label: 'Whole roasting chicken',
    dim: 'weight_lb'
  },
  {
    key: 'chicken_tenders',
    test: (s) => /\bchicken\b.*\btenders?\b|\btenders?\b.*\bchicken\b/.test(s),
    label: 'Chicken breast tenders',
    dim: 'weight_lb'
  },
  {
    key: 'chicken_breasts',
    test: (s) => /\bchicken\b.*\b(breasts?|cutlets?)\b/.test(s),
    label: 'Boneless, skinless chicken breasts',
    dim: 'weight_lb'
  },
  {
    key: 'chicken_thighs_bone_in',
    test: (s) => /\bchicken\s+thighs?\b/.test(s) && /\bbone-in\b/.test(s),
    label: 'Bone-in, skin-on chicken thighs',
    dim: 'weight_lb'
  },
  {
    key: 'chicken_thighs_boneless',
    test: (s) => /\bchicken\s+thighs?\b/.test(s),
    label: 'Boneless, skinless chicken thighs',
    dim: 'weight_lb'
  },
  {
    key: 'pork_tenderloin',
    test: (s) => /\bpork\s+tenderloins?\b/.test(s),
    label: 'Pork tenderloin',
    dim: 'weight_lb'
  },
  {
    key: 'pork_shoulder',
    test: (s) => /\bpork\s+(shoulder|butt)\b/.test(s),
    label: 'Boneless pork shoulder / butt',
    dim: 'weight_lb'
  },
  {
    key: 'pork_chops',
    test: (s) => /\bpork\s+chops?\b/.test(s),
    label: 'Center-cut pork chops',
    dim: 'weight_lb'
  },
  {
    key: 'ground_pork',
    test: (s) => /\bground\s+pork\b/.test(s),
    label: 'Ground pork',
    dim: 'weight_lb'
  },
  {
    key: 'pepperoni',
    test: (s) => /\bpepperoni\b/.test(s),
    label: 'Sliced pepperoni',
    dim: 'weight_oz'
  },
  {
    key: 'ground_beef',
    test: (s) => /\bground\s+beef\b/.test(s),
    label: 'Lean ground beef',
    dim: 'weight_lb'
  },
  {
    key: 'ground_turkey',
    test: (s) => /\bground\s+turkey\b/.test(s),
    label: 'Lean ground turkey',
    dim: 'weight_lb'
  },
  {
    key: 'flank_steak',
    test: (s) => /\b(flank|skirt)\s+steak\b|\bflank\s+or\b/.test(s),
    label: 'Flank steak',
    dim: 'weight_lb'
  },
  {
    key: 'sirloin_steak',
    test: (s) => /\b(sirloin|ribeye|strip)\s+steak\b/.test(s),
    label: 'Top sirloin steak',
    dim: 'weight_lb'
  },
  {
    key: 'shrimp',
    test: (s) => /\bshrimp\b/.test(s),
    label: 'Raw shrimp, peeled & deveined',
    dim: 'weight_lb'
  },

  // Produce
  {
    key: 'broccoli',
    test: (s) => /\bbroccoli\b/.test(s),
    label: 'Broccoli',
    dim: 'produce_oz',
    fallbackUnit: ['heads?|crowns?', 16],
    stapleNote: true
  },
  {
    key: 'spinach',
    test: (s) => /\bspinach\b/.test(s),
    label: 'Fresh baby spinach',
    dim: 'produce_oz',
    fallbackUnit: ['bags?', 5],
    stapleNote: true
  },
  {
    key: 'carrots',
    test: (s) => /\bcarrots?\b/.test(s),
    label: 'Carrots',
    dim: 'produce_oz',
    fallbackUnit: ['medium|large', 3],
    stapleNote: true
  },
  {
    key: 'green_beans',
    test: (s) => /\bgreen\s+beans?\b/.test(s),
    label: 'Fresh green beans',
    dim: 'produce_oz',
    stapleNote: true
  },
  {
    key: 'green_bell_peppers',
    test: (s) => /\bgreen\s+bell\s+peppers?\b/.test(s),
    label: 'Green bell peppers',
    dim: 'count',
    unitWord: ['medium pepper', 'medium peppers']
  },
  {
    key: 'yukon_potatoes',
    test: (s) => /\byukon\b.*\bpotatoes?\b/.test(s),
    label: 'Yukon Gold potatoes',
    dim: 'weight_lb'
  },
  {
    key: 'russet_potatoes',
    test: (s) => /\brusset\b.*\bpotatoes?\b/.test(s),
    label: 'Russet potatoes',
    dim: 'weight_lb'
  },
  {
    key: 'scallions',
    test: (s) => /\bscallions?\b/.test(s),
    label: 'Scallions, green tops only',
    dim: 'count',
    countRegex: 'bunch(?:es)?',
    unitWord: ['bunch', 'bunches']
  },
  {
    key: 'lettuce',
    test: (s) => /\b(romaine|iceberg|lettuce)\b/.test(s),
    label: 'Romaine / iceberg lettuce',
    dim: 'count',
    countRegex: 'heads?',
    unitWord: ['head', 'heads'],
    stapleNote: true
  },
  {
    key: 'cabbage_slaw',
    test: (s) => /\b(cabbage|slaw)\b/.test(s),
    label: 'Shredded green cabbage / slaw mix',
    dim: 'weight_oz'
  },
  {
    key: 'lemons',
    test: (s) => /\blemons?\b/.test(s) && !/lemon\s+juice/.test(s),
    label: 'Lemons',
    dim: 'count',
    unitWord: ['lemon', 'lemons']
  },
  {
    key: 'limes',
    test: (s) => /\blimes?\b/.test(s) && !/lime\s+juice/.test(s),
    label: 'Limes',
    dim: 'count',
    unitWord: ['lime', 'limes']
  },
  {
    key: 'oranges',
    test: (s) => /\boranges?\b/.test(s),
    label: 'Oranges',
    dim: 'count',
    unitWord: ['orange', 'oranges']
  },
  {
    key: 'ginger_root',
    test: (s) => /\bginger\s+root\b|\bfresh\s+ginger\b/.test(s),
    label: 'Fresh ginger root',
    dim: 'count',
    countRegex: '(?:small\\s+)?knobs?',
    unitWord: ['small knob', 'small knobs']
  },
  {
    key: 'parsley',
    test: (s) => /\bparsley\b/.test(s),
    label: 'Fresh flat-leaf parsley',
    dim: 'count',
    countRegex: '(?:small\\s+)?bunch(?:es)?',
    unitWord: ['small bunch', 'small bunches']
  },
  {
    key: 'fresh_rosemary_thyme',
    test: (s) => /\bfresh\s+rosemary\b/.test(s),
    label: 'Fresh rosemary & thyme sprigs',
    dim: 'count',
    countRegex: '(?:small\\s+)?packs?',
    unitWord: ['small pack', 'small packs']
  },

  // Pantry, Pasta & Grains
  {
    key: 'chicken_broth',
    test: (s) => /\bchicken\s+(broth|stock)\b/.test(s),
    label: 'Low-FODMAP chicken broth',
    dim: 'broth_oz'
  },
  {
    key: 'beef_broth',
    test: (s) => /\bbeef\s+(broth|stock)\b/.test(s),
    label: 'Low-FODMAP beef broth',
    dim: 'broth_oz'
  },
  {
    key: 'jasmine_rice',
    test: (s) => /\b(jasmine|white)\s+rice\b|\bjasmine\s+or\b/.test(s) && !/vinegar|noodle/.test(s),
    label: 'Jasmine white rice',
    dim: 'vol_cups',
    suffix: 'dry'
  },
  {
    key: 'corn_tortillas',
    test: (s) => /\bcorn\s+tortillas?\b/.test(s) && !/chips/.test(s),
    label: 'Corn tortillas, 6-inch',
    dim: 'tortillas'
  },
  {
    key: 'tortilla_chips',
    test: (s) => /\btortilla\s+chips\b/.test(s),
    label: 'Corn tortilla chips',
    dim: 'count',
    countRegex: 'bags?',
    unitWord: ['bag', 'bags']
  },
  {
    key: 'elbow_macaroni',
    test: (s) => /\b(elbow|macaroni)\b/.test(s),
    label: 'Elbow macaroni pasta',
    dim: 'weight_oz'
  },
  {
    key: 'penne_pasta',
    test: (s) => /\bpenne\b/.test(s),
    label: 'Gluten-free or regular penne pasta',
    dim: 'weight_oz'
  },
  {
    key: 'long_pasta',
    test: (s) => /\b(spaghetti|linguine|fettuccine)\b/.test(s),
    label: 'Gluten-free or regular spaghetti / linguine',
    dim: 'weight_oz'
  },
  {
    key: 'ramen_noodles',
    test: (s) => /\bramen\b/.test(s),
    label: 'Ramen noodles (rice or GF)',
    dim: 'weight_oz'
  },
  {
    key: 'soup_pasta',
    test: (s) => /\b(acini|ditalini|soup\s+pasta|orzo)\b/.test(s),
    label: 'Small soup pasta (acini di pepe or ditalini)',
    dim: 'vol_cups'
  },
  {
    key: 'pizza_dough',
    test: (s) => /\bpizza\s+dough\b/.test(s),
    label: 'Refrigerated pizza dough',
    dim: 'weight_lb'
  },
  {
    key: 'panko',
    test: (s) => /\bpanko|breadcrumbs?\b/.test(s),
    label: 'Panko breadcrumbs (GF or regular)',
    dim: 'vol_cups'
  },
  {
    key: 'cornstarch',
    test: (s) => /\bcornstarch\b/.test(s) && !/\bmasa\b/.test(s),
    label: 'Cornstarch',
    dim: 'vol_tbsp'
  },
  {
    key: 'cornmeal',
    test: (s) => /\bcornmeal\b/.test(s),
    label: 'Yellow cornmeal',
    dim: 'vol_tbsp'
  },
  {
    key: 'dijon_mustard',
    test: (s) => /\b(dijon|mustard)\b/.test(s),
    label: 'Dijon mustard',
    dim: 'vol_tbsp'
  },
  {
    key: 'soy_sauce',
    test: (s) => /\b(soy\s+sauce|tamari)\b/.test(s),
    label: 'Low-sodium soy sauce or GF tamari',
    dim: 'vol_tbsp'
  },
  {
    key: 'maple_syrup',
    test: (s) => /\bmaple\s+syrup\b/.test(s),
    label: 'Pure maple syrup',
    dim: 'vol_tbsp'
  },
  {
    key: 'brown_sugar',
    test: (s) => /\bbrown\s+sugar\b/.test(s),
    label: 'Light brown sugar',
    dim: 'vol_tbsp'
  },
  {
    key: 'tomato_paste',
    test: (s) => /\btomato\s+paste\b/.test(s),
    label: 'Tomato paste',
    dim: 'vol_tbsp'
  },
  {
    key: 'rice_vinegar',
    test: (s) => /\brice\s+vinegar\b/.test(s),
    label: 'Unseasoned rice vinegar',
    dim: 'vol_tbsp'
  },
  {
    key: 'apple_cider_vinegar',
    test: (s) => /\bapple\s+cider\s+vinegar\b/.test(s),
    label: 'Apple cider vinegar',
    dim: 'vol_tbsp'
  },
  {
    key: 'sesame_seeds',
    test: (s) => /\bsesame\s+seeds?\b/.test(s),
    label: 'Toasted sesame seeds',
    dim: 'vol_tbsp'
  },
  {
    key: 'dried_herbs_blend',
    test: (s) => /\bdried\s+rosemary\b.*\bgarlic\b/.test(s),
    label: 'Dried herbs, garlic powder & onion powder (check spice rack)',
    dim: 'none'
  }
];

function matchCanonicalIngredient(itemName) {
  const low = String(itemName || '').toLowerCase();
  for (let i = 0; i < CANONICAL_INGREDIENT_RULES.length; i += 1) {
    if (CANONICAL_INGREDIENT_RULES[i].test(low)) {
      return CANONICAL_INGREDIENT_RULES[i];
    }
  }
  // Generic fallback for any brand-new custom or Chef AI ingredient:
  const baseLabel = String(itemName || '')
    .replace(/\([^)]*\)/g, '')
    .replace(/—.*$/, '')
    .replace(/^\s*\d+(?:\.\d+)?\s+/, '')
    .replace(/\s+/g, ' ')
    .trim();
  const slug = baseLabel.toLowerCase().replace(/ies\b/, 'y').replace(/s\b/, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  let dim = 'none';
  if (/\b(lb|lbs|pound|oz|ounce)\b/i.test(itemName)) dim = /\b(lb|lbs|pound)\b/i.test(itemName) ? 'weight_lb' : 'weight_oz';
  else if (/\bcups?\b/i.test(itemName)) dim = 'vol_cups';
  else if (/\b(tbsp|tsp)\b/i.test(itemName)) dim = 'vol_tbsp';
  return {
    key: `generic_${slug || 'item'}`,
    label: baseLabel || itemName,
    dim
  };
}

function parseQuantityForRule(itemName, rule) {
  const clean = normalizeNumberText(itemName);
  const parenMatch = clean.match(/\(([^)]+)\)/);
  const scope = parenMatch ? parenMatch[1] : clean;

  if (rule.dim === 'weight_lb' || rule.dim === 'weight_oz' || rule.dim === 'produce_oz') {
    const lbs = extractUnitValue(clean, 'lbs?|pounds?');
    if (lbs !== null) {
      return { amount: lbs * 16, shortQty: `${formatImperialNumber(lbs)} lb` };
    }
    const oz = extractUnitValue(clean, 'oz|ounces?');
    if (oz !== null) {
      return { amount: oz, shortQty: `${formatImperialNumber(oz)} oz` };
    }
    if (rule.fallbackUnit) {
      const fb = extractUnitValue(clean, rule.fallbackUnit[0]);
      const cnt = fb !== null ? fb : 1;
      return { amount: cnt * rule.fallbackUnit[1], shortQty: `${formatImperialNumber(cnt * rule.fallbackUnit[1])} oz` };
    }
    return { amount: 0, shortQty: '' };
  }

  if (rule.dim === 'butter_tbsp') {
    const tbsp = extractUnitValue(clean, 'tbsp|tablespoons?');
    if (tbsp !== null) return { amount: tbsp, shortQty: `${formatImperialNumber(tbsp)} tbsp` };
    const sticks = extractUnitValue(clean, 'sticks?');
    if (sticks !== null) return { amount: sticks * 8, shortQty: `${formatImperialNumber(sticks * 8)} tbsp` };
    const tsp = extractUnitValue(clean, 'tsp|teaspoons?');
    if (tsp !== null) return { amount: tsp / 3, shortQty: `${formatImperialNumber(tsp)} tsp` };
    return { amount: 0, shortQty: '' };
  }

  if (rule.dim === 'broth_oz') {
    const oz = extractUnitValue(clean, 'oz|ounces?');
    if (oz !== null) return { amount: oz, shortQty: `${formatImperialNumber(oz)} oz` };
    const cups = extractUnitValue(clean, 'cups?');
    if (cups !== null) return { amount: cups * 8, shortQty: `${formatImperialNumber(cups * 8)} oz` };
    const cartons = extractUnitValue(clean, 'cartons?|quarts?');
    if (cartons !== null) return { amount: cartons * 32, shortQty: `${formatImperialNumber(cartons * 32)} oz` };
    return { amount: 0, shortQty: '' };
  }

  if (rule.dim === 'eggs') {
    const doz = extractUnitValue(clean, 'dozens?');
    if (doz !== null) {
      const c = Math.round(doz * 12);
      return { amount: c, shortQty: `${c} eggs` };
    }
    const bare = scope.match(/(\d+(?:\.\d+)?)/);
    if (bare) {
      const c = Math.round(parseFloat(bare[1]));
      return { amount: c, shortQty: `${c} egg${c === 1 ? '' : 's'}` };
    }
    return { amount: 0, shortQty: '' };
  }

  if (rule.dim === 'tortillas') {
    const m1 = clean.match(/(\d+)\s*(?:-count|\+|\s+tortillas?)/i) || clean.match(/pack\s+of\s+(\d+)/i);
    const c = m1 ? parseInt(m1[1], 10) : 12;
    return { amount: c, shortQty: `${c} tortillas` };
  }

  if (rule.dim === 'vol_cups') {
    const cups = extractUnitValue(clean, 'cups?');
    if (cups !== null) return { amount: cups, shortQty: `${formatImperialNumber(cups)} cup${cups > 1 ? 's' : ''}` };
    const tbsp = extractUnitValue(clean, 'tbsp|tablespoons?');
    if (tbsp !== null) return { amount: tbsp / 16, shortQty: `${formatImperialNumber(tbsp)} tbsp` };
    return { amount: 0, shortQty: '' };
  }

  if (rule.dim === 'vol_tbsp') {
    const tbsp = extractUnitValue(clean, 'tbsp|tablespoons?');
    if (tbsp !== null) return { amount: tbsp, shortQty: `${formatImperialNumber(tbsp)} tbsp` };
    const cups = extractUnitValue(clean, 'cups?');
    if (cups !== null) return { amount: cups * 16, shortQty: `${formatImperialNumber(cups)} cup` };
    const tsp = extractUnitValue(clean, 'tsp|teaspoons?');
    if (tsp !== null) return { amount: tsp / 3, shortQty: `${formatImperialNumber(tsp)} tsp` };
    return { amount: 0, shortQty: '' };
  }

  if (rule.dim === 'count') {
    let val = null;
    if (rule.countRegex) {
      val = extractUnitValue(clean, rule.countRegex);
    }
    if (val === null) {
      const m = scope.match(/(\d+(?:\.\d+)?)/);
      val = m ? parseFloat(m[1]) : 1;
    }
    const word = rule.unitWord ? (val <= 1.05 ? rule.unitWord[0] : rule.unitWord[1]) : '';
    return { amount: val, shortQty: `${formatImperialNumber(val)}${word ? ' ' + word : ''}` };
  }

  return { amount: 0, shortQty: '' };
}

function formatCombinedGroupDisplay(rule, totalAmount, occurrences) {
  if (occurrences.length === 1) {
    return {
      displayName: occurrences[0].name,
      breakdown: ''
    };
  }

  let qtySummary = '';
  if (rule.dim === 'weight_lb') {
    qtySummary = totalAmount > 0 ? `${formatWeightFromOz(totalAmount, true)} total` : `${occurrences.length} recipes`;
  } else if (rule.dim === 'weight_oz') {
    qtySummary = totalAmount > 0 ? `${formatWeightFromOz(totalAmount, false)} total` : `${occurrences.length} recipes`;
  } else if (rule.dim === 'produce_oz') {
    const wt = totalAmount > 0 ? `${formatWeightFromOz(totalAmount, true)} total` : `${occurrences.length} recipes`;
    qtySummary = rule.stapleNote ? `${wt} (check staples)` : wt;
  } else if (rule.dim === 'butter_tbsp') {
    if (totalAmount > 0) {
      const sticks = totalAmount / 8;
      const stickNote = totalAmount >= 4 ? ` (${formatImperialNumber(sticks)} stick${sticks > 1.05 ? 's' : ''})` : '';
      qtySummary = `${formatImperialNumber(totalAmount)} tbsp${stickNote} total`;
    }
  } else if (rule.dim === 'broth_oz') {
    if (totalAmount > 0) {
      const cups = totalAmount / 8;
      const cartons = Math.ceil(totalAmount / 32 - 1e-6);
      qtySummary = `${formatImperialNumber(totalAmount)} oz (${formatImperialNumber(cups)} cup${cups > 1.05 ? 's' : ''} · ${cartons} × 32-oz carton${cartons > 1 ? 's' : ''}) total`;
    }
  } else if (rule.dim === 'eggs') {
    if (totalAmount > 0) {
      const n = Math.round(totalAmount);
      const dozNote = n === 6 ? ' (½ dozen)' : (n === 12 ? ' (1 dozen)' : (n > 12 ? ` (${Math.ceil(n / 12)} dozen cartons)` : ''));
      qtySummary = `${n} eggs${dozNote} total`;
    }
  } else if (rule.dim === 'tortillas') {
    if (totalAmount > 0) {
      qtySummary = `${Math.round(totalAmount)} tortillas total`;
    }
  } else if (rule.dim === 'vol_cups') {
    if (totalAmount > 0) {
      const suf = rule.suffix ? ` ${rule.suffix}` : '';
      qtySummary = `${formatImperialNumber(totalAmount)} cup${totalAmount > 1.05 ? 's' : ''}${suf} total`;
    }
  } else if (rule.dim === 'vol_tbsp') {
    if (totalAmount > 0) {
      if (totalAmount >= 8) {
        qtySummary = `${formatImperialNumber(totalAmount)} tbsp (${formatImperialNumber(totalAmount / 16)} cup) total`;
      } else {
        qtySummary = `${formatImperialNumber(totalAmount)} tbsp total`;
      }
    }
  } else if (rule.dim === 'count') {
    if (totalAmount > 0) {
      const word = rule.unitWord ? (Math.abs(totalAmount - 1) < 1e-3 ? rule.unitWord[0] : rule.unitWord[1]) : '';
      const base = `${formatImperialNumber(totalAmount)}${word ? ' ' + word : ''} total`;
      qtySummary = rule.stapleNote ? `${base} (check staples)` : base;
    }
  }

  const displayName = qtySummary
    ? `${rule.label} — ${qtySummary}`
    : `${rule.label} (needed for ${occurrences.length} dinners)`;

  const parts = occurrences.map((occ) => {
    let note = occ.parsedQty.shortQty;
    const lowName = occ.name.toLowerCase();
    if (rule.key === 'cheddar_cheese') {
      if (lowName.includes('white')) note = `${note ? note + ' ' : ''}white`.trim();
      else if (lowName.includes('yellow')) note = `${note ? note + ' ' : ''}yellow`.trim();
    }
    return note ? `${occ.dayShort} (${note})` : occ.dayShort;
  });

  return {
    displayName,
    breakdown: `Combined across ${occurrences.length} entries: ${parts.join(' · ')}`
  };
}

function collectWeekRawGroceryOccurrences(weekId = state.week) {
  const sunKey = normalizeWeekKey(weekId);
  const slots = getActiveSlots(sunKey);
  const customItems = (state.customItems[sunKey] || []).map((ci) => ({
    id: ci.id,
    subIds: [ci.id],
    legacyIds: [ci.id],
    aisle: 'Added by Us',
    name: ci.name,
    days: 'Added',
    isCustom: true
  }));

  const mealOccurrences = [];
  let hasBackupNight = false;

  slots.forEach((mealId, dayIdx) => {
    const m = getRecipe(mealId);
    if (!m || m.id === 'v_eatout' || m.isNoCook) return;
    const dayShort = SHORT_DAYS[dayIdx];
    const dayDateShort = formatDayWithDate(sunKey, dayIdx, true);
    if (m.emersonBackup) hasBackupNight = true;

    const rawList = [];
    (m.groceries || []).forEach((g) => {
      if (!g || !g.name || !String(g.name).trim()) return;
      let itemName = String(g.name).trim();
      // Reverse portion scaling when a linked leftover night is set to No Cooked Meal / swapped out:
      if (m.id === 'w1_sun' && itemName.includes('Whole chicken') && !slots.includes('w1_tue')) {
        itemName = 'Whole chicken (3.75 lb — scaled for Sunday only)';
      } else if (m.id === 'w1_wed' && itemName.includes('pork shoulder') && !slots.includes('w1_fri')) {
        itemName = 'Boneless pork shoulder / butt (2.5 lb — scaled for Wed tacos only)';
      } else if (m.id === 'w1_mon' && itemName.toLowerCase().includes('jasmine') && !slots.includes('w1_fri')) {
        itemName = 'Jasmine white rice (1 cup dry — single batch)';
      } else if (m.id === 'w2_sun' && itemName.includes('2 Pork tenderloins') && !slots.includes('w2_tue')) {
        itemName = '1 Pork tenderloin (1.25 lb — scaled for Sunday only)';
      } else if (m.id === 'w2_mon' && itemName.toLowerCase().includes('jasmine') && !slots.includes('w2_tue')) {
        itemName = 'Jasmine white rice (1 cup dry — single batch)';
      } else if (m.id === 'w2_wed' && itemName.toLowerCase().includes('ground beef') && !slots.includes('w2_fri')) {
        itemName = 'Lean ground beef, 90/10 (1.25 lb — scaled for Wed only)';
      }
      rawList.push({ rawAisle: g.aisle, name: itemName, isAdjusted: false });
    });

    // Forward dependency adjustment when an anchor meal was turned off/swapped
    const missingDeps = getMealMissingDependencies(mealId, slots);
    missingDeps.forEach((dep) => {
      rawList.push({ rawAisle: dep.fallbackAisle, name: dep.fallbackName, isAdjusted: true });
    });

    rawList.forEach((entry, idx) => {
      const aisle = normalizeAisleName(entry.rawAisle, entry.name);
      const slug = entry.name.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 28);
      const occId = `${sunKey}_d${dayIdx}_g${idx}_${slug}`;
      const legacyId = `${sunKey}_${entry.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '_').slice(0, 36)}`;
      const rule = matchCanonicalIngredient(entry.name);
      const parsedQty = parseQuantityForRule(entry.name, rule);

      mealOccurrences.push({
        occId,
        legacyId,
        aisle,
        name: entry.name,
        isAdjusted: entry.isAdjusted,
        dayIdx,
        dayShort: entry.isAdjusted ? `${dayShort} (Adjusted)` : dayShort,
        dayShortPlain: dayShort,
        dayDateShort,
        mealId: m.id,
        mealTitle: m.title,
        rule,
        parsedQty
      });
    });
  });

  const backupId = `${sunKey}_emerson_backup_stash`;
  const backupItem = hasBackupNight ? {
    id: backupId,
    subIds: [backupId],
    legacyIds: [`${sunKey}_chicken_nuggets_hot_dogs_or_personal`],
    aisle: 'Emerson Backup Stash (Optional)',
    name: 'Chicken nuggets, hot dogs, or personal pizza stash',
    days: 'Backup Nights',
    isCustom: false
  } : null;

  return { sunKey, customItems, mealOccurrences, backupItem };
}

function isRowChecked(item) {
  const subs = item.subIds || [item.id];
  if (subs.length > 0 && subs.every((sid) => state.checked.has(sid))) return true;
  if (item.legacyIds && item.legacyIds.length > 0 && item.legacyIds.every((lid) => state.checked.has(lid))) return true;
  return false;
}

function countRowCheckedParts(item) {
  const subs = item.subIds || [item.id];
  let cnt = 0;
  subs.forEach((sid) => {
    if (state.checked.has(sid)) cnt += 1;
  });
  return { done: cnt, total: subs.length };
}

function setRowCheckedState(item, shouldCheck) {
  const subs = item.subIds || [item.id];
  subs.forEach((sid) => {
    if (shouldCheck) state.checked.add(sid);
    else state.checked.delete(sid);
  });
  (item.legacyIds || []).forEach((lid) => {
    if (!shouldCheck) state.checked.delete(lid);
  });
}

function buildCombinedAisles(weekId = state.week) {
  const { sunKey, customItems, mealOccurrences, backupItem } = collectWeekRawGroceryOccurrences(weekId);
  const byAisle = {};

  if (customItems.length > 0) {
    byAisle['Added by Us'] = customItems;
  }

  const groupedByAisle = {};
  mealOccurrences.forEach((occ) => {
    if (!groupedByAisle[occ.aisle]) groupedByAisle[occ.aisle] = new Map();
    const map = groupedByAisle[occ.aisle];
    const cKey = occ.rule.key;
    if (!map.has(cKey)) {
      map.set(cKey, {
        rule: occ.rule,
        totalAmount: 0,
        occurrences: []
      });
    }
    const grp = map.get(cKey);
    grp.totalAmount += occ.parsedQty.amount || 0;
    grp.occurrences.push(occ);
  });

  Object.entries(groupedByAisle).forEach(([aisle, map]) => {
    byAisle[aisle] = Array.from(map.values()).map((grp) => {
      const { displayName, breakdown } = formatCombinedGroupDisplay(grp.rule, grp.totalAmount, grp.occurrences);
      const uniqueDays = [];
      grp.occurrences.forEach((o) => {
        if (!uniqueDays.includes(o.dayShort)) uniqueDays.push(o.dayShort);
      });
      return {
        id: `${sunKey}_comb_${grp.rule.key}`,
        subIds: grp.occurrences.map((o) => o.occId),
        legacyIds: grp.occurrences.map((o) => o.legacyId),
        name: displayName,
        breakdown,
        days: uniqueDays.join(' · '),
        occurrenceCount: grp.occurrences.length,
        isCustom: false
      };
    });
  });

  if (backupItem) {
    byAisle['Emerson Backup Stash (Optional)'] = [backupItem];
  }

  const orderedKeys = [...AISLE_DISPLAY_ORDER, ...Object.keys(byAisle).filter((k) => !AISLE_DISPLAY_ORDER.includes(k))];
  const result = [];
  orderedKeys.forEach((aisleName) => {
    if (byAisle[aisleName] && byAisle[aisleName].length > 0) {
      result.push({
        aisle: aisleName,
        mode: 'combined',
        items: byAisle[aisleName]
      });
    }
  });
  return result;
}

function buildByRecipeAisles(weekId = state.week) {
  const { customItems, mealOccurrences, backupItem } = collectWeekRawGroceryOccurrences(weekId);
  const result = [];

  if (customItems.length > 0) {
    result.push({
      aisle: 'Added by Us',
      mode: 'flat',
      items: customItems
    });
  }

  const aisleRecipeMap = {};
  mealOccurrences.forEach((occ) => {
    if (!aisleRecipeMap[occ.aisle]) aisleRecipeMap[occ.aisle] = new Map();
    const rMap = aisleRecipeMap[occ.aisle];
    const rKey = `d${occ.dayIdx}_${occ.mealId}`;
    if (!rMap.has(rKey)) {
      rMap.set(rKey, {
        dayIdx: occ.dayIdx,
        dayDateLabel: occ.dayDateShort.toUpperCase(),
        mealId: occ.mealId,
        mealTitle: occ.mealTitle,
        items: []
      });
    }
    rMap.get(rKey).items.push({
      id: occ.occId,
      subIds: [occ.occId],
      legacyIds: [occ.legacyId],
      name: occ.name,
      days: occ.isAdjusted ? 'Adjusted' : '',
      isCustom: false
    });
  });

  AISLE_DISPLAY_ORDER.forEach((aisleName) => {
    if (aisleName === 'Added by Us' || aisleName === 'Emerson Backup Stash (Optional)') return;
    const rMap = aisleRecipeMap[aisleName];
    if (rMap && rMap.size > 0) {
      const recipeGroups = Array.from(rMap.values()).sort((a, b) => a.dayIdx - b.dayIdx);
      const flatItems = [];
      recipeGroups.forEach((rg) => rg.items.forEach((it) => flatItems.push(it)));
      result.push({
        aisle: aisleName,
        mode: 'by_recipe',
        recipeGroups,
        items: flatItems
      });
    }
  });

  if (backupItem) {
    result.push({
      aisle: 'Emerson Backup Stash (Optional)',
      mode: 'flat',
      items: [backupItem]
    });
  }

  return result;
}

// Backwards-compatible helper returning the active mode's aisle groups
function computeDynamicAisles() {
  return state.groceryDisplayMode === 'by_recipe'
    ? buildByRecipeAisles(state.week)
    : buildCombinedAisles(state.week);
}

function createGroceryCheckRow(item) {
  const isChecked = isRowChecked(item);
  const parts = countRowCheckedParts(item);
  const isPartial = !isChecked && parts.done > 0 && parts.total > 1;

  const row = document.createElement('label');
  row.className = `check-row ${isChecked ? 'checked' : ''}`;

  const cb = document.createElement('input');
  cb.type = 'checkbox';
  cb.checked = isChecked;
  cb.onchange = () => {
    setRowCheckedState(item, cb.checked);
    scheduleCloudPush({ groceries: true });
    renderGroceries();
  };

  const textSpan = document.createElement('span');
  textSpan.className = 'check-text';
  textSpan.style.flex = '1';
  textSpan.innerHTML = `${escapeHtml(item.name)}${item.days ? `<span class="check-days">${escapeHtml(item.days)}</span>` : ''}${isPartial ? `<span class="partial-cart-pill">${parts.done}/${parts.total} in cart</span>` : ''}${item.breakdown ? `<span class="combined-breakdown">${escapeHtml(item.breakdown)}</span>` : ''}`;

  row.appendChild(cb);
  row.appendChild(textSpan);

  if (item.isCustom) {
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.textContent = '×';
    delBtn.title = 'Remove custom item';
    delBtn.style.cssText = 'border:none; background:transparent; color:var(--ink-muted); font-size:1.05rem; cursor:pointer; padding:0 4px; line-height:1;';
    delBtn.onclick = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      removeCustomItem(item.id);
    };
    row.appendChild(delBtn);
  }

  return row;
}

function renderGroceries() {
  ensureValidActiveWeek();
  const wk = getAllWeeksMap()[state.week] || buildWeekDefinition(state.week);
  const isByRecipe = state.groceryDisplayMode === 'by_recipe';

  document.getElementById('grocery-kicker').textContent = `${wk.fullContextLabel} · Auto-Synced to Your 7 Active Dinners`;

  const combBtn = document.getElementById('gmode-combined-btn');
  const recBtn = document.getElementById('gmode-recipe-btn');
  const modeDesc = document.getElementById('grocery-mode-desc');
  if (combBtn && recBtn) {
    combBtn.classList.toggle('active', !isByRecipe);
    combBtn.setAttribute('aria-selected', String(!isByRecipe));
    recBtn.classList.toggle('active', isByRecipe);
    recBtn.setAttribute('aria-selected', String(isByRecipe));
  }

  const combinedAisles = buildCombinedAisles(state.week);
  const byRecipeAisles = buildByRecipeAisles(state.week);
  let mergedSavings = 0;
  combinedAisles.forEach((g) => g.items.forEach((it) => {
    if ((it.occurrenceCount || 1) > 1) mergedSavings += 1;
  }));

  if (modeDesc) {
    modeDesc.textContent = isByRecipe
      ? 'Showing separate ingredients grouped by recipe inside each aisle category'
      : (mergedSavings > 0
        ? `Weekly ingredients combined & totaled (${mergedSavings} shared staples merged across recipes)`
        : 'Weekly ingredients combined & totaled across all active dinners');
  }

  const aisles = isByRecipe ? byRecipeAisles : combinedAisles;
  const container = document.getElementById('aisle-grid');
  container.innerHTML = '';

  let total = 0;
  let checkedCount = 0;

  aisles.forEach((group) => {
    const card = document.createElement('div');
    card.className = 'aisle-card';

    const groupChecked = group.items.filter((i) => isRowChecked(i)).length;
    total += group.items.length;
    checkedCount += groupChecked;

    if (group.mode === 'by_recipe' && group.recipeGroups) {
      card.innerHTML = `
        <h3 class="aisle-title">
          <span>${escapeHtml(group.aisle)}</span>
          <span class="aisle-count">${groupChecked}/${group.items.length}</span>
        </h3>
        <div class="recipe-group-list"></div>
      `;
      const rgContainer = card.querySelector('.recipe-group-list');
      group.recipeGroups.forEach((rg) => {
        const block = document.createElement('div');
        block.className = 'recipe-group-block';
        block.innerHTML = `
          <div class="recipe-group-header">
            <span class="recipe-group-title">${escapeHtml(rg.mealTitle)}</span>
            <span class="recipe-group-day">${escapeHtml(rg.dayDateLabel)}</span>
          </div>
          <div class="check-list"></div>
        `;
        const listEl = block.querySelector('.check-list');
        rg.items.forEach((item) => listEl.appendChild(createGroceryCheckRow(item)));
        rgContainer.appendChild(block);
      });
    } else {
      card.innerHTML = `
        <h3 class="aisle-title">
          <span>${escapeHtml(group.aisle)}</span>
          <span class="aisle-count">${groupChecked}/${group.items.length}</span>
        </h3>
        <div class="check-list"></div>
      `;
      const listEl = card.querySelector('.check-list');
      group.items.forEach((item) => listEl.appendChild(createGroceryCheckRow(item)));
    }

    container.appendChild(card);
  });

  const remaining = total - checkedCount;
  const pct = total ? Math.round((checkedCount / total) * 100) : 0;
  document.getElementById('progress-fill').style.width = `${pct}%`;
  document.getElementById('progress-label').textContent = `${checkedCount} of ${total} in cart`;
  document.getElementById('desktop-grocery-count').textContent = remaining;
  document.getElementById('mobile-grocery-count').textContent = remaining;
  document.getElementById('pantry-pills').innerHTML = PANTRY_STAPLES.map((p) => `<span class="pantry-pill">${escapeHtml(p)}</span>`).join('');
}

function addCustomItem(e) {
  e.preventDefault();
  const input = document.getElementById('custom-item-input');
  const val = input.value.trim();
  if (!val) return;
  if (!state.customItems[state.week]) state.customItems[state.week] = [];
  state.customItems[state.week].push({
    id: `${state.week}_x${Date.now().toString(36)}`,
    name: val
  });
  input.value = '';
  scheduleCloudPush({ groceries: true });
  renderGroceries();
  showToast(`Added "${val}"`);
}

function removeCustomItem(itemId) {
  if (!state.customItems[state.week]) return;
  state.customItems[state.week] = state.customItems[state.week].filter((i) => i.id !== itemId);
  state.checked.delete(itemId);
  scheduleCloudPush({ groceries: true });
  renderGroceries();
  showToast('Removed custom item');
}

function uncheckAll() {
  buildCombinedAisles(state.week).forEach((g) => g.items.forEach((item) => setRowCheckedState(item, false)));
  scheduleCloudPush({ groceries: true });
  renderGroceries();
  showToast('Reset cart checkmarks');
}

/* ---------- Ratings & Recipe Vault View ---------- */

function updateReviewCounts() {
  const all = Object.values(getAllRecipesMap()).filter((m) => m.id !== 'v_eatout');
  const count = all.filter((m) => hasReviewContent(getReview(m.id))).length;
  document.getElementById('desktop-review-count').textContent = count;
  document.getElementById('mobile-review-count').textContent = count;
  const kickerEl = document.getElementById('cookbook-total-kicker');
  if (kickerEl) {
    kickerEl.textContent = `In-App Cookbook · ${all.length} Complete 4-Serving Recipes`;
  }
}

function setVaultFilter(filterId) {
  state.vaultFilter = filterId;
  renderReviewsView();
}

function setVaultSearch(query) {
  state.vaultSearch = String(query || '');
  renderReviewsView();
}

function renderReviewsView() {
  const all = Object.values(getAllRecipesMap()).filter((m) => m.id !== 'v_eatout');
  const reviewedCount = all.filter((m) => hasReviewContent(getReview(m.id))).length;
  document.getElementById('reviews-count-label').textContent = `${reviewedCount} of ${all.length} recipes rated`;
  const kickerEl = document.getElementById('cookbook-total-kicker');
  if (kickerEl) {
    kickerEl.textContent = `In-App Cookbook · ${all.length} Complete 4-Serving Recipes`;
  }

  const aiCount = all.filter((m) => m.source === 'Chef AI' || m.source === 'Custom').length;
  const filterBar = document.getElementById('vault-filter-bar');
  if (filterBar) {
    const vf = state.vaultFilter || 'all';
    const pills = [
      { id: 'all', label: `All (${all.length})` },
      { id: 'ai', label: `Chef AI & Custom (${aiCount})` },
      { id: 'vault', label: 'Swap Vault' },
      { id: 'rated', label: `Rated (${reviewedCount})` },
      { id: 'quick', label: 'Quick ≤25m' },
      { id: 'oven', label: 'Oven' },
      { id: 'slow', label: 'Slow Cooker' }
    ];
    filterBar.innerHTML = pills.map((p) => `
      <button type="button" class="filter-chip ${vf === p.id ? 'active' : ''}"
        onclick="setVaultFilter('${p.id}')">${escapeHtml(p.label)}</button>
    `).join('');
  }

  const q = (state.vaultSearch || '').trim().toLowerCase();
  const vf = state.vaultFilter || 'all';
  const filtered = all.filter((m) => {
    if (vf === 'ai' && m.source !== 'Chef AI' && m.source !== 'Custom') return false;
    if (vf === 'vault' && m.source !== 'Swap Vault') return false;
    if (vf === 'rated' && !hasReviewContent(getReview(m.id))) return false;
    if ((vf === 'quick' || vf === 'oven' || vf === 'slow') && m.category !== vf) return false;
    if (q) {
      const hay = `${m.title} ${m.blurb || ''} ${(m.ingredients || []).join(' ')} ${m.source || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const container = document.getElementById('review-cards');
  container.innerHTML = '';

  if (!filtered.length) {
    container.innerHTML = `<div class="feed-card" style="grid-column:1/-1; color:var(--ink-muted); font-size:0.9rem;">No recipes match this filter — tap "All" or generate a new Low-FODMAP recipe with Chef AI!</div>`;
    return;
  }

  // Show Chef AI / Custom and rated first, then Swap Vault, then Week 2 / Week 1
  const sorted = [...filtered].sort((a, b) => {
    const ha = hasReviewContent(getReview(a.id)) ? 1 : 0;
    const hb = hasReviewContent(getReview(b.id)) ? 1 : 0;
    if (hb !== ha) return hb - ha;
    const sRank = (s) => (s === 'Chef AI' || s === 'Custom') ? 2 : (s === 'Swap Vault' ? 1 : 0);
    if (sRank(b.source) !== sRank(a.source)) return sRank(b.source) - sRank(a.source);
    return (getReview(b.id).stars || 0) - (getReview(a.id).stars || 0);
  });

  const activeSlots = getActiveSlots();
  const wkObj = getAllWeeksMap()[state.week] || buildWeekDefinition(state.week);
  const wkLabel = wkObj.label;

  sorted.forEach((m) => {
    const r = getReview(m.id);
    const slotIdx = activeSlots.indexOf(m.id);
    const card = document.createElement('div');
    card.className = 'review-card';
    card.onclick = () => openRecipe(m.id, null);

    const starsStr = r.stars ? '★'.repeat(r.stars) + '☆'.repeat(5 - r.stars) : 'Tap to rate ☆';
    card.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <span style="font-size:0.72rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--terracotta); font-weight:700;">
          ${escapeHtml(m.source)} · ${escapeHtml(m.pace)}${m.nutrition ? ` · ${m.nutrition.calories} cal` : ''}
        </span>
        <span style="font-size:0.84rem; color:${r.stars ? 'var(--terracotta)' : 'var(--ink-muted)'}; font-weight:600;">
          ${starsStr}
        </span>
      </div>
      <div style="font-family:var(--font-serif); font-size:1.08rem; font-weight:500;">${escapeHtml(m.title)}</div>
      ${slotIdx !== -1 ? `
        <div><span class="dietary-note" style="background:var(--terracotta-soft); color:var(--terracotta); font-weight:700;">On ${escapeHtml(wkLabel)}: ${escapeHtml(formatDayWithDate(state.week, slotIdx, true))}</span></div>
      ` : ''}
      ${(r.verdict || r.emerson) ? `
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          ${r.verdict ? `<span class="dietary-note" style="background:var(--surface-warm); color:var(--ink);">${escapeHtml(r.verdict)}</span>` : ''}
          ${r.emerson ? `<span class="dietary-note">${escapeHtml(r.emerson)}</span>` : ''}
        </div>
      ` : ''}
      <div style="font-size:0.83rem; color:var(--ink-secondary);">
        ${r.notes && r.notes.trim() ? escapeHtml(r.notes.trim()) : 'Tap for full 4-serving recipe, nutrition, rating, or to put on menu →'}
      </div>
    `;
    container.appendChild(card);
  });
}

/* ---------- Chef AI Feedback Hub & Cloud Sync Modal ---------- */

function setFeedbackAuthor(author) {
  state.feedbackAuthor = author;
  document.querySelectorAll('#author-pills .verdict-chip').forEach((b) => {
    b.classList.toggle('active', b.dataset.author === author);
  });
}

function prefillPrompt(prefix) {
  const input = document.getElementById('ai-feedback-input');
  input.value = prefix;
  input.focus();
}

function submitFeedback(e) {
  e.preventDefault();
  const input = document.getElementById('ai-feedback-input');
  const text = input.value.trim();
  if (!text) return;

  const wkObj = getAllWeeksMap()[state.week] || buildWeekDefinition(state.week);
  const item = {
    ts: new Date().toISOString(),
    author: state.feedbackAuthor,
    context: `${wkObj.label} (${state.week})`,
    text,
    status: state.syncOnline ? 'Queued for Cloud Chef AI' : 'Saved Locally'
  };

  state.feedback.unshift(item);
  input.value = '';
  pushFeedbackOnlyToCloud(item);
  renderAll();
  showToast('Sent to Chef AI! Menu & recipe updates will appear in ~15 seconds.');
}

function renderAIView() {
  if (state.aiOverrides && state.aiOverrides.chefBanner) {
    document.getElementById('chef-banner-text').textContent = state.aiOverrides.chefBanner;
  }

  const pending = hasPendingAIRequests();
  document.getElementById('ai-sync-hint').innerHTML = pending
    ? `<strong style="color:var(--terracotta);">⏳ Chef AI is generating your custom Low-FODMAP recipe (~15s)…</strong> &nbsp;<button type="button" class="btn-secondary" style="padding:3px 10px; font-size:0.74rem;" onclick="pullFromCloud(false)">↻ Check Now</button>`
    : (state.syncOnline
      ? '● Live Cloud Sync active — Chef AI generates new recipes automatically in ~15 seconds!'
      : 'Saved on device · Connect Cloud Sync (or tap Copy Snapshot) to share with Chef AI.');

  const feed = document.getElementById('feedback-feed');
  if (!state.feedback.length) {
    feed.innerHTML = `<div class="feed-card" style="color:var(--ink-muted); font-size:0.88rem;">No notes queued yet — drop a quick note above anytime during the week!</div>`;
    return;
  }

  feed.innerHTML = state.feedback.map((f) => {
    const st = String(f.status || 'Saved');
    const isDone = st.startsWith('✓');
    const cleanText = String(f.text || '').replace(/^\[NEW_RECIPE[^\]]*\]\s*/i, '');
    const statusBadge = isDone
      ? `<span style="color:#2d6a4f; font-weight:700;">${escapeHtml(st)}</span>`
      : `<span style="color:var(--terracotta); font-weight:600;">⏳ Generating recipe (~15s)…</span>`;
    return `
    <div class="feed-card">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; font-size:0.75rem; color:var(--ink-muted);">
        <span><strong style="color:var(--terracotta);">${escapeHtml(f.author || 'Family')}</strong> · ${escapeHtml(f.context || '')}</span>
        ${statusBadge}
      </div>
      <div style="font-size:0.9rem; color:var(--ink);">${escapeHtml(cleanText)}</div>
    </div>
  `;
  }).join('');
}

async function copyFullSnapshotForAI() {
  const wk = getAllWeeksMap()[state.week] || buildWeekDefinition(state.week);
  const slots = getActiveSlots();
  const lines = [`THE FAMILY TABLE — SNAPSHOT FOR CHEF AI (${wk.fullContextLabel})`, ''];

  lines.push('ACTIVE 7-DAY LINEUP (INCLUDING SWAPS):');
  slots.forEach((id, idx) => {
    const m = getRecipe(id);
    const wasSwapped = wk.defaultSlots && wk.defaultSlots[idx] !== id;
    lines.push(`• ${formatDayWithDate(state.week, idx, true)}: ${m.title}${wasSwapped ? ' [SWAPPED IN]' : ''}`);
  });
  lines.push('');

  const all = Object.values(getAllRecipesMap());
  const rated = all.filter((m) => hasReviewContent(getReview(m.id)));
  if (rated.length) {
    lines.push('FAMILY RATINGS & DISH NOTES:');
    rated.forEach((m) => {
      const r = getReview(m.id);
      const tags = [r.stars ? `${r.stars}/5★` : '', r.verdict, r.emerson].filter(Boolean).join(' | ');
      lines.push(`• ${m.title}${tags ? ` [${tags}]` : ''}${r.notes ? ` — "${r.notes.trim()}"` : ''}`);
    });
    lines.push('');
  }

  if (state.feedback.length) {
    lines.push('FEEDBACK & REQUESTS FOR CHEF AI:');
    state.feedback.forEach((f) => {
      lines.push(`• [${f.author}]: ${f.text}`);
    });
  }

  await copyText(lines.join('\n').trim(), 'Snapshot copied! Paste into chat for Chef AI.');
}

/* ---------- Cloud Sync Modal ---------- */

function openSyncModal() {
  const drawer = document.getElementById('sync-drawer-content');
  drawer.innerHTML = `
    <div class="drawer-body" style="padding-top:24px;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
        <div>
          <div class="kicker">Two-Way iPhone + Chef AI Sync</div>
          <h2 class="drawer-title" style="font-size:1.45rem;">Invisible Cloud Sync</h2>
          <p style="margin:6px 0 0; font-size:0.86rem; color:var(--ink-secondary);">
            Keep both iPhones and your Chef AI synced in real time behind the scenes — you never have to open or look at a spreadsheet.
          </p>
        </div>
        <button type="button" class="btn-secondary" style="padding:6px 12px;" onclick="closeSyncModal()">Close</button>
      </div>

      <div class="drawer-block">
        <h4>Paste Your Sync Web App URL</h4>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;">
          <input id="sync-url-input" class="add-item-input" style="border-radius:8px;" type="url"
            placeholder="https://script.google.com/macros/s/.../exec"
            value="${escapeHtml(state.syncUrl)}" />
          <button type="button" class="btn-primary" onclick="saveSyncUrl()">Connect</button>
        </div>
        ${state.syncUrl ? `
          <div style="display:flex; gap:8px; margin-top:10px;">
            <button type="button" class="btn-secondary" style="font-size:0.78rem; padding:6px 12px;" onclick="pullFromCloud(false)">↻ Sync Now</button>
            <button type="button" class="btn-secondary" style="font-size:0.78rem; padding:6px 12px;" onclick="disconnectSyncUrl()">Disconnect</button>
          </div>
        ` : ''}
      </div>

      <details class="drawer-block">
        <summary style="cursor:pointer; font-weight:600; font-size:0.86rem;">One-time 60-second setup instructions (if you don’t have a URL yet)</summary>
        <ol style="font-size:0.83rem; color:var(--ink-secondary); padding-left:18px; margin:10px 0; display:grid; gap:6px;">
          <li>Open <strong>https://script.new</strong> on your computer (signed into your Google account).</li>
          <li>Click <strong>Copy Bridge Code</strong> below, paste it in (replacing everything), and save.</li>
          <li>Click <strong>Deploy → New deployment → Web app</strong> (Execute as: <em>Me</em> · Who has access: <em>Anyone</em>).</li>
          <li>Paste the <code>https://script.google.com/macros/s/.../exec</code> URL above (or send it in chat so I bake it into your app permanently!).</li>
        </ol>
        <button type="button" class="btn-secondary" style="font-size:0.78rem; padding:6px 12px;" onclick="copyBridgeScript()">Copy Bridge Code</button>
      </details>
    </div>
  `;
  document.getElementById('sync-backdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeSyncModal() {
  document.getElementById('sync-backdrop').classList.remove('open');
  document.body.style.overflow = '';
}

function saveSyncUrl() {
  const val = document.getElementById('sync-url-input').value.trim();
  state.syncUrl = val;
  try { localStorage.setItem(SYNC_URL_KEY, val); } catch (e) {}
  closeSyncModal();
  if (val) {
    pushToCloud();
    setTimeout(() => pullFromCloud(false), 600);
  }
  updateSyncBadge();
}

function disconnectSyncUrl() {
  state.syncUrl = '';
  state.syncOnline = false;
  try { localStorage.removeItem(SYNC_URL_KEY); } catch (e) {}
  updateSyncBadge();
  closeSyncModal();
  showToast('Disconnected Cloud Sync');
}

async function copyBridgeScript() {
  const code = `const SPREADSHEET_ID = '12pdPGVo0evNCrMWFACUP4b-bVmSLZ-L6zKHobG3Evr8';
function ensureSheet_(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); if (headers) sh.getRange(1,1,1,headers.length).setValues([headers]); }
  return sh;
}
function jsonOut_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
function doGet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const rows = ensureSheet_(ss, 'App_Sync').getRange('A1:B4').getValues();
  const map = {}; rows.forEach(function(r){ if (r[0]) map[r[0]] = r[1]; });
  const inb = ensureSheet_(ss, 'AI_Inbox', ['Timestamp','From','Dish / Week','Feedback or Request for AI','Status']);
  const lr = inb.getLastRow();
  const inbox = lr > 1 ? inb.getRange(2,1,lr-1,5).getValues().map(function(r){ return {ts:r[0],author:r[1],context:r[2],text:r[3],status:r[4]||'Queued'}; }) : [];
  return jsonOut_({ ok:true, state: map.active_state_json ? JSON.parse(map.active_state_json) : null, reviews: map.reviews_json ? JSON.parse(map.reviews_json) : {}, aiOverrides: map.ai_overrides_json ? JSON.parse(map.ai_overrides_json) : {}, inbox: inbox });
}
function doPost(e) {
  const p = JSON.parse(e.postData.contents), ss = SpreadsheetApp.openById(SPREADSHEET_ID), sh = ensureSheet_(ss, 'App_Sync'), now = new Date().toISOString();
  if (p.state) sh.getRange('A1:B1').setValues([['active_state_json', JSON.stringify(p.state)]]);
  if (p.reviews) sh.getRange('A2:B2').setValues([['reviews_json', JSON.stringify(p.reviews)]]);
  sh.getRange('A4:B4').setValues([['last_updated', now]]);
  if (p.newFeedback) ensureSheet_(ss, 'AI_Inbox', ['Timestamp','From','Dish / Week','Feedback or Request for AI','Status']).appendRow([now, p.newFeedback.author||'Family', p.newFeedback.context||'General', p.newFeedback.text||'', 'Queued for AI']);
  return jsonOut_({ ok:true, lastUpdated: now });
}`;
  await copyText(code, 'Bridge code copied! Paste into script.new');
}

/* ---------- Create New Recipe on the Fly (Chef AI + Instant Manual) ---------- */

function openCreateRecipeModal(targetDayIdx = null, mode = null) {
  if (mode) state.createMode = mode;
  const activeMode = state.createMode || 'ai';
  const dayOptions = [
    `<option value="vault" ${targetDayIdx === null ? 'selected' : ''}>Save to Swap Vault Only</option>`,
    ...DAYS_OF_WEEK.map((_, idx) => `<option value="${idx}" ${targetDayIdx === idx ? 'selected' : ''}>Put on ${escapeHtml(formatDayWithDate(state.week, idx, false))}</option>`)
  ].join('');

  const photoChoices = [
    { key: 'v_deep_dish_pizza', label: 'Thick-Crust / Deep-Dish Pizza' },
    { key: 'v_pizzas', label: 'Crispy Thin-Crust Pizza' },
    { key: 'v_mac_cheese', label: 'Creamy Cheddar Mac & Cheese' },
    { key: 'v_smash_burgers', label: 'Burgers & Crispy Fries' },
    { key: 'v_steakbites', label: 'Steak & Potatoes' },
    { key: 'sun', label: 'Roast Chicken' },
    { key: 'v_tenders', label: 'Crispy Chicken' },
    { key: 'w2_sun', label: 'Pork & Green Beans' },
    { key: 'w2_mon', label: 'Rice Bowl / Stir-Fry' },
    { key: 'thu', label: 'Pasta & Greens' },
    { key: 'wed', label: 'Tacos / Fajitas' },
    { key: 'v_weddingsoup', label: 'Cozy Soup / Stew' },
    { key: 'mon', label: 'Shrimp / Scampi' }
  ];

  const drawer = document.getElementById('create-drawer-content');
  drawer.innerHTML = `
    <div class="drawer-body" style="padding-top:24px;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
        <div>
          <div class="kicker">Custom Family Kitchen</div>
          <h2 class="drawer-title" style="font-size:1.45rem;">New Recipe on the Fly</h2>
          <p style="margin:5px 0 0; font-size:0.84rem; color:var(--ink-secondary);">
            Have Chef AI generate a complete 4-serving US Imperial recipe (~15s), or quick-add your own meal instantly.
          </p>
        </div>
        <button type="button" class="btn-secondary" style="padding:6px 12px;" onclick="closeCreateRecipeModal()">Close</button>
      </div>

      <div class="week-tabs" style="align-self:flex-start;">
        <button type="button" class="week-tab ${activeMode === 'ai' ? 'active' : ''}"
          onclick="openCreateRecipeModal(${targetDayIdx === null ? 'null' : targetDayIdx}, 'ai')">✦ Generate with Chef AI</button>
        <button type="button" class="week-tab ${activeMode === 'manual' ? 'active' : ''}"
          onclick="openCreateRecipeModal(${targetDayIdx === null ? 'null' : targetDayIdx}, 'manual')">✎ Quick Add Now (Instant)</button>
      </div>

      ${activeMode === 'ai' ? `
        <form class="drawer-block" style="display:flex; flex-direction:column; gap:12px;" onsubmit="submitAIRecipeOnTheFly(event)">
          <div>
            <h4 style="margin-bottom:6px;">What do you want to make?</h4>
            <textarea id="fly-ai-prompt" class="notes-textarea" required
              placeholder="e.g., 'Thick-crust Chicago-style deep-dish pizza' or 'Creamy aged-cheddar mac &amp; cheese with seared chicken' or 'Slow-cooker maple-Dijon pulled pork sandwiches'"></textarea>
          </div>
          <div class="form-grid-2">
            <div>
              <h4 style="margin-bottom:6px;">Where to put it</h4>
              <select id="fly-ai-day" class="form-select">${dayOptions}</select>
            </div>
            <div>
              <h4 style="margin-bottom:6px;">Cooking style</h4>
              <select id="fly-ai-pace" class="form-select">
                <option value="quick">Quick ≤25m / Skillet</option>
                <option value="oven">Oven / Sheet-Pan (≤45m prep)</option>
                <option value="slow">Slow Cooker</option>
              </select>
            </div>
          </div>
          <div style="font-size:0.78rem; color:var(--ink-muted);">
            Chef AI generates 4 servings in US Imperial units with step-by-step instructions, nutrition facts, and strict Low-FODMAP compliance (no onion/garlic cloves/celery/peas, zero spice, hard aged cheeses &amp; butter only).
          </div>
          <div style="display:flex; justify-content:flex-end; gap:8px;">
            <button type="submit" class="btn-primary">✦ Generate Low-FODMAP Recipe</button>
          </div>
        </form>
      ` : `
        <form class="drawer-block" style="display:flex; flex-direction:column; gap:12px;" onsubmit="submitQuickManualRecipe(event)">
          <div>
            <h4 style="margin-bottom:6px;">Dinner Title</h4>
            <input id="fly-manual-title" class="add-item-input" style="width:100%; border-radius:8px;" type="text" required
              placeholder="e.g., Grilled Ribeye, Baked Potatoes &amp; Steamed Broccoli" />
          </div>
          <div class="form-grid-2">
            <div>
              <h4 style="margin-bottom:6px;">Where to put it</h4>
              <select id="fly-manual-day" class="form-select">${dayOptions}</select>
            </div>
            <div>
              <h4 style="margin-bottom:6px;">Pace</h4>
              <select id="fly-manual-pace" class="form-select">
                <option value="quick">Quick ≤25m</option>
                <option value="oven">Oven / Sheet-Pan</option>
                <option value="slow">Slow Cooker</option>
              </select>
            </div>
          </div>
          <div class="form-grid-2">
            <div>
              <h4 style="margin-bottom:6px;">Photo Style</h4>
              <select id="fly-manual-img" class="form-select">
                ${photoChoices.map((p) => `<option value="${p.key}">${p.label}</option>`).join('')}
              </select>
            </div>
            <div>
              <h4 style="margin-bottom:6px;">Emerson Status</h4>
              <select id="fly-manual-emerson" class="form-select">
                <option value="hit">Emerson Favorite (Eats It)</option>
                <option value="backup">Easy Backup Night OK</option>
              </select>
            </div>
          </div>
          <div>
            <h4 style="margin-bottom:6px;">Ingredients &amp; Groceries (US Imperial, one per line or comma-separated)</h4>
            <textarea id="fly-manual-groceries" class="notes-textarea"
              placeholder="e.g., 1.5 lb ribeye steaks, 2 lb russet potatoes, 12 oz broccoli florets, 3 tbsp salted butter"></textarea>
          </div>
          <div>
            <h4 style="margin-bottom:6px;">Cooking Instructions / Notes (optional, one step per line)</h4>
            <textarea id="fly-manual-notes" class="notes-textarea" style="min-height:68px;"
              placeholder="e.g., Season steaks with kosher salt, black pepper &amp; garlic powder; sear in butter 4 mins per side and serve with baked potatoes."></textarea>
          </div>
          <div style="display:flex; justify-content:flex-end; gap:8px;">
            <button type="submit" class="btn-primary">Save &amp; Update Groceries Now</button>
          </div>
        </form>
      `}
    </div>
  `;

  document.getElementById('create-backdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCreateRecipeModal() {
  document.getElementById('create-backdrop').classList.remove('open');
  document.body.style.overflow = '';
}

function guessAisleForIngredient(rawName) {
  const s = String(rawName || '').toLowerCase();
  if (/(chicken|beef|steak|sirloin|ribeye|pork|turkey|shrimp|sausage|pepperoni|bacon|meat)/.test(s)) return 'Meat & Seafood';
  if (/(butter|parmesan|pecorino|cheddar|cheese|egg)/.test(s)) return 'Dairy & Eggs (Hard Cheese & Butter)';
  if (/(potato|broccoli|spinach|carrot|lettuce|romaine|bean|pepper|lemon|lime|orange|scallion|ginger|cabbage|slaw|herb)/.test(s)) return 'Produce';
  return 'Pantry, Pasta & Grains';
}

function submitQuickManualRecipe(e) {
  e.preventDefault();
  const title = document.getElementById('fly-manual-title').value.trim();
  if (!title) return;
  const dayVal = document.getElementById('fly-manual-day').value;
  const category = document.getElementById('fly-manual-pace').value;
  const imgKey = document.getElementById('fly-manual-img').value;
  const isBackup = document.getElementById('fly-manual-emerson').value === 'backup';
  const rawGroc = document.getElementById('fly-manual-groceries').value;
  const notes = document.getElementById('fly-manual-notes').value.trim();

  const paceLabels = { quick: 'Quick ≤25m', oven: 'Oven · ≤45m', slow: 'Slow Cooker' };
  const grocItems = rawGroc
    .split(/[\n,]+/)
    .map((x) => x.trim())
    .filter(Boolean)
    .map((name) => ({ aisle: guessAisleForIngredient(name), name }));

  const customSteps = notes
    ? notes.split(/\n+/).map((s) => s.trim()).filter(Boolean)
    : ['Prep ingredients in US Imperial portions (4 servings), season with kosher salt, black pepper, and garlic powder, and cook until golden and tender.'];

  const id = 'user_' + Date.now().toString(36);
  const newRecipe = {
    id,
    source: 'Custom',
    servings: 4,
    prepTime: '15 mins',
    cookTime: category === 'slow' ? '4–6 hrs' : '20 mins',
    imgKey,
    pace: paceLabels[category] || 'Custom',
    category,
    time: category === 'slow' ? '15m AM · Slow Cook' : '15m prep · 20m cook',
    title,
    blurb: customSteps[0] || 'Custom 4-serving family dinner added on the fly — Low-FODMAP & synced to your Grocery List.',
    sourceName: 'Family Custom Recipe (4 Servings)',
    sourceUrl: '',
    repurposeBadge: 'Custom · 4 Servings',
    repurposeNote: notes || 'Custom 4-serving recipe added on the fly.',
    nutrition: { calories: 540, protein: '36g', carbs: '42g', fat: '22g', saturatedFat: '8g', fiber: '4g', sodium: '620mg' },
    swaps: ['Seasoned with Low-FODMAP pantry staples (garlic powder, onion powder, scallion greens, butter, or hard aged cheeses — zero onion/garlic cloves/spice).'],
    ingredients: grocItems.length ? grocItems.map((g) => g.name) : ['4 servings — see household pantry & fridge staples'],
    steps: customSteps,
    groceries: grocItems,
    emerson: isBackup ? 'Easy backup option OK tonight.' : 'Family & Emerson friendly — keep components separate on plate.',
    emersonShort: isBackup ? 'Easy Backup OK' : 'Emerson Friendly',
    emersonBackup: isBackup
  };

  state.userMeals[id] = newRecipe;
  let changedWeek = null;
  if (dayVal !== 'vault') {
    const dayIdx = parseInt(dayVal, 10);
    const slots = [...getActiveSlots()];
    slots[dayIdx] = id;
    state.slots[state.week] = slots;
    changedWeek = state.week;
  }

  closeCreateRecipeModal();
  scheduleCloudPush({ slotWeek: changedWeek, userMeals: true });
  renderAll();
  showToast(dayVal !== 'vault'
    ? `Added "${title}" to ${formatDayWithDate(state.week, parseInt(dayVal, 10), true)} & updated Groceries!`
    : `Saved "${title}" to your Swap Vault!`);
}

function submitAIRecipeOnTheFly(e) {
  e.preventDefault();
  const promptText = document.getElementById('fly-ai-prompt').value.trim();
  if (!promptText) return;
  const dayVal = document.getElementById('fly-ai-day').value;
  const paceVal = document.getElementById('fly-ai-pace').value;
  const wkObj = getAllWeeksMap()[state.week] || buildWeekDefinition(state.week);
  const wkLabel = wkObj.label;
  const targetDesc = dayVal === 'vault'
    ? 'save into Swap Vault'
    : `put on ${formatDayWithDate(state.week, parseInt(dayVal, 10), false)} of week ${state.week} (day index ${dayVal})`;

  const structuredText = `[NEW_RECIPE week=${state.week} day=${dayVal} pace=${paceVal}] Create a brand-new Low-FODMAP recipe on the fly (${paceVal}) and ${targetDesc}: ${promptText}`;
  const item = {
    ts: new Date().toISOString(),
    author: state.feedbackAuthor,
    context: `${wkLabel} (${state.week}) · New Recipe`,
    text: structuredText,
    status: 'Queued for Cloud Chef AI'
  };

  state.feedback.unshift(item);
  closeCreateRecipeModal();
  pushFeedbackOnlyToCloud(item);
  renderAll();
  showToast(`Chef AI is generating "${promptText}" (~15s) — will appear automatically!`);
}

/* ---------- Share Link (Includes Swaps, Groceries, Custom Recipes, Ratings & Sync URL!) ---------- */

function buildSyncUrl() {
  const compactReviews = {};
  Object.entries(state.reviews).forEach(([k, v]) => {
    if (hasReviewContent(v)) compactReviews[k] = v;
  });
  const payload = {
    w: state.week,
    gmode: state.groceryDisplayMode,
    s: state.slots,
    c: Array.from(state.checked),
    x: state.customItems,
    m: Object.keys(state.userMeals || {}).length ? state.userMeals : undefined,
    r: compactReviews,
    f: state.feedback.slice(0, 15),
    u: state.syncUrl || undefined
  };
  const encoded = btoa(encodeURIComponent(JSON.stringify(payload)));
  return `${window.location.href.split('#')[0]}#sync=${encoded}`;
}

async function shareWebsite() {
  if (window.location.protocol.startsWith('http')) {
    const url = buildSyncUrl();
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'The Family Table',
          text: 'Our dinner lineup, meal swaps, and grocery list!',
          url
        });
        return;
      } catch (e) {
        if (e.name === 'AbortError') return;
      }
    }
    await copyText(url, 'Synced app link copied! Text it to your wife’s iPhone.');
  } else {
    await copyFullSnapshotForAI();
  }
}

async function copyGroceryText() {
  const wk = getAllWeeksMap()[state.week] || buildWeekDefinition(state.week);
  const modeTag = state.groceryDisplayMode === 'by_recipe' ? 'BY RECIPE IN CATEGORY' : 'COMBINED WEEKLY TOTALS';
  const lines = [`THE FAMILY TABLE — GROCERIES (${wk.rangeLabel.toUpperCase()} · ${modeTag})`, ''];
  computeDynamicAisles().forEach((g) => {
    if (g.mode === 'by_recipe' && g.recipeGroups) {
      const groupLines = [];
      g.recipeGroups.forEach((rg) => {
        const rem = rg.items.filter((i) => !isRowChecked(i));
        if (rem.length) {
          groupLines.push(`  [${rg.dayDateLabel} — ${rg.mealTitle}]`);
          rem.forEach((i) => groupLines.push(`  • ${i.name}${i.days ? ` (${i.days})` : ''}`));
        }
      });
      if (groupLines.length) {
        lines.push(g.aisle.toUpperCase());
        lines.push(...groupLines);
        lines.push('');
      }
    } else {
      const rem = g.items.filter((i) => !isRowChecked(i));
      if (rem.length) {
        lines.push(g.aisle.toUpperCase());
        rem.forEach((i) => lines.push(`• ${i.name}${i.days ? ` (${i.days})` : ''}`));
        lines.push('');
      }
    }
  });
  await copyText(lines.join('\n').trim(), 'Grocery list copied!');
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(successMsg);
  }
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ---------- Init ---------- */

function renderAll() {
  renderWeekTabs();
  renderHeroAndBanner();
  renderMeals();
  renderGroceries();
  updateReviewCounts();
  if (state.view === 'reviews') renderReviewsView();
  if (state.view === 'ai') renderAIView();
}

document.addEventListener('DOMContentLoaded', () => {
  loadState();
  renderAll();

  ['recipe-backdrop', 'swap-backdrop', 'sync-backdrop', 'create-backdrop'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', (e) => {
      if (e.target === el) {
        closeRecipe();
        closeSwapModal();
        closeSyncModal();
        closeCreateRecipeModal();
      }
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeRecipe();
      closeSwapModal();
      closeSyncModal();
      closeCreateRecipeModal();
    }
  });

  // Auto-refresh when unlocking iPhone or switching back to the app (fast 6s poll while Chef AI is generating!)
  let lastAutoPullTs = Date.now();
  const safeAutoPull = (force = false) => {
    if (document.visibilityState === 'visible') {
      const anyModalOpen = ['recipe-backdrop', 'swap-backdrop', 'sync-backdrop', 'create-backdrop']
        .some((id) => {
          const el = document.getElementById(id);
          return el && el.classList.contains('open');
        });
      if (anyModalOpen) return;
      const intervalMs = hasPendingAIRequests() ? 6000 : 30000;
      if (force || Date.now() - lastAutoPullTs >= intervalMs) {
        lastAutoPullTs = Date.now();
        pullFromCloud(true);
      }
    }
  };
  document.addEventListener('visibilitychange', () => safeAutoPull(true));
  setInterval(() => safeAutoPull(false), 6000);
});
