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
  v_weddingsoup: 'images/v_weddingsoup.jpg'
};

const DAYS_OF_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DEFAULT_DAY_PACE = ['oven', 'quick', 'quick', 'slow', 'quick', 'quick', 'oven'];

/* ---------- Master Recipe Catalog (20 Dishes w/ Per-Recipe Grocery Items) ---------- */

const BASE_RECIPES = {
  // === WEEK 1 ORIGINALS ===
  w1_sun: {
    id: 'w1_sun', source: 'Week 1', imgKey: 'sun', pace: 'Oven · Anchor', category: 'oven', time: '20m prep · 60m oven',
    title: 'Crispy Parmesan Roast Chicken & Butter-Broth Mashed Potatoes',
    blurb: 'Golden, lemon-and-rosemary roasted whole chicken with caramelized carrots and silky milk-free mashed potatoes.',
    nytTitle: 'Crispy Parmesan Roast Chicken With Lemon — Melissa Clark',
    nytSearch: 'Crispy Parmesan Roast Chicken With Lemon Melissa Clark',
    repurposeBadge: 'Extra Chicken → Salads/Bowls',
    repurposeNote: 'Roast a 4.5–5 lb bird (or add 2 extra breasts) to have 2–3 cups of cold shredded chicken ready for a quick second dinner.',
    swaps: [
      'Omit optional red-pepper flakes for zero heat.',
      'Use 1–1½ tsp dried rosemary + ½ tsp garlic powder + ½ tsp onion powder in the salt rub.',
      'Mashed potatoes (hard cheese & butter only): mash Yukon Golds with salted butter, warm low-FODMAP chicken broth, and grated Parmesan.'
    ],
    ingredients: ['1 whole chicken (4.5–5 lb), patted dry', '1 lemon, zested and halved', '⅓ cup finely grated Parmesan (+ extra for potatoes)', '2 lb Yukon Gold potatoes + salted butter + chicken broth', '1 lb carrots, peeled and halved'],
    groceries: [
      { aisle: 'Meat & Seafood', name: 'Whole chicken (4.5–5 lb)' },
      { aisle: 'Produce', name: 'Yukon Gold potatoes (2 lb)' },
      { aisle: 'Produce', name: 'Lemon (1)' },
      { aisle: 'Produce', name: 'Carrots (1 lb — check house staples)' },
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Parmesan cheese wedge' },
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Salted butter (1 stick)' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Low-FODMAP chicken broth (1 carton)' }
    ],
    emerson: 'Huge family favorite — roast chicken, mashed potatoes, and roasted carrots served completely separate.',
    emersonShort: 'Emerson Favorite', emersonBackup: false
  },

  w1_mon: {
    id: 'w1_mon', source: 'Week 1', imgKey: 'mon', pace: 'Quick ≤25m', category: 'quick', time: '15m prep · 10m cook',
    title: 'Maple-Soy-Ginger Glazed Shrimp & Broccoli Bowls',
    blurb: 'Glossy sweet-savory jumbo shrimp and crisp bright green broccoli over fluffy steamed jasmine rice.',
    nytTitle: 'Honey Garlic Shrimp — NYT Cooking',
    nytSearch: 'Honey Garlic Shrimp',
    repurposeBadge: 'Double Rice → Fried Rice',
    repurposeNote: 'Cook a double batch of jasmine rice (~2 cups dry) if Fried Rice or Rice Bowls are later in the week.',
    swaps: [
      'Swap honey (high FODMAP) 1:1 for pure maple syrup or light brown sugar.',
      'Replace fresh garlic cloves with ½ tsp garlic powder + ¼ tsp onion powder whisked into the soy-ginger glaze.',
      'Skip crushed red pepper flakes and use scallion greens only.'
    ],
    ingredients: ['1 lb large raw shrimp, peeled & deveined', '1 large head broccoli, cut into florets', 'Jasmine rice', 'Soy sauce, maple syrup, fresh or ground ginger, scallion greens'],
    groceries: [
      { aisle: 'Meat & Seafood', name: 'Large raw shrimp, peeled & deveined (1 lb)' },
      { aisle: 'Produce', name: 'Broccoli (1 large head — check staples)' },
      { aisle: 'Produce', name: 'Scallions (1 bunch, green tops only)' },
      { aisle: 'Produce', name: 'Fresh ginger root (small knob, or use ground)' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Jasmine or long-grain white rice' }
    ],
    emerson: 'Easy Backup Night: If Emerson skips shrimp, serve chicken nuggets or a hot dog alongside plain white rice & broccoli.',
    emersonShort: 'Easy Backup OK', emersonBackup: true
  },

  w1_tue: {
    id: 'w1_tue', source: 'Week 1', imgKey: 'tue', pace: 'Quick · No-Cook', category: 'quick', time: '15m prep · No cook',
    title: 'California Chicken Cafe-Style Crunchy Asian Chicken Salad',
    blurb: 'Chilled shredded roast chicken tossed with crisp romaine, carrots, toasted almonds, crispy rice noodles, and amber ginger-sesame dressing.',
    nytTitle: 'Ginger-Sesame Chicken Salad — NYT Cooking',
    nytSearch: 'Ginger Sesame Chicken Salad',
    repurposeBadge: 'Uses Roast Chicken',
    dependsOn: { mealId: 'w1_sun', fallbackAisle: 'Meat & Seafood', fallbackName: 'Cooked shredded/rotisserie chicken breast (2–3 cups)' },
    repurposeNote: 'Uses Sunday’s chilled roast chicken (or cooked chicken breast if Sunday was swapped) — zero cooking required.',
    swaps: [
      'Dressing: whisk neutral oil, toasted sesame oil, rice vinegar, soy sauce, ginger, pinch of garlic powder, and 1 tsp maple syrup or brown sugar.',
      'Use scallion greens only; skip raw red onions and snow peas.'
    ],
    ingredients: ['2–3 cups chilled shredded roast chicken', '1–2 heads romaine or iceberg lettuce, chopped', '1 cup shredded carrots + sliced scallion greens', 'Toasted sliced almonds + crispy rice noodles or wonton strips'],
    groceries: [
      { aisle: 'Produce', name: 'Romaine or iceberg lettuce (2 heads — check staples)' },
      { aisle: 'Produce', name: 'Carrots (for shredding — check staples)' },
      { aisle: 'Produce', name: 'Scallions (green tops)' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Crispy rice noodles or wonton strips + sliced almonds' }
    ],
    emerson: 'Easy Backup Night: Deconstructed chicken + carrots + rice/chips, or an aged-cheddar quesadilla / chicken nuggets.',
    emersonShort: 'Easy Backup OK', emersonBackup: true
  },

  w1_wed: {
    id: 'w1_wed', source: 'Week 1', imgKey: 'wed', pace: 'Slow Cooker · Anchor', category: 'slow', time: '15m AM · 7–8h Low',
    title: 'Slow-Cooker Citrus-Herb Pork Carnitas Tacos',
    blurb: 'Melt-in-your-mouth citrus-braised pork shoulder crisped under the broiler and served with warm corn tortillas and sautéed green peppers.',
    nytTitle: 'Slow-Cooker Mojo Pork / Carnitas — NYT Cooking',
    nytSearch: 'Slow Cooker Carnitas Mojo Pork',
    repurposeBadge: 'Extra Pork → Fried Rice',
    repurposeNote: 'Cook a 3.5–4 lb pork shoulder and reserve ~2 cups of shredded pork for quick fried rice or quesadillas.',
    swaps: [
      'Skip fresh onion & garlic cloves — rub pork with cumin, dried oregano, garlic powder, onion powder, mild smoked paprika, salt, orange juice & lime juice.',
      'Toppings (hard cheese only): shredded aged sharp cheddar, lettuce, sautéed green bell peppers, scallion greens.'
    ],
    ingredients: ['3.5–4 lb boneless pork shoulder (pork butt)', '2 oranges + 2 limes (juiced)', '2 green bell peppers, thinly sliced', 'Corn tortillas, aged sharp cheddar, shredded lettuce'],
    groceries: [
      { aisle: 'Meat & Seafood', name: 'Boneless pork shoulder / butt (3.5–4 lb)' },
      { aisle: 'Produce', name: 'Oranges (2) & Limes (2)' },
      { aisle: 'Produce', name: 'Green bell peppers (2)' },
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Aged sharp cheddar (8 oz)' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Corn tortillas (1 pack)' }
    ],
    emerson: 'Taco night hit! Emerson builds his own plate with separate warm corn tortillas, crispy pork, shredded cheddar, and lettuce.',
    emersonShort: 'Emerson Favorite', emersonBackup: false
  },

  w1_thu: {
    id: 'w1_thu', source: 'Week 1', imgKey: 'thu', pace: '≤45m', category: 'quick', time: '15m prep · 20m cook',
    title: 'Spaghetti Cacio e Pepe with Seared Steak & Lemon Spinach',
    blurb: 'Silky Pecorino-and-butter pasta paired with thinly sliced medium-rare steak and bright wilted spinach.',
    nytTitle: 'Spaghetti Cacio e Pepe — Mark Bittman / Melissa Clark',
    nytSearch: 'Spaghetti Cacio e Pepe',
    repurposeBadge: 'Hard Cheese Only',
    repurposeNote: 'Naturally Low FODMAP and dairy-compliant (butter + aged Pecorino/Parmesan only).',
    swaps: [
      'Works great with gluten-free or regular spaghetti — reserve an extra ½ cup starchy pasta water so the cheese emulsifies smoothly.',
      'Sear flank or top sirloin steak in butter/oil with salt, pepper, and a pinch of garlic powder; wilt spinach with lemon juice.'
    ],
    ingredients: ['1 lb gluten-free (or regular) spaghetti', '1–1.25 lb flank or top sirloin steak', '1 cup finely grated Pecorino Romano and/or Parmesan + unsalted butter', '1 bag fresh spinach + 1 lemon'],
    groceries: [
      { aisle: 'Meat & Seafood', name: 'Flank or top sirloin steak (1–1.25 lb)' },
      { aisle: 'Produce', name: 'Fresh spinach (1 bag — check staples)' },
      { aisle: 'Produce', name: 'Lemon (1)' },
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Pecorino Romano & Parmesan (~1 cup grated)' },
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Unsalted butter' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Gluten-free or regular spaghetti (1 lb)' }
    ],
    emerson: 'Current family favorite! Pull Emerson’s pasta before adding heavy black pepper, and serve sliced steak on the side.',
    emersonShort: 'Emerson Favorite', emersonBackup: false
  },

  w1_fri: {
    id: 'w1_fri', source: 'Week 1', imgKey: 'fri', pace: 'Quick ≤25m', category: 'quick', time: '10m prep · 15m cook',
    title: '15-Minute Crispy Pork, Egg & Green Bean Fried Rice',
    blurb: 'Takeout-style skillet fried rice using crispy shredded pork, fluffy scrambled eggs, carrots, and chopped green beans.',
    nytTitle: 'Basic Fried Rice — Sam Sifton / NYT Cooking',
    nytSearch: 'Basic Fried Rice',
    repurposeBadge: 'Zero Peas · Takeout Hit',
    dependsOn: { mealId: 'w1_wed', fallbackAisle: 'Meat & Seafood', fallbackName: 'Diced pork chops or ground pork (1 lb, for fried rice)' },
    repurposeNote: 'Fastest dinner of the week — uses cold cooked rice and leftover shredded pork (or 1 lb quick-browned ground pork).',
    swaps: [
      'Zero peas, zero onions, zero fresh garlic cloves!',
      'Swap peas for finely chopped green beans + diced carrots and plenty of scallion greens.',
      'Season with soy sauce, toasted sesame oil, and a pinch of ground ginger & garlic powder.'
    ],
    ingredients: ['3–4 cups cold cooked jasmine rice', '2 cups shredded cooked pork (or 1 lb ground pork)', '3 eggs + ½ lb green beans (chopped) + 2 carrots (diced)', 'Scallion greens, soy sauce, toasted sesame oil'],
    groceries: [
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Eggs (½ dozen)' },
      { aisle: 'Produce', name: 'Green beans (½ lb — check staples)' },
      { aisle: 'Produce', name: 'Scallions (green tops)' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Jasmine rice (if not doubled earlier)' }
    ],
    emerson: 'Loves Chinese food! Scoop out plain crispy pork + rice + egg before tossing in green beans, or swap for Friday pizza / hot dog.',
    emersonShort: 'Chinese Food / Backup', emersonBackup: true
  },

  w1_sat: {
    id: 'w1_sat', source: 'Week 1', imgKey: 'sat', pace: 'Oven · Sheet-Pan', category: 'oven', time: '20m prep · 28m oven',
    title: 'Sheet-Pan Herb-Parmesan Turkey Meatballs, Potatoes & Broccoli',
    blurb: 'Golden, savory meatballs roasted on one pan alongside crispy halved baby potatoes and charred broccoli florets.',
    nytTitle: 'Sheet-Pan Meatballs With Crispy Potatoes — NYT Cooking',
    nytSearch: 'Sheet Pan Meatballs Crispy Potatoes',
    repurposeBadge: '1x Tomato Paste',
    repurposeNote: 'Uses 1–2 tbsp tomato paste inside the meatball mix for rich umami without any tomato sauce or acidity.',
    swaps: [
      'Mix 1.5 lb ground turkey (or beef) with 1 egg, ½ cup Parmesan, ⅓ cup GF/regular breadcrumbs, 1–2 tbsp tomato paste, dried Italian herbs, garlic & onion powder.',
      'Roast halved baby potatoes at 425°F for 12 min first, then add meatballs & broccoli for 16–18 min.'
    ],
    ingredients: ['1.5 lb ground turkey (or 85/15 ground beef)', '1.5 lb baby potatoes, halved + 1 head broccoli', '1 egg + ½ cup grated Parmesan + ⅓ cup breadcrumbs', '1–2 tbsp tomato paste + dried Italian herbs'],
    groceries: [
      { aisle: 'Meat & Seafood', name: 'Ground turkey or 85/15 ground beef (1.5 lb)' },
      { aisle: 'Produce', name: 'Baby potatoes (1.5 lb)' },
      { aisle: 'Produce', name: 'Broccoli (1 head — check staples)' },
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Parmesan cheese & 1 egg' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Tomato paste — small tube (1–2 tbsp)' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Breadcrumbs, GF or regular (⅓ cup)' }
    ],
    emerson: 'Comfort classic with 100% separate components: savory meatballs, crispy roasted potatoes, and broccoli.',
    emersonShort: 'Emerson Favorite', emersonBackup: false
  },

  // === WEEK 2 ORIGINALS ===
  w2_sun: {
    id: 'w2_sun', source: 'Week 2', imgKey: 'w2_sun', pace: 'Oven · Anchor', category: 'oven', time: '15m prep · 30m oven',
    title: 'Sheet-Pan Herb-Butter Pork Tenderloin, Smashed Potatoes & Green Beans',
    blurb: 'Juicy roasted pork tenderloin rubbed with rosemary butter alongside crispy Parmesan smashed baby potatoes and charred green beans.',
    nytTitle: 'Sheet-Pan Pork Tenderloin With Potatoes & Green Beans — NYT Cooking',
    nytSearch: 'Sheet Pan Pork Tenderloin Potatoes Green Beans',
    repurposeBadge: 'Extra Pork → Tue Bowls',
    repurposeNote: 'Roast 2 pork tenderloins (~2.5 lb total) side by side; chill the second tenderloin unsliced for quick weeknight rice bowls.',
    swaps: [
      'Rub pork with softened butter, dried rosemary/thyme, ½ tsp garlic powder, ½ tsp onion powder, kosher salt & pepper.',
      'Par-boil baby potatoes 10 min, smash on the sheet pan with melted butter and Parmesan, then roast with green beans.'
    ],
    ingredients: ['2 pork tenderloins (~2.5 lb total)', '1.5 lb baby potatoes + salted butter + grated Parmesan', '¾ lb green beans, trimmed', 'Dried rosemary, thyme, garlic powder, onion powder'],
    groceries: [
      { aisle: 'Meat & Seafood', name: '2 Pork tenderloins (~2.5 lb total)' },
      { aisle: 'Produce', name: 'Baby potatoes (1.5 lb)' },
      { aisle: 'Produce', name: 'Green beans (¾ lb — check staples)' },
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Salted butter & Parmesan wedge' }
    ],
    emerson: 'Big comfort win — tender sliced pork, crispy buttery potatoes, and green beans, all completely separate.',
    emersonShort: 'Emerson Favorite', emersonBackup: false
  },

  w2_mon: {
    id: 'w2_mon', source: 'Week 2', imgKey: 'w2_mon', pace: 'Quick ≤25m', category: 'quick', time: '10m prep · 15m cook',
    title: '20-Minute Sesame-Ginger Ground Beef & Broccoli Bowls',
    blurb: 'Savory caramelized ground beef in a mild soy-ginger-sesame glaze served over fluffy rice with bright steamed broccoli.',
    nytTitle: 'Ginger-Soy Ground Beef & Broccoli — NYT Cooking',
    nytSearch: 'Ground Beef Broccoli Stir Fry',
    repurposeBadge: 'Double Rice → Bowls',
    repurposeNote: 'Cook a double batch of steamed jasmine rice (~2 cups dry) and refrigerate half for an effortless second rice-bowl night.',
    swaps: [
      'Brown 1.25 lb ground beef with grated/ground ginger, ½ tsp garlic powder, ¼ tsp onion powder, soy sauce, toasted sesame oil, and 1 tbsp brown sugar or maple syrup.',
      'Zero red-pepper flakes, zero sriracha, zero fresh garlic/onion; finish with sliced scallion greens.'
    ],
    ingredients: ['1.25 lb lean ground beef (85/15 or 90/10)', '1 large head broccoli, cut into florets', '2 cups dry jasmine rice (double batch)', 'Soy sauce, toasted sesame oil, ginger, brown sugar, scallion greens'],
    groceries: [
      { aisle: 'Meat & Seafood', name: 'Lean ground beef (1.25 lb)' },
      { aisle: 'Produce', name: 'Broccoli (1 large head — check staples)' },
      { aisle: 'Produce', name: 'Scallions (1 bunch, green tops) & ginger' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Jasmine or long-grain white rice (~2 cups dry)' }
    ],
    emerson: 'Loves Chinese food! Plate the glazed beef, plain white rice, and broccoli side-by-side (separate components).',
    emersonShort: 'Emerson Favorite', emersonBackup: false
  },

  w2_tue: {
    id: 'w2_tue', source: 'Week 2', imgKey: 'w2_tue', pace: 'Quick · Repurpose', category: 'quick', time: '10m prep · 5m skillet',
    title: '15-Minute Glazed Pork, Carrot & Scallion Rice Bowls',
    blurb: 'Thinly sliced roast pork tenderloin warmed in a quick soy-maple-ginger glaze over rice with crunchy carrots and crisp lettuce.',
    nytTitle: 'Soy-Glazed Pork Rice Bowls — NYT Cooking',
    nytSearch: 'Glazed Pork Rice Bowls Ginger',
    repurposeBadge: 'Uses Sun Pork + Rice',
    dependsOn: { mealId: 'w2_sun', fallbackAisle: 'Meat & Seafood', fallbackName: '1 Pork tenderloin or thin pork chops (1.25 lb)' },
    repurposeNote: 'Uses Sunday’s second pork tenderloin and Monday’s chilled rice — on the table in 15 minutes flat.',
    swaps: [
      'Simmer 2 tbsp soy sauce, 1 tbsp pure maple syrup, 1 tsp rice vinegar, ½ tsp sesame oil, and ginger for 1 min, then toss in sliced pork to warm through.',
      'Top bowls with shredded carrots, crisp lettuce ribbons, and scallion greens.'
    ],
    ingredients: ['Chilled roast pork tenderloin', 'Steamed jasmine rice', 'Shredded carrots + shredded lettuce + scallion greens', 'Soy sauce, maple syrup, rice vinegar, sesame oil'],
    groceries: [
      { aisle: 'Produce', name: 'Carrots & lettuce (check house staples)' },
      { aisle: 'Produce', name: 'Scallions (green tops)' }
    ],
    emerson: 'Easy Backup Night: Plain sliced pork + rice + carrots, or swap for chicken nuggets / hot dog.',
    emersonShort: 'Easy Backup OK', emersonBackup: true
  },

  w2_wed: {
    id: 'w2_wed', source: 'Week 2', imgKey: 'w2_wed', pace: 'Slow Cooker · Anchor', category: 'slow', time: '15m AM · 6–7h Low',
    title: 'Slow-Cooker Mild Beef & Green Pepper Chili',
    blurb: 'Deeply savory, cozy zero-heat chili simmered with green bell pepper, warm cumin, sweet paprika, and aged sharp cheddar.',
    nytTitle: 'Slow-Cooker Beef Chili — NYT Cooking (Mild Low-FODMAP)',
    nytSearch: 'Slow Cooker Chili',
    repurposeBadge: '1x Tomato Paste · Extra Chili',
    repurposeNote: 'Make a 2 lb batch and reserve ~3 cups of chili for Loaded Baked Potatoes or tortilla nachos.',
    swaps: [
      'Uses 2 tbsp tomato paste + low-FODMAP beef broth instead of canned tomatoes — rich and hearty with minimal tomato.',
      'Zero onions, garlic cloves, celery, or cayenne! Season with 2 tbsp sweet paprika, 1 tbsp cumin, 1 tsp oregano, 1 tsp garlic powder, 1 tsp onion powder, and ½ tsp cocoa powder.',
      'Top with aged sharp cheddar, scallion greens, and crushed corn tortilla chips.'
    ],
    ingredients: ['2 lb ground beef', '2 tbsp tomato paste + 2 cups low-FODMAP beef broth', '2 green bell peppers, diced + 2 carrots, finely diced', 'Aged sharp cheddar + corn tortilla chips + scallion greens'],
    groceries: [
      { aisle: 'Meat & Seafood', name: 'Ground beef for chili (2 lb)' },
      { aisle: 'Produce', name: 'Green bell peppers (2)' },
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Aged sharp cheddar (8–12 oz)' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Tomato paste — small tube (2 tbsp)' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Low-FODMAP beef broth (1 carton)' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Corn tortilla chips (1 bag)' }
    ],
    emerson: 'Emerson specifically loves non-spicy chili! Serve with shredded cheddar and corn tortilla chips on the side.',
    emersonShort: 'Emerson Favorite', emersonBackup: false
  },

  w2_thu: {
    id: 'w2_thu', source: 'Week 2', imgKey: 'w2_thu', pace: '≤45m', category: 'quick', time: '15m prep · 20m cook',
    title: 'Pan-Seared Lemon-Butter Chicken Cutlets & Parmesan Spinach Pasta',
    blurb: 'Golden, crisp-edged chicken cutlets in a bright lemon-butter pan sauce alongside buttered Parmesan penne with wilted spinach.',
    nytTitle: 'Skillet Chicken With Lemon-Butter Pan Sauce — NYT Cooking',
    nytSearch: 'Skillet Chicken Lemon Butter Sauce',
    repurposeBadge: 'GF Pasta Friendly',
    repurposeNote: 'Classic weeknight comfort using only butter and grated Parmesan — zero heavy cream, garlic cloves, or shallots.',
    swaps: [
      'Dredge thin chicken cutlets in GF/regular flour + salt, pepper & ½ tsp garlic powder; sear in oil & butter, deglaze with lemon + chicken broth + butter.',
      'Toss gluten-free or regular penne with butter, grated Parmesan, and fresh spinach (pull Emerson’s plain pasta first).'
    ],
    ingredients: ['1.5 lb thin-sliced chicken breast cutlets', '1 lb gluten-free or regular penne pasta', '1 bag fresh spinach + 2 lemons', 'Unsalted butter + Parmesan + low-FODMAP chicken broth'],
    groceries: [
      { aisle: 'Meat & Seafood', name: 'Thin-sliced chicken breast cutlets (1.5 lb)' },
      { aisle: 'Produce', name: 'Lemons (2)' },
      { aisle: 'Produce', name: 'Fresh spinach (1 bag — check staples)' },
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Unsalted butter & Parmesan' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Gluten-free or regular penne pasta (1 lb)' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Low-FODMAP chicken broth (1 carton)' }
    ],
    emerson: 'Big win — crispy pan-seared chicken cutlets and plain buttered Parmesan pasta served completely separate.',
    emersonShort: 'Emerson Favorite', emersonBackup: false
  },

  w2_fri: {
    id: 'w2_fri', source: 'Week 2', imgKey: 'w2_fri', pace: 'Quick ≤25m', category: 'quick', time: '10m prep · 10m cook',
    title: 'Loaded Mild Chili & Aged-Cheddar Baked Potatoes',
    blurb: 'Fluffy, crispy-skinned russet potatoes split open and piled with warm mild beef chili, melted sharp cheddar, and crisp lettuce.',
    nytTitle: 'Loaded Baked Potatoes — NYT Cooking',
    nytSearch: 'Loaded Baked Potatoes',
    repurposeBadge: 'Uses Wed Chili',
    dependsOn: { mealId: 'w2_wed', fallbackAisle: 'Meat & Seafood', fallbackName: '1 lb ground beef (for quick skillet taco-seasoned beef topping)' },
    repurposeNote: 'Microwave russets 8 min, rub with oil & salt, and crisp 5 min in the oven while warming leftover chili.',
    swaps: [
      'Skip sour cream — melt salted butter and aged sharp cheddar directly over the hot potato & chili and finish with scallion greens.'
    ],
    ingredients: ['3–4 large russet baking potatoes', 'Leftover Slow-Cooker Mild Chili', 'Shredded aged sharp cheddar + butter', 'Shredded lettuce + scallion greens'],
    groceries: [
      { aisle: 'Produce', name: 'Russet baking potatoes (3–4 large)' },
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Aged sharp cheddar (extra for melting)' }
    ],
    emerson: 'Flexible Night: Plain butter-and-cheddar baked potato with chili on the side, OR Friday pizza / hot dog.',
    emersonShort: 'Flexible / Backup OK', emersonBackup: true
  },

  w2_sat: {
    id: 'w2_sat', source: 'Week 2', imgKey: 'w2_sat', pace: 'Oven · Sheet-Pan', category: 'oven', time: '15m prep · 15m oven',
    title: 'Sheet-Pan Lime-Cumin Steak Fajitas with Green Peppers',
    blurb: 'High-heat roasted flank steak and charred green bell pepper strips with warm corn tortillas, aged cheddar, and fresh lime.',
    nytTitle: 'Sheet-Pan Steak Fajitas — NYT Cooking',
    nytSearch: 'Sheet Pan Steak Fajitas',
    repurposeBadge: 'Zero Onion · Zero Heat',
    repurposeNote: 'One pan at 450°F (or broil) gives restaurant-style sear in 12 minutes with almost no cleanup.',
    swaps: [
      'Skip all sliced onions and jalapeños! Toss steak and green bell pepper strips with olive oil, lime juice, cumin, oregano, mild smoked paprika, garlic & onion powder.',
      'Serve with warm corn tortillas, aged sharp cheddar, shredded lettuce, and lime wedges.'
    ],
    ingredients: ['1.5 lb flank or skirt steak, thinly sliced', '3 green bell peppers, sliced into strips', 'Corn tortillas (1 pack) + 2 limes', 'Aged sharp cheddar + shredded lettuce'],
    groceries: [
      { aisle: 'Meat & Seafood', name: 'Flank or skirt steak (1.5 lb)' },
      { aisle: 'Produce', name: 'Green bell peppers (3)' },
      { aisle: 'Produce', name: 'Limes (2)' },
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Aged sharp cheddar' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Corn tortillas (1 pack)' }
    ],
    emerson: 'Loves tacos/fajitas! Builds his own plate with plain seared steak strips, cheddar, and warm corn tortillas.',
    emersonShort: 'Emerson Favorite', emersonBackup: false
  },

  // === 6 SWAP VAULT DINNERS (FRESH OPTIONS TO SWAP INTO ANY NIGHT!) ===
  v_tenders: {
    id: 'v_tenders', source: 'Swap Vault', imgKey: 'v_tenders', pace: 'Oven · Sheet-Pan', category: 'oven', time: '15m prep · 20m oven',
    title: 'Crispy Oven Parmesan Chicken Tenders & Roasted Carrot Fries',
    blurb: 'Crunchy golden Parmesan-herb breaded chicken tenders baked alongside sweet caramelized carrot fries with lemon wedges.',
    nytTitle: 'Crispy Oven Chicken Tenders — NYT Cooking',
    nytSearch: 'Crispy Oven Chicken Tenders Parmesan',
    repurposeBadge: 'Swap Vault · Kid & Adult Hit',
    repurposeNote: 'Zero frying — drizzle breaded tenders with melted butter on a 425°F sheet pan for deep golden crunch in 20 minutes.',
    swaps: [
      'Coat chicken tenders in beaten egg, then press into GF or regular panko mixed with ½ cup finely grated Parmesan, dried Italian herbs, ½ tsp garlic powder, and ½ tsp onion powder.',
      'Roast batons of peeled carrots on the other half of the sheet pan with olive oil and salt.'
    ],
    ingredients: ['1.5 lb chicken breast tenders', '1 cup GF or regular panko breadcrumbs + ½ cup grated Parmesan', '1 egg + 3 tbsp melted butter', '1.5 lb carrots, cut into fries + 1 lemon'],
    groceries: [
      { aisle: 'Meat & Seafood', name: 'Chicken breast tenders (1.5 lb)' },
      { aisle: 'Produce', name: 'Carrots (1.5 lb, for carrot fries)' },
      { aisle: 'Produce', name: 'Lemon (1)' },
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Parmesan cheese, butter & 1 egg' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Panko breadcrumbs, GF or regular' }
    ],
    emerson: 'Ultimate win — homemade crispy chicken tenders and sweet roasted carrot fries, zero backup needed!',
    emersonShort: 'Emerson Favorite', emersonBackup: false
  },

  v_teriyaki: {
    id: 'v_teriyaki', source: 'Swap Vault', imgKey: 'v_teriyaki', pace: 'Quick ≤25m', category: 'quick', time: '10m prep · 12m cook',
    title: '20-Minute Teriyaki Ground Turkey & Green Bean Rice Bowls',
    blurb: 'Savory ground turkey and crisp-tender green beans coated in a glossy homemade maple-soy-ginger teriyaki glaze over jasmine rice.',
    nytTitle: 'Teriyaki Turkey Rice Bowls — NYT Cooking Style',
    nytSearch: 'Ground Turkey Green Beans Stir Fry',
    repurposeBadge: 'Swap Vault · Great Mon/Fri Swap',
    repurposeNote: 'Perfect swap whenever you want a break from shrimp or beef — cooks in one skillet in 12 minutes.',
    swaps: [
      'Homemade Low-FODMAP Teriyaki (store-bought bottles often hide garlic/onion/honey): whisk ¼ cup soy sauce, 2½ tbsp pure maple syrup or brown sugar, 1 tbsp rice vinegar, 1 tsp grated/ground ginger, ½ tsp garlic powder, and 1½ tsp cornstarch + ¼ cup water.',
      'Finish with toasted sesame oil and sliced scallion greens.'
    ],
    ingredients: ['1.25 lb ground turkey (93/7)', '¾ lb green beans, trimmed and halved', 'Steamed jasmine rice', 'Soy sauce, maple syrup, rice vinegar, cornstarch, ginger, scallion greens'],
    groceries: [
      { aisle: 'Meat & Seafood', name: 'Ground turkey (1.25 lb)' },
      { aisle: 'Produce', name: 'Green beans (¾ lb — check staples)' },
      { aisle: 'Produce', name: 'Scallions (green tops) & ginger' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Jasmine rice' }
    ],
    emerson: 'Chinese-takeout style sweet-savory glaze! Serve turkey, plain white rice, and green beans in separate sections.',
    emersonShort: 'Emerson Friendly', emersonBackup: false
  },

  v_steakbites: {
    id: 'v_steakbites', source: 'Swap Vault', imgKey: 'v_steakbites', pace: 'Quick ≤25m', category: 'quick', time: '15m prep · 15m skillet',
    title: 'Herb-Butter Sirloin Steak Bites, Crispy Diced Potatoes & Broccoli',
    blurb: 'Juicy seared bite-sized sirloin tips tossed in rosemary-garlic-powder butter alongside golden skillet potatoes and steamed broccoli.',
    nytTitle: 'Seared Steak Bites With Crispy Potatoes — NYT Cooking Style',
    nytSearch: 'Steak Bites Crispy Potatoes',
    repurposeBadge: 'Swap Vault · Steakhouse Night',
    repurposeNote: 'Par-microwave diced Yukon Golds for 4 minutes first so they crisp up golden in the skillet in just 7 minutes.',
    swaps: [
      'Toss seared steak bites off-heat with 2 tbsp salted butter, dried rosemary/parsley, and ½ tsp garlic powder (zero fresh garlic cloves to burn or trigger FODMAPs).'
    ],
    ingredients: ['1.5 lb top sirloin steak, cut into 1-inch cubes', '1.5 lb Yukon Gold potatoes, cubed', '1 large head broccoli, steamed', 'Salted butter, dried rosemary/parsley, garlic powder'],
    groceries: [
      { aisle: 'Meat & Seafood', name: 'Top sirloin steak (1.5 lb)' },
      { aisle: 'Produce', name: 'Yukon Gold potatoes (1.5 lb)' },
      { aisle: 'Produce', name: 'Broccoli (1 head — check staples)' },
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Salted butter' }
    ],
    emerson: 'Huge hit — steak bites, crispy potatoes, and broccoli served completely separate.',
    emersonShort: 'Emerson Favorite', emersonBackup: false
  },

  v_chowder: {
    id: 'v_chowder', source: 'Swap Vault', imgKey: 'v_chowder', pace: 'Slow Cooker', category: 'slow', time: '15m AM · 6h Low',
    title: 'Slow-Cooker Velvety Chicken, Potato & Cheddar Chowder',
    blurb: 'Cozy, golden dairy-compliant chowder thickened naturally with mashed Yukon Gold potatoes, butter, shredded chicken, and aged cheddar.',
    nytTitle: 'Chicken & Potato Chowder — NYT Cooking Adapted',
    nytSearch: 'Chicken Potato Soup Chowder',
    repurposeBadge: 'Swap Vault · Zero Cream/Celery',
    repurposeNote: 'Mashing ⅓ of the tender Yukon Gold potatoes right in the pot creates a rich, creamy chowder texture with zero milk or heavy cream!',
    swaps: [
      'Skip onions, celery, and heavy cream completely — simmer chicken thighs, diced Yukon Golds, diced carrots, low-FODMAP chicken broth, dried thyme, bay leaf, ½ tsp onion powder, and ½ tsp garlic powder.',
      'Stir in 2 tbsp salted butter and top bowls with shredded aged sharp cheddar and scallion greens.'
    ],
    ingredients: ['1.5 lb boneless skinless chicken thighs (or breasts)', '2 lb Yukon Gold potatoes, diced + 3 carrots, diced', '4 cups low-FODMAP chicken broth + 2 tbsp butter', 'Aged sharp cheddar + scallion greens'],
    groceries: [
      { aisle: 'Meat & Seafood', name: 'Boneless skinless chicken thighs (1.5 lb)' },
      { aisle: 'Produce', name: 'Yukon Gold potatoes (2 lb)' },
      { aisle: 'Produce', name: 'Carrots & scallion greens' },
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Aged sharp cheddar & butter' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Low-FODMAP chicken broth (1–2 cartons)' }
    ],
    emerson: 'Emerson loves non-spicy soups! Cozy, mild chicken-and-potato soup topped with melted cheddar.',
    emersonShort: 'Emerson Favorite', emersonBackup: false
  },

  v_eggroll: {
    id: 'v_eggroll', source: 'Swap Vault', imgKey: 'v_eggroll', pace: 'Quick ≤25m', category: 'quick', time: '10m prep · 10m cook',
    title: '15-Minute "Egg Roll in a Bowl" Crispy Pork Skillet',
    blurb: 'One-skillet browned ground pork tossed with shredded carrots, crisp green cabbage & romaine ribbons, sesame oil, ginger, and soy sauce.',
    nytTitle: 'Cracklin’ Pork & Cabbage Stir-Fry — NYT Cooking Style',
    nytSearch: 'Ground Pork Cabbage Stir Fry Ginger',
    repurposeBadge: 'Swap Vault · 15-Min Skillet',
    repurposeNote: 'Serve straight in bowls or over steamed white rice — pre-shredded cole slaw mix makes prep under 5 minutes.',
    swaps: [
      'Zero garlic cloves, zero onions, zero sriracha! Season pork with fresh/ground ginger, ½ tsp garlic powder, ½ tsp onion powder, soy sauce, rice vinegar, and toasted sesame oil.',
      'Keepgreen cabbage to Low-FODMAP portion (~¾–1 cup per bowl) mixed with shredded carrots and crisp romaine.'
    ],
    ingredients: ['1.25 lb ground pork (or ground turkey/beef)', '1 bag shredded green cabbage/carrot slaw mix (or shredded carrots + romaine)', 'Soy sauce, toasted sesame oil, rice vinegar, ginger, scallion greens'],
    groceries: [
      { aisle: 'Meat & Seafood', name: 'Ground pork (1.25 lb)' },
      { aisle: 'Produce', name: 'Bagged green cabbage & carrot slaw mix' },
      { aisle: 'Produce', name: 'Scallions (green tops) & ginger' }
    ],
    emerson: 'Serve over white rice or keep as an easy backup night (nuggets / hot dog) if Emerson prefers components unmixed.',
    emersonShort: 'Easy Backup OK', emersonBackup: true
  },

  v_pizzas: {
    id: 'v_pizzas', source: 'Swap Vault', imgKey: 'v_pizzas', pace: 'Oven · Quick', category: 'quick', time: '10m prep · 10m oven',
    title: 'Crispy Thin-Crust Corn Tortilla Bar Pizzas (Cheese & Spinach)',
    blurb: 'Ultra-crispy personal bar-style pizzas layered with aged cheddar, Parmesan, and a light herb-infused tomato paste brush.',
    nytTitle: 'Crispy Tortilla Pan Pizza — Kenji López-Alt / NYT Cooking',
    nytSearch: 'Tortilla Pizza Kenji',
    repurposeBadge: 'Swap Vault · 1x Tomato Paste',
    repurposeNote: 'Stack two corn tortillas with a pinch of cheddar glued between them — bakes up shatteringly crisp like thin-crust bar pizza in 10 minutes!',
    swaps: [
      'Instead of jarred marinara (loaded with onion/garlic/acidity), whisk 1½ tbsp tomato paste with 1½ tbsp olive oil, 1 tbsp water, ½ tsp dried oregano, and ¼ tsp garlic powder — brushes thinly across 4 personal pizzas.',
      'Top with shredded aged cheddar + grated Parmesan (no fresh mozzarella needed!), plus wilted spinach or leftover chicken on the adults’ pizzas.'
    ],
    ingredients: ['8 corn tortillas (doubled up for 4 personal bar pizzas)', '1½ tbsp tomato paste + olive oil + dried oregano', '1.5 cups shredded aged cheddar/Monterey Jack + ½ cup Parmesan', 'Fresh spinach (for adults) + side green salad'],
    groceries: [
      { aisle: 'Pantry, Pasta & Grains', name: 'Corn tortillas (1 pack)' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Tomato paste — small tube (1½ tbsp)' },
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Aged cheddar & grated Parmesan' },
      { aisle: 'Produce', name: 'Spinach & lettuce for side salad (check staples)' }
    ],
    emerson: 'Friday pizza night win! Emerson gets his own crispy plain cheese personal bar pizzas.',
    emersonShort: 'Emerson Favorite', emersonBackup: false
  },

  v_weddingsoup: {
    id: 'v_weddingsoup', source: 'Swap Vault', imgKey: 'v_weddingsoup', pace: 'Slow Cooker · Soup', category: 'slow', time: '15m AM · 6h Low',
    title: 'Slow-Cooker Parmesan Meatball, Carrot & Spinach Wedding Soup',
    blurb: 'Tender herb-Parmesan mini meatballs simmered in golden low-FODMAP chicken broth with diced carrots, baby spinach, and tiny pasta pearls.',
    nytTitle: 'Italian Wedding Soup — NYT Cooking (Low-FODMAP Slow Cooker)',
    nytSearch: 'Italian Wedding Soup',
    repurposeBadge: 'Swap Vault · Cozy Mild Soup',
    repurposeNote: 'Roll quick bite-sized meatballs (or drop with a small scoop) straight into the slow cooker broth; stir in baby spinach and cooked acini di pepe/ditalini right at the end.',
    swaps: [
      'Zero onions, zero celery, zero fresh garlic cloves, zero spice!',
      'Mix 1.25 lb ground turkey (or lean beef/pork mix) with 1 egg, ½ cup grated Parmesan, ¼ cup GF/regular breadcrumbs, 1 tsp dried Italian herbs, ¾ tsp garlic powder, and ½ tsp onion powder.',
      'Simmer in 6 cups low-FODMAP chicken broth with diced carrots and a Parmesan rind; finish with fresh spinach and grated Parmesan.'
    ],
    ingredients: ['1.25 lb ground turkey (or beef/pork mix)', '6 cups low-FODMAP chicken broth + Parmesan rind/grated Parmesan', '3 carrots, diced + 3 cups fresh baby spinach', '1 egg + ¼ cup breadcrumbs + ½ cup small pasta (acini di pepe, stars, or GF pasta)'],
    groceries: [
      { aisle: 'Meat & Seafood', name: 'Ground turkey or beef/pork mix (1.25 lb, for soup meatballs)' },
      { aisle: 'Produce', name: 'Carrots & baby spinach (check house staples)' },
      { aisle: 'Dairy & Eggs (Hard Cheese & Butter)', name: 'Parmesan wedge & 1 egg' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Low-FODMAP chicken broth (2 cartons)' },
      { aisle: 'Pantry, Pasta & Grains', name: 'Small soup pasta (acini di pepe, ditalini, or GF)' }
    ],
    emerson: 'Emerson loves non-spicy soups & pasta! Mild savory broth, mini meatballs, and pasta (keep spinach light or stir into adult bowls).',
    emersonShort: 'Emerson Favorite', emersonBackup: false
  },

  v_eatout: {
    id: 'v_eatout', isNoCook: true, source: 'Night Off', imgKey: 'v_eatout', pace: 'No Cooking · 0m Prep', category: 'quick', time: '0 prep · 0 groceries',
    title: 'No Cooked Meal Tonight',
    blurb: 'Eating out, leftovers, or fend-for-yourself night — zero prep, zero groceries, and any linked meals automatically adjust.',
    nytTitle: 'Night Off — No Cooking Needed',
    nytSearch: 'Quick Dinner',
    repurposeBadge: '0 Groceries · Linked Meals Auto-Adjust',
    repurposeNote: 'Setting any night to No Cooked Meal Tonight removes its groceries, scales down any earlier double-batch roast that was feeding tonight, or adds standalone ingredients if a later dinner relied on tonight.',
    swaps: [
      'Zero cooking tonight! Tap ⇄ Swap anytime to put a dinner back on this night.'
    ],
    ingredients: ['Zero groceries needed tonight!'],
    groceries: [],
    emerson: 'Night off — eating out, leftovers, or easy favorites!',
    emersonShort: 'No Cooking', emersonBackup: false
  }
};

const BASE_WEEKS = {
  w1: {
    label: 'Week 1',
    heroTitle: 'Crispy Parmesan roast chicken, carnitas tacos & cacio e pepe.',
    heroDesc: 'Built around your NYT Cooking favorites with ≤45m active prep, separate components for Emerson, and 1-tap swapping on every night.',
    defaultSlots: ['w1_sun', 'w1_mon', 'w1_tue', 'w1_wed', 'w1_thu', 'w1_fri', 'w1_sat']
  },
  w2: {
    label: 'Week 2',
    heroTitle: 'Herb-butter pork tenderloin, cozy mild chili & sizzling fajitas.',
    heroDesc: 'Sheet-pan pork tenderloin, 20-minute sesame-ginger beef bowls, Emerson-approved mild chili, lemon-butter chicken cutlets, and onion-free steak fajitas.',
    defaultSlots: ['w2_sun', 'w2_mon', 'w2_tue', 'w2_wed', 'w2_thu', 'w2_fri', 'w2_sat']
  }
};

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

let state = {
  week: 'w2',
  view: 'menu',
  filter: 'all',
  slots: {
    w1: [...BASE_WEEKS.w1.defaultSlots],
    w2: [...BASE_WEEKS.w2.defaultSlots]
  },
  checked: new Set(),
  customItems: { w1: [], w2: [] },
  userMeals: {},
  reviews: {},
  feedback: [],
  feedbackAuthor: 'Husband',
  aiOverrides: { customMeals: {}, customWeeks: {}, chefBanner: '' },
  syncUrl: DEFAULT_SYNC_URL,
  syncOnline: false,
  swapTargetIndex: 0,
  swapFilter: 'recommended',
  createMode: 'ai'
};

/* ---------- Catalog Accessors (Base + User On-the-Fly + AI-Pushed Recipes/Weeks) ---------- */

function getAllRecipesMap() {
  return { ...BASE_RECIPES, ...(state.userMeals || {}), ...(state.aiOverrides.customMeals || {}) };
}

function getAllWeeksMap() {
  return { ...BASE_WEEKS, ...(state.aiOverrides.customWeeks || {}) };
}

function getRecipe(id) {
  const map = getAllRecipesMap();
  return map[id] || map.w2_sun;
}

function getActiveSlots(weekId = state.week) {
  const weeks = getAllWeeksMap();
  const def = weeks[weekId] ? weeks[weekId].defaultSlots : BASE_WEEKS.w2.defaultSlots;
  if (!state.slots[weekId] || state.slots[weekId].length !== 7) {
    state.slots[weekId] = [...def];
  }
  return state.slots[weekId];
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
      applyExternalState(parsed);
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
      if (raw) applyExternalState(JSON.parse(raw));
    } catch (e) {}
  }

  updateSyncBadge();
  if (state.syncUrl) {
    pullFromCloud(true);
  }
}

function applyExternalState(parsed) {
  if (!parsed) return;
  if (parsed.w || parsed.week) state.week = parsed.w || parsed.week;
  if (parsed.s || parsed.slots) state.slots = { ...state.slots, ...(parsed.s || parsed.slots) };
  if (Array.isArray(parsed.c || parsed.checked)) state.checked = new Set(parsed.c || parsed.checked);
  if (parsed.x || parsed.customItems) state.customItems = { ...state.customItems, ...(parsed.x || parsed.customItems) };
  if (parsed.m || parsed.userMeals) state.userMeals = { ...state.userMeals, ...(parsed.m || parsed.userMeals) };
  if (parsed.r || parsed.reviews) state.reviews = { ...state.reviews, ...(parsed.r || parsed.reviews) };
  if (Array.isArray(parsed.f || parsed.feedback)) state.feedback = parsed.f || parsed.feedback;
}

function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      week: state.week,
      slots: state.slots,
      checked: Array.from(state.checked),
      customItems: state.customItems,
      userMeals: state.userMeals,
      reviews: state.reviews,
      feedback: state.feedback
    }));
  } catch (e) {}
}

let pushTimer = null;
let isPushing = false;
function scheduleCloudPush(newFeedbackItem = null) {
  saveToStorage();
  if (!state.syncUrl) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    pushTimer = null;
    pushToCloud(newFeedbackItem);
  }, 350);
}

async function pullFromCloud(silent = false) {
  if (!state.syncUrl || pushTimer || isPushing) return;
  try {
    const [res, watcherRes] = await Promise.all([
      fetch(state.syncUrl, { method: 'GET' }),
      window.location.protocol.startsWith('http')
        ? fetch(`cloud_watcher_state.json?t=${Date.now()}`).catch(() => null)
        : Promise.resolve(null)
    ]);
    const data = await res.json();
    const watcherData = (watcherRes && watcherRes.ok) ? await watcherRes.json().catch(() => null) : null;
    if (pushTimer || isPushing) return;
    if (data && data.ok) {
      const sheetOverrides = data.aiOverrides || {};
      const gitOverrides = (watcherData && watcherData.aiOverrides) || {};
      state.aiOverrides = {
        customMeals: { ...(sheetOverrides.customMeals || {}), ...(gitOverrides.customMeals || {}) },
        customWeeks: { ...(sheetOverrides.customWeeks || {}), ...(gitOverrides.customWeeks || {}) },
        chefBanner: gitOverrides.chefBanner || sheetOverrides.chefBanner || ''
      };
      if (data.state) applyExternalState(data.state);
      if (data.reviews && Object.keys(data.reviews).length > 0) {
        state.reviews = { ...state.reviews, ...data.reviews };
      }
      if (Array.isArray(data.inbox) && data.inbox.length > 0) {
        const appliedMap = (watcherData && watcherData.appliedNotes) || {};
        state.feedback = data.inbox.map((item) => ({
          ...item,
          status: appliedMap[item.ts] || item.status
        }));
      }
      state.syncOnline = true;
      saveToStorage();
      updateSyncBadge();
      renderAll();
      if (!silent) showToast('Synced live with Cloud & Chef AI!');
    }
  } catch (e) {
    state.syncOnline = false;
    updateSyncBadge();
    if (!silent) showToast('Could not reach Sync URL — saved locally.');
  }
}

async function pushToCloud(newFeedbackItem = null) {
  if (!state.syncUrl) return;
  isPushing = true;
  try {
    const body = {
      state: {
        week: state.week,
        slots: state.slots,
        checked: Array.from(state.checked),
        customItems: state.customItems,
        userMeals: state.userMeals
      },
      reviews: state.reviews,
      newFeedback: newFeedbackItem
    };
    const res = await fetch(state.syncUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (data && data.ok) {
      state.syncOnline = true;
      updateSyncBadge();
    }
  } catch (e) {
    state.syncOnline = false;
    updateSyncBadge();
  } finally {
    isPushing = false;
  }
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

/* ---------- Navigation & Week Tabs ---------- */

function renderWeekTabs() {
  const weeks = getAllWeeksMap();
  if (!weeks[state.week]) state.week = 'w2';
  const container = document.getElementById('week-tabs-container');
  container.innerHTML = Object.entries(weeks).map(([wkId, wk]) => `
    <button type="button" class="week-tab ${state.week === wkId ? 'active' : ''}"
      onclick="setWeek('${wkId}')">${wk.label}</button>
  `).join('');
}

function setWeek(weekId) {
  state.week = weekId;
  state.filter = 'all';
  document.querySelectorAll('.filter-chip[data-filter]').forEach((c) => c.classList.toggle('active', c.dataset.filter === 'all'));
  scheduleCloudPush();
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
    { mealId: 'w1_mon', label: 'Mon Double-Batch Rice', fallbackAisle: 'Pantry, Pasta & Grains', fallbackName: 'Jasmine rice (1.5 cups dry — cook ahead since Mon Rice Bowls are off)' }
  ],
  w1_tue: [
    { mealId: 'w1_sun', label: 'Sun Roast Chicken', fallbackAisle: 'Meat & Seafood', fallbackName: 'Cooked shredded/rotisserie chicken breast (2–3 cups — since Sun Roast Chicken is off)' }
  ],
  w2_tue: [
    { mealId: 'w2_sun', label: 'Sun Pork Tenderloin', fallbackAisle: 'Meat & Seafood', fallbackName: '1 Pork tenderloin (1.25 lb — sear & slice since Sun Pork is off)' },
    { mealId: 'w2_mon', label: 'Mon Double-Batch Rice', fallbackAisle: 'Pantry, Pasta & Grains', fallbackName: 'Jasmine rice (1 cup dry — since Mon Beef Bowls are off)' }
  ],
  w2_fri: [
    { mealId: 'w2_wed', label: 'Wed Mild Beef Chili', fallbackAisle: 'Meat & Seafood', fallbackName: '1 lb ground beef + 1 tbsp tomato paste & cumin (quick skillet chili since Wed Chili is off)' }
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
  const weeks = getAllWeeksMap();
  const wk = weeks[state.week];
  const slots = getActiveSlots();
  const sunMeal = getRecipe(slots[0]);

  document.getElementById('hero-img').src = IMAGE_SOURCES[sunMeal.imgKey] || IMAGE_SOURCES.w2_sun;
  document.getElementById('hero-kicker').textContent = `${wk.label} · Sun–Sat`;
  document.getElementById('hero-title').textContent = wk.heroTitle;
  document.getElementById('hero-desc').textContent = wk.heroDesc;
  document.getElementById('hero-primary-btn').textContent = sunMeal.id === 'v_eatout'
    ? 'Sunday: No Cooked Meal'
    : `Sunday: ${sunMeal.title.split('&')[0].trim()}`;

  const defSlots = wk.defaultSlots || slots;
  const swapCount = slots.filter((id, i) => id !== defSlots[i]).length;
  const noCookCount = slots.filter((id) => id === 'v_eatout').length;
  const cookedCount = 7 - noCookCount;

  document.getElementById('week-meta-label').textContent = noCookCount > 0
    ? `${cookedCount} cooked dinner${cookedCount === 1 ? '' : 's'} · ${noCookCount} night${noCookCount === 1 ? '' : 's'} off · Groceries auto-adjusted`
    : (swapCount > 0 ? `${swapCount} custom swap${swapCount > 1 ? 's' : ''} active · Groceries auto-updated` : 'Tap ✕ No Meal or ⇄ Swap on any night');

  // Inspect active links & broken links across the 7 slots
  const activeLinks = [];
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
        activeLinks.push(`<strong>${SHORT_DAYS[anchorIdx]}</strong> feeds <strong>${SHORT_DAYS[idx]}</strong>`);
      } else {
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
        <strong style="color:var(--terracotta);">⚠ ${w.dayShort} (${w.mealTitle})</strong> relied on <em>${w.missingLabel}</em> — standalone ingredients were added to Groceries.
      </span>
      <span style="display:inline-flex; gap:6px; flex-wrap:wrap;">
        <button type="button" class="btn-secondary" style="padding:4px 10px; font-size:0.74rem; background:var(--surface);" onclick="openSwapModal(${w.dayIdx})">⇄ Swap ${w.dayShort}</button>
        <button type="button" class="btn-secondary" style="padding:4px 10px; font-size:0.74rem; background:var(--surface);" onclick="setNoCookNight(${w.dayIdx})">✕ No Meal ${w.dayShort}</button>
      </span>
    </div>
  `).join('');

  const summaryBits = [...activeLinks, ...scaledDownNotes];
  banner.innerHTML = `
    <div style="flex:1; min-width:250px;">
      <div class="kicker">Meal Links &amp; Portion Scaling (${wk.label})</div>
      <div style="font-size:0.85rem; color:var(--ink-secondary); margin-top:4px;">
        ${summaryBits.length ? summaryBits.join(' &nbsp;·&nbsp; ') : 'All active dinners are standalone — Groceries match your exact cooked nights.'}
      </div>
      ${warningHtml}
    </div>
    ${swapCount > 0 ? `<button type="button" class="btn-secondary" style="padding:6px 13px; font-size:0.76rem;" onclick="resetWeekSwaps()">Reset ${wk.label}</button>` : ''}
  `;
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
  const dependents = getMealActiveDependents(prevMealId, slots).filter((d) => d.dayIdx !== dayIdx);
  selectSwapMeal(dayIdx, 'v_eatout');
  if (dependents.length > 0) {
    const depNames = dependents.map((d) => SHORT_DAYS[d.dayIdx]).join(', ');
    showToast(`${DAYS_OF_WEEK[dayIdx]} set to No Cooked Meal · ${depNames} groceries auto-adjusted!`);
  } else {
    showToast(`${DAYS_OF_WEEK[dayIdx]}: No Cooked Meal Tonight (groceries updated)`);
  }
}

function renderMeals() {
  const weeks = getAllWeeksMap();
  const wk = weeks[state.week];
  const defSlots = wk.defaultSlots || [];
  const slots = getActiveSlots();
  const grid = document.getElementById('meal-grid');
  grid.innerHTML = '';

  slots.forEach((mealId, dayIdx) => {
    const m = getRecipe(mealId);
    const isNoCook = m.id === 'v_eatout' || m.isNoCook;
    if (state.filter !== 'all') {
      if (state.filter === 'emerson' && (m.emersonBackup || isNoCook)) return;
      if (state.filter !== 'emerson' && m.category !== state.filter) return;
    }

    const isSwapped = defSlots[dayIdx] && defSlots[dayIdx] !== mealId;
    const missingDeps = isNoCook ? [] : getMealMissingDependencies(mealId, slots);
    const rev = getReview(m.id);
    const hasRev = !isNoCook && hasReviewContent(rev);
    let badgeHtml = '';
    if (hasRev) {
      const starText = rev.stars ? `<span class="star-filled">★</span> ${rev.stars}/5` : '';
      const verdictText = rev.verdict ? `${starText ? ' · ' : ''}${rev.verdict}` : '';
      const noteDot = (!starText && !verdictText && rev.notes) ? '✎ Note' : '';
      badgeHtml = `<span class="card-rating-badge">${starText}${verdictText}${noteDot}</span>`;
    }

    const card = document.createElement('article');
    card.className = `meal-card ${isNoCook ? 'is-nocook' : ''}`;
    card.onclick = () => isNoCook ? openSwapModal(dayIdx) : openRecipe(m.id, dayIdx);

    card.innerHTML = `
      <div class="meal-card-media">
        <img src="${IMAGE_SOURCES[m.imgKey] || IMAGE_SOURCES.w2_sun}" alt="${m.title}" loading="lazy" />
        <span class="day-badge">${DAYS_OF_WEEK[dayIdx]}</span>
        ${badgeHtml}
        ${m.repurposeBadge ? `<span class="repurpose-badge">${m.repurposeBadge}</span>` : ''}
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
          <span>${m.pace} ${isSwapped && !isNoCook ? '<span class="swapped-indicator">Swapped</span>' : ''}</span>
          <span class="meal-time">${m.time}</span>
        </div>
        <h3 class="meal-title">${m.title}</h3>
        <p class="meal-blurb">${m.blurb}</p>
        ${missingDeps.length ? `
          <div class="dep-warning-pill">
            ⚠ ${missingDeps[0].label} is off — standalone ingredients added to Groceries
          </div>
        ` : ''}
        <div class="meal-footer">
          <span class="emerson-tag ${m.emersonBackup ? 'backup' : ''}">${isNoCook ? '0 groceries tonight' : `Emerson: ${m.emersonShort}`}</span>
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
  const dayName = DAYS_OF_WEEK[dayIdx];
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
    const aVault = (a.source === 'Custom' || a.source === 'Chef AI' || a.source === 'Swap Vault') ? 1 : 0;
    const bVault = (b.source === 'Custom' || b.source === 'Chef AI' || b.source === 'Swap Vault') ? 1 : 0;
    return bVault - aVault;
  });

  const filters = [
    { id: 'recommended', label: `Best for ${SHORT_DAYS[dayIdx]}` },
    { id: 'vault', label: 'Vault & Custom' },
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
            Currently: <strong>${currentMeal.title}</strong> · Linked meals &amp; Groceries adjust automatically.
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
            <span>Put back ${getRecipe(defMealId).title.split('&')[0].trim()}</span>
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
            ↺ Restore Original (${getRecipe(defMealId).title.split('&')[0].trim()})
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
              <img class="vault-thumb" src="${IMAGE_SOURCES[m.imgKey] || IMAGE_SOURCES.w2_sun}" alt="${m.title}" />
              <div class="vault-info">
                <div class="vault-meta">
                  <span style="color:var(--terracotta); font-weight:700;">${m.source}</span>
                  <span>· ${m.pace}</span>
                  <span>· ${m.time}</span>
                  ${rev.stars ? `<span style="color:var(--terracotta); font-weight:700;">· ★ ${rev.stars}/5</span>` : ''}
                </div>
                <h3 class="vault-title">${m.title}</h3>
                <div style="font-size:0.78rem; color:var(--ink-secondary);">
                  Emerson: ${m.emersonShort}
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
  scheduleCloudPush();
  renderAll();
  if (newMealId !== 'v_eatout') {
    showToast(`${DAYS_OF_WEEK[dayIdx]} updated → Groceries & linked meals adjusted!`);
  }
}

function resetWeekSwaps() {
  const wk = getAllWeeksMap()[state.week];
  if (wk && wk.defaultSlots) {
    state.slots[state.week] = [...wk.defaultSlots];
    scheduleCloudPush();
    renderAll();
    showToast(`Restored original ${wk.label} lineup`);
  }
}

function closeSwapModal() {
  document.getElementById('swap-backdrop').classList.remove('open');
  document.body.style.overflow = '';
}

/* ---------- Recipe Drawer with Ratings, Notes & Swap Button ---------- */

function openRecipe(mealId, dayIdx = null) {
  const m = getRecipe(mealId);
  if (!m) return;

  const rev = getReview(m.id);
  const nytUrl = `https://cooking.nytimes.com/search?q=${encodeURIComponent(m.nytSearch)}`;
  const drawer = document.getElementById('recipe-drawer-content');

  const starsHtml = [1, 2, 3, 4, 5].map((n) => `
    <button type="button" class="star-btn ${rev.stars >= n ? 'active' : ''}"
      onclick="setMealStar('${m.id}', ${n}, ${dayIdx})" aria-label="Rate ${n} stars">★</button>
  `).join('');

  const verdicts = ['Keeper', 'Tweak & Retry', 'Skip Next Time'];
  const verdictsHtml = verdicts.map((v) => `
    <button type="button" class="verdict-chip ${rev.verdict === v ? 'active' : ''}"
      onclick="toggleMealField('${m.id}', 'verdict', '${v}', ${dayIdx})">${v}</button>
  `).join('');

  const emersonOpts = ['Emerson Ate It', 'Partial / Separate', 'Needed Backup'];
  const emersonHtml = emersonOpts.map((v) => `
    <button type="button" class="verdict-chip ${rev.emerson === v ? 'emerson-active' : ''}"
      onclick="toggleMealField('${m.id}', 'emerson', '${v}', ${dayIdx})">${v}</button>
  `).join('');

  const dayLabel = dayIdx !== null ? DAYS_OF_WEEK[dayIdx] : m.source;

  drawer.innerHTML = `
    <div class="drawer-media">
      <img src="${IMAGE_SOURCES[m.imgKey] || IMAGE_SOURCES.w2_sun}" alt="${m.title}" />
      <button type="button" class="drawer-close" onclick="closeRecipe()" aria-label="Close recipe">×</button>
    </div>
    <div class="drawer-body">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
        <div style="flex:1; min-width:220px;">
          <div class="kicker">${dayLabel} · ${m.pace} · ${m.time}</div>
          <h2 class="drawer-title">${m.title}</h2>
        </div>
        ${dayIdx !== null ? `
          <button type="button" class="btn-secondary" style="padding:8px 14px; font-size:0.8rem;"
            onclick="closeRecipe(); openSwapModal(${dayIdx});">
            ⇄ Swap ${SHORT_DAYS[dayIdx]} Dinner
          </button>
        ` : ''}
      </div>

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
          placeholder="Notes for next time (e.g. 'Double the glaze', 'Emerson loved the pork + rice', 'Too much prep for a Tuesday')…"
          oninput="setMealNotes('${m.id}', this.value)">${escapeHtml(rev.notes || '')}</textarea>
      </div>

      <a class="nyt-link-card" href="${nytUrl}" target="_blank" rel="noopener noreferrer">
        <div>
          <div class="nyt-label">Open Recipe in NYT Cooking</div>
          <div class="nyt-name">${m.nytTitle}</div>
        </div>
        <span style="font-size:1.1rem; color: var(--terracotta);">↗</span>
      </a>

      <div class="drawer-block">
        <h4>Low FODMAP &amp; Dietary Swaps</h4>
        <ul>${m.swaps.map((s) => `<li>${s}</li>`).join('')}</ul>
      </div>

      <div class="drawer-block">
        <h4>Key Ingredients</h4>
        <ul>${m.ingredients.map((i) => `<li>${i}</li>`).join('')}</ul>
      </div>

      <div class="drawer-two-col">
        <div class="drawer-block"><h4>Prep &amp; Repurpose</h4><p>${m.repurposeNote}</p></div>
        <div class="drawer-block"><h4>Emerson’s Plate</h4><p>${m.emerson}</p></div>
      </div>

      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button type="button" class="btn-primary" onclick="closeRecipe()">Save &amp; Back</button>
        <button type="button" class="btn-secondary" onclick="closeRecipe(); setView('groceries');">View Groceries</button>
      </div>
    </div>
  `;

  document.getElementById('recipe-backdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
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
  scheduleCloudPush();
  openRecipe(mealId, dayIdx);
  updateReviewCounts();
}

function toggleMealField(mealId, field, value, dayIdx) {
  const r = { ...getReview(mealId) };
  r[field] = r[field] === value ? '' : value;
  r.updatedAt = new Date().toISOString();
  state.reviews[mealId] = r;
  scheduleCloudPush();
  openRecipe(mealId, dayIdx);
  updateReviewCounts();
}

function setMealNotes(mealId, value) {
  const r = { ...getReview(mealId) };
  r.notes = value;
  r.updatedAt = new Date().toISOString();
  state.reviews[mealId] = r;
  scheduleCloudPush();
  updateReviewCounts();
}

/* ---------- Dynamic Auto-Computed Grocery List ---------- */

function computeDynamicAisles() {
  const slots = getActiveSlots();
  const aisleOrder = [
    'Added by Us',
    'Meat & Seafood',
    'Produce',
    'Dairy & Eggs (Hard Cheese & Butter)',
    'Pantry, Pasta & Grains',
    'Emerson Backup Stash (Optional)'
  ];

  const byAisle = {};
  const addRow = (aisle, name, dayShort) => {
    if (!byAisle[aisle]) byAisle[aisle] = new Map();
    const normKey = name.toLowerCase().trim();
    if (byAisle[aisle].has(normKey)) {
      const existing = byAisle[aisle].get(normKey);
      if (dayShort && !existing.days.includes(dayShort)) existing.days.push(dayShort);
    } else {
      const id = `${state.week}_${normKey.replace(/[^a-z0-9]+/g, '_').slice(0, 36)}`;
      byAisle[aisle].set(normKey, { id, name, days: dayShort ? [dayShort] : [] });
    }
  };

  // 1. Custom user items first
  (state.customItems[state.week] || []).forEach((ci) => {
    if (!byAisle['Added by Us']) byAisle['Added by Us'] = new Map();
    byAisle['Added by Us'].set(ci.id, { id: ci.id, name: ci.name, days: ['Added'] });
  });

  // 2. Gather items from the 7 active dinners
  let hasBackupNight = false;
  slots.forEach((mealId, dayIdx) => {
    const m = getRecipe(mealId);
    if (m.id === 'v_eatout' || m.isNoCook) return;
    const dShort = SHORT_DAYS[dayIdx];
    if (m.emersonBackup) hasBackupNight = true;

    (m.groceries || []).forEach((g) => {
      let itemName = g.name;
      // Reverse portion scaling when a linked leftover night is set to No Cooked Meal / swapped out:
      if (m.id === 'w1_sun' && itemName.includes('Whole chicken') && !slots.includes('w1_tue')) {
        itemName = 'Whole chicken (3.5–4 lb — scaled for Sunday only)';
      } else if (m.id === 'w1_wed' && itemName.includes('pork shoulder') && !slots.includes('w1_fri')) {
        itemName = 'Boneless pork shoulder / butt (2.5 lb — scaled for Wed tacos only)';
      } else if (m.id === 'w1_mon' && itemName.toLowerCase().includes('jasmine') && !slots.includes('w1_fri')) {
        itemName = 'Jasmine or long-grain white rice (1 cup dry — single batch)';
      } else if (m.id === 'w2_sun' && itemName.includes('2 Pork tenderloins') && !slots.includes('w2_tue')) {
        itemName = '1 Pork tenderloin (~1.25 lb — scaled for Sunday only)';
      } else if (m.id === 'w2_mon' && itemName.toLowerCase().includes('jasmine') && !slots.includes('w2_tue')) {
        itemName = 'Jasmine or long-grain white rice (1 cup dry — single batch)';
      } else if (m.id === 'w2_wed' && itemName.includes('Ground beef for chili (2 lb)') && !slots.includes('w2_fri')) {
        itemName = 'Ground beef for chili (1.25 lb — scaled for Wed only)';
      }
      addRow(g.aisle, itemName, dShort);
    });

    // Forward dependency adjustment: if an anchor meal was turned off/swapped, auto-add standalone ingredients!
    const missingDeps = getMealMissingDependencies(mealId, slots);
    missingDeps.forEach((dep) => {
      addRow(dep.fallbackAisle, dep.fallbackName, `${dShort} (Adjusted)`);
    });
  });

  if (hasBackupNight) {
    addRow('Emerson Backup Stash (Optional)', 'Chicken nuggets, hot dogs, or personal pizza stash', 'Backup Nights');
  }

  const result = [];
  aisleOrder.forEach((aisleName) => {
    if (byAisle[aisleName] && byAisle[aisleName].size > 0) {
      result.push({
        aisle: aisleName,
        items: Array.from(byAisle[aisleName].values()).map((it) => ({
          id: it.id,
          name: it.name,
          days: it.days.join(' · ')
        }))
      });
    }
  });
  return result;
}

function renderGroceries() {
  const wk = getAllWeeksMap()[state.week];
  document.getElementById('grocery-kicker').textContent = `${wk.label} · Auto-Synced to Your 7 Active Dinners`;

  const container = document.getElementById('aisle-grid');
  container.innerHTML = '';

  const aisles = computeDynamicAisles();
  let total = 0;
  let checkedCount = 0;

  aisles.forEach((group) => {
    const card = document.createElement('div');
    card.className = 'aisle-card';

    const groupChecked = group.items.filter((i) => state.checked.has(i.id)).length;
    total += group.items.length;
    checkedCount += groupChecked;

    card.innerHTML = `
      <h3 class="aisle-title">
        <span>${group.aisle}</span>
        <span class="aisle-count">${groupChecked}/${group.items.length}</span>
      </h3>
      <div class="check-list"></div>
    `;

    const listEl = card.querySelector('.check-list');
    group.items.forEach((item) => {
      const isChecked = state.checked.has(item.id);
      const row = document.createElement('label');
      row.className = `check-row ${isChecked ? 'checked' : ''}`;

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = isChecked;
      cb.onchange = () => {
        if (cb.checked) state.checked.add(item.id);
        else state.checked.delete(item.id);
        scheduleCloudPush();
        renderGroceries();
      };

      const textSpan = document.createElement('span');
      textSpan.className = 'check-text';
      textSpan.innerHTML = `${escapeHtml(item.name)}${item.days ? `<span class="check-days">${escapeHtml(item.days)}</span>` : ''}`;

      row.appendChild(cb);
      row.appendChild(textSpan);
      listEl.appendChild(row);
    });

    container.appendChild(card);
  });

  const remaining = total - checkedCount;
  const pct = total ? Math.round((checkedCount / total) * 100) : 0;
  document.getElementById('progress-fill').style.width = `${pct}%`;
  document.getElementById('progress-label').textContent = `${checkedCount} of ${total} in cart`;
  document.getElementById('desktop-grocery-count').textContent = remaining;
  document.getElementById('mobile-grocery-count').textContent = remaining;
  document.getElementById('pantry-pills').innerHTML = PANTRY_STAPLES.map((p) => `<span class="pantry-pill">${p}</span>`).join('');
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
  scheduleCloudPush();
  renderGroceries();
  showToast(`Added "${val}"`);
}

function uncheckAll() {
  computeDynamicAisles().forEach((g) => g.items.forEach((i) => state.checked.delete(i.id)));
  scheduleCloudPush();
  renderGroceries();
  showToast('Reset cart checkmarks');
}

/* ---------- Ratings & Recipe Vault View ---------- */

function updateReviewCounts() {
  const all = Object.values(getAllRecipesMap());
  const count = all.filter((m) => hasReviewContent(getReview(m.id))).length;
  document.getElementById('desktop-review-count').textContent = count;
  document.getElementById('mobile-review-count').textContent = count;
}

function renderReviewsView() {
  const all = Object.values(getAllRecipesMap());
  const reviewedCount = all.filter((m) => hasReviewContent(getReview(m.id))).length;
  document.getElementById('reviews-count-label').textContent = `${reviewedCount} of ${all.length} recipes rated`;

  const container = document.getElementById('review-cards');
  container.innerHTML = '';

  // Show rated first, then Vault, then Week 2 / Week 1
  const sorted = [...all].sort((a, b) => {
    const ha = hasReviewContent(getReview(a.id)) ? 1 : 0;
    const hb = hasReviewContent(getReview(b.id)) ? 1 : 0;
    if (hb !== ha) return hb - ha;
    return (getReview(b.id).stars || 0) - (getReview(a.id).stars || 0);
  });

  sorted.forEach((m) => {
    const r = getReview(m.id);
    const card = document.createElement('div');
    card.className = 'review-card';
    card.onclick = () => openRecipe(m.id, null);

    const starsStr = r.stars ? '★'.repeat(r.stars) + '☆'.repeat(5 - r.stars) : 'Tap to rate ☆';
    card.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <span style="font-size:0.72rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--terracotta); font-weight:700;">
          ${m.source} · ${m.pace}
        </span>
        <span style="font-size:0.84rem; color:${r.stars ? 'var(--terracotta)' : 'var(--ink-muted)'}; font-weight:600;">
          ${starsStr}
        </span>
      </div>
      <div style="font-family:var(--font-serif); font-size:1.08rem; font-weight:500;">${m.title}</div>
      ${(r.verdict || r.emerson) ? `
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          ${r.verdict ? `<span class="dietary-note" style="background:var(--surface-warm); color:var(--ink);">${r.verdict}</span>` : ''}
          ${r.emerson ? `<span class="dietary-note">${r.emerson}</span>` : ''}
        </div>
      ` : ''}
      <div style="font-size:0.84rem; color:var(--ink-secondary);">
        ${r.notes && r.notes.trim() ? escapeHtml(r.notes.trim()) : 'Tap to rate, add family notes, or inspect recipe…'}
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

  const wkLabel = getAllWeeksMap()[state.week].label;
  const item = {
    ts: new Date().toISOString(),
    author: state.feedbackAuthor,
    context: wkLabel,
    text,
    status: state.syncOnline ? 'Synced to AI Inbox' : 'Saved Locally'
  };

  state.feedback.unshift(item);
  input.value = '';
  scheduleCloudPush(item);
  renderAIView();
  showToast(state.syncOnline ? 'Sent directly to Chef AI Inbox!' : 'Saved to Feedback Feed!');
}

function renderAIView() {
  if (state.aiOverrides && state.aiOverrides.chefBanner) {
    document.getElementById('chef-banner-text').textContent = state.aiOverrides.chefBanner;
  }

  document.getElementById('ai-sync-hint').textContent = state.syncOnline
    ? '● Live Cloud Sync active — Chef AI can read your notes & ratings directly!'
    : 'Saved on device · Connect Cloud Sync (or tap Copy Snapshot) to share with Chef AI.';

  const feed = document.getElementById('feedback-feed');
  if (!state.feedback.length) {
    feed.innerHTML = `<div class="feed-card" style="color:var(--ink-muted); font-size:0.88rem;">No notes queued yet — drop a quick note above anytime during the week!</div>`;
    return;
  }

  feed.innerHTML = state.feedback.map((f) => `
    <div class="feed-card">
      <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.75rem; color:var(--ink-muted);">
        <span><strong style="color:var(--terracotta);">${escapeHtml(f.author || 'Family')}</strong> · ${escapeHtml(f.context || '')}</span>
        <span>${escapeHtml(f.status || 'Saved')}</span>
      </div>
      <div style="font-size:0.9rem; color:var(--ink);">${escapeHtml(f.text)}</div>
    </div>
  `).join('');
}

async function copyFullSnapshotForAI() {
  const wk = getAllWeeksMap()[state.week];
  const slots = getActiveSlots();
  const lines = [`THE FAMILY TABLE — SNAPSHOT FOR CHEF AI (${wk.label})`, ''];

  lines.push('ACTIVE 7-DAY LINEUP (INCLUDING SWAPS):');
  slots.forEach((id, idx) => {
    const m = getRecipe(id);
    const wasSwapped = wk.defaultSlots && wk.defaultSlots[idx] !== id;
    lines.push(`• ${SHORT_DAYS[idx]}: ${m.title}${wasSwapped ? ' [SWAPPED IN]' : ''}`);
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
    ...DAYS_OF_WEEK.map((d, idx) => `<option value="${idx}" ${targetDayIdx === idx ? 'selected' : ''}>Put on ${d} (${getAllWeeksMap()[state.week].label})</option>`)
  ].join('');

  const photoChoices = [
    { key: 'v_steakbites', label: 'Steak & Potatoes' },
    { key: 'sun', label: 'Roast Chicken' },
    { key: 'v_tenders', label: 'Crispy Chicken' },
    { key: 'w2_sun', label: 'Pork & Green Beans' },
    { key: 'w2_mon', label: 'Rice Bowl / Stir-Fry' },
    { key: 'thu', label: 'Pasta & Greens' },
    { key: 'wed', label: 'Tacos / Fajitas' },
    { key: 'v_weddingsoup', label: 'Cozy Soup / Stew' },
    { key: 'v_pizzas', label: 'Crispy Pizza' },
    { key: 'mon', label: 'Shrimp / Seafood' }
  ];

  const drawer = document.getElementById('create-drawer-content');
  drawer.innerHTML = `
    <div class="drawer-body" style="padding-top:24px;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
        <div>
          <div class="kicker">Custom Family Kitchen</div>
          <h2 class="drawer-title" style="font-size:1.45rem;">New Recipe on the Fly</h2>
          <p style="margin:5px 0 0; font-size:0.84rem; color:var(--ink-secondary);">
            Have Chef AI adapt any craving to your Low-FODMAP &amp; Emerson rules, or quick-add your own meal in seconds.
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
              placeholder="e.g., 'Crispy pan-seared salmon with lemon-butter rice and roasted green beans' or 'Slow-cooker shredded chicken tacos (no tomato, zero spice)' or 'Adapt NYT Cooking sheet-pan kielbasa & potatoes'"></textarea>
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
            Chef AI automatically enforces: no onion/garlic cloves/celery/peas, zero spice, hard cheeses &amp; butter only, Emerson notes, and aisle-sorted groceries.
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
            <h4 style="margin-bottom:6px;">Groceries Needed (one per line or comma-separated)</h4>
            <textarea id="fly-manual-groceries" class="notes-textarea"
              placeholder="e.g., 2 ribeye steaks, 3 russet potatoes, 1 head broccoli"></textarea>
          </div>
          <div>
            <h4 style="margin-bottom:6px;">Prep / Low-FODMAP Notes (optional)</h4>
            <input id="fly-manual-notes" class="add-item-input" style="width:100%; border-radius:8px;" type="text"
              placeholder="e.g., Season with garlic powder, kosher salt &amp; herb butter" />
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
  const s = rawName.toLowerCase();
  if (/(chicken|beef|steak|sirloin|ribeye|pork|turkey|shrimp|salmon|fish|sausage|bacon|meat)/.test(s)) return 'Meat & Seafood';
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

  const id = 'user_' + Date.now().toString(36);
  const newRecipe = {
    id,
    source: 'Custom',
    imgKey,
    pace: paceLabels[category] || 'Custom',
    category,
    time: category === 'slow' ? '15m AM · Slow Cook' : '≤45m total',
    title,
    blurb: notes || 'Custom family dinner added on the fly — Low-FODMAP & synced to your Grocery List.',
    nytTitle: `${title} — Family Custom Recipe`,
    nytSearch: title,
    repurposeBadge: 'Custom Recipe',
    repurposeNote: notes || 'Added on the fly.',
    swaps: [notes || 'Season with garlic powder, onion powder, scallion greens, butter, or hard cheeses (no onion/garlic cloves/spice).'],
    ingredients: grocItems.length ? grocItems.map((g) => g.name) : ['See pantry & fridge staples'],
    groceries: grocItems,
    emerson: isBackup ? 'Easy backup option OK tonight.' : 'Family & Emerson friendly — serve components separate.',
    emersonShort: isBackup ? 'Easy Backup OK' : 'Emerson Friendly',
    emersonBackup: isBackup
  };

  state.userMeals[id] = newRecipe;
  if (dayVal !== 'vault') {
    const dayIdx = parseInt(dayVal, 10);
    const slots = [...getActiveSlots()];
    slots[dayIdx] = id;
    state.slots[state.week] = slots;
  }

  closeCreateRecipeModal();
  scheduleCloudPush();
  renderAll();
  showToast(dayVal !== 'vault'
    ? `Added "${title}" to ${DAYS_OF_WEEK[parseInt(dayVal, 10)]} & updated Groceries!`
    : `Saved "${title}" to your Swap Vault!`);
}

function submitAIRecipeOnTheFly(e) {
  e.preventDefault();
  const promptText = document.getElementById('fly-ai-prompt').value.trim();
  if (!promptText) return;
  const dayVal = document.getElementById('fly-ai-day').value;
  const paceVal = document.getElementById('fly-ai-pace').value;
  const wkLabel = getAllWeeksMap()[state.week].label;
  const targetDesc = dayVal === 'vault'
    ? 'save into Swap Vault'
    : `put on ${DAYS_OF_WEEK[parseInt(dayVal, 10)]} of ${wkLabel} (day index ${dayVal})`;

  const structuredText = `[NEW_RECIPE week=${state.week} day=${dayVal} pace=${paceVal}] Create a brand-new Low-FODMAP recipe on the fly (${paceVal}) and ${targetDesc}: ${promptText}`;
  const item = {
    ts: new Date().toISOString(),
    author: state.feedbackAuthor,
    context: `${wkLabel} · New Recipe`,
    text: structuredText,
    status: 'Queued for Cloud Chef AI'
  };

  state.feedback.unshift(item);
  closeCreateRecipeModal();
  scheduleCloudPush(item);
  renderAll();
  showToast('Sent to Cloud Chef AI! New recipe & groceries will sync automatically.');
}

/* ---------- Share Link (Includes Swaps, Groceries, Custom Recipes, Ratings & Sync URL!) ---------- */

function buildSyncUrl() {
  const compactReviews = {};
  Object.entries(state.reviews).forEach(([k, v]) => {
    if (hasReviewContent(v)) compactReviews[k] = v;
  });
  const payload = {
    w: state.week,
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
  const wk = getAllWeeksMap()[state.week];
  const lines = [`THE FAMILY TABLE — ${wk.label.toUpperCase()} GROCERIES`, ''];
  computeDynamicAisles().forEach((g) => {
    const rem = g.items.filter((i) => !state.checked.has(i.id));
    if (rem.length) {
      lines.push(g.aisle.toUpperCase());
      rem.forEach((i) => lines.push(`• ${i.name}${i.days ? ` (${i.days})` : ''}`));
      lines.push('');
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

  // Auto-refresh when unlocking iPhone or switching back to the app (if no modal is open)
  const safeAutoPull = () => {
    if (document.visibilityState === 'visible') {
      const anyModalOpen = ['recipe-backdrop', 'swap-backdrop', 'sync-backdrop', 'create-backdrop']
        .some((id) => {
          const el = document.getElementById(id);
          return el && el.classList.contains('open');
        });
      if (!anyModalOpen) pullFromCloud(true);
    }
  };
  document.addEventListener('visibilitychange', safeAutoPull);
  setInterval(safeAutoPull, 30000);
});
