function SwitchRecipe() {
  display();
}
var recipes = [
  {
    img: "image/Recipe images/images.jpg",
    name: "Chicken Stir-Fry",
    desc: "Quick and healthy stir-fry with colorful vegetables",
    rating: 4.5,
    numOfReviews: 324,
    prepTime: "15",
    cookTime: "15",
    serving: 4,
    difficulty: "Easy",
    cuisine: "Asian",
    nutrition: {
      calories: 320,
      protein: 34,
      carbohydrates: 18,
      fat: 12,
      fiber: 5,
      sodium: 840,
    },
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated",
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
    ],
    chefTips: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch",
    ],
  },
  {
    img: "image/Recipe images/spaghetti-carbonara-1200.jpg",
    name: "Spaghetti Carbonara",
    desc: "Classic Italian pasta with creamy egg sauce, pancetta, and parmesan",
    rating: 4.7,
    numOfReviews: 512,
    prepTime: "10",
    cookTime: "20",
    serving: 4,
    difficulty: "Medium",
    cuisine: "Italian",
    nutrition: {
      calories: 450,
      protein: 24,
      carbohydrates: 52,
      fat: 16,
      fiber: 2,
      sodium: 620,
    },
    ingredients: [
      "400g spaghetti",
      "150g pancetta, diced",
      "3 large eggs",
      "1 cup grated parmesan cheese",
      "2 cloves garlic, minced",
      "Black pepper, freshly ground",
      "Salt to taste",
      "2 tablespoons olive oil",
    ],
    instructions: [
      "Boil salted water and cook spaghetti until al dente.",
      "While pasta cooks, sauté pancetta in olive oil until crispy.",
      "Add minced garlic and cook for 1 minute.",
      "In a bowl, whisk eggs with parmesan cheese and black pepper.",
      "Drain pasta, reserving 1 cup of pasta water.",
      "Off heat, toss hot pasta with pancetta, then add egg mixture, stirring fast.",
      "Add pasta water gradually if needed to loosen the sauce.",
    ],
    chefTips: [
      "Never add eggs while pasta is on direct heat, or they'll scramble",
      "Use freshly grated parmesan, not pre-shredded",
      "Reserve pasta water before draining - it's essential for the sauce",
      "Serve immediately while creamy and hot",
    ],
  },
  {
    img: "image/Recipe images/237005-simple-slow-cooked-korean-beef-soft-tacos-VAT-Beauty-4x3-081767f0eb9c4e34a5619a901f293cf0.jpg",
    name: "Beef Tacos",
    desc: "Crispy tacos loaded with seasoned beef, cheese, and fresh toppings",
    rating: 4.6,
    numOfReviews: 289,
    prepTime: "15",
    cookTime: "15",
    serving: 4,
    difficulty: "Easy",
    cuisine: "Mexican",
    nutrition: {
      calories: 390,
      protein: 26,
      carbohydrates: 30,
      fat: 18,
      fiber: 4,
      sodium: 710,
    },
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 packet taco seasoning",
      "1 cup shredded cheddar cheese",
      "1 cup lettuce, shredded",
      "2 tomatoes, diced",
      "1/2 cup sour cream",
      "1/4 cup salsa",
    ],
    instructions: [
      "Cook ground beef in a pan over medium heat until browned.",
      "Add taco seasoning and water as directed on packet. Simmer 5 minutes.",
      "Warm taco shells in oven for 3-5 minutes.",
      "Fill shells with beef, then top with cheese, lettuce, and tomatoes.",
      "Serve with sour cream and salsa on the side.",
    ],
    chefTips: [
      "Drain excess fat from beef before adding seasoning",
      "Warm shells right before serving so they stay crisp",
      "Let people build their own tacos for variety",
      "Add jalapeños for extra heat",
    ],
  },
  {
    img: "image/Recipe images/imagesdsadasdasdsadas.jpg",
    name: "Vegetable Fried Rice",
    desc: "Simple and colorful fried rice packed with vegetables",
    rating: 4.3,
    numOfReviews: 198,
    prepTime: "10",
    cookTime: "10",
    serving: 3,
    difficulty: "Easy",
    cuisine: "Asian",
    nutrition: {
      calories: 310,
      protein: 8,
      carbohydrates: 55,
      fat: 7,
      fiber: 3,
      sodium: 590,
    },
    ingredients: [
      "3 cups cooked rice, cold",
      "1 cup mixed vegetables (peas, corn, carrots)",
      "2 eggs, beaten",
      "3 tablespoons soy sauce",
      "2 green onions, chopped",
      "2 tablespoons vegetable oil",
      "1 clove garlic, minced",
    ],
    instructions: [
      "Heat oil in a wok over high heat.",
      "Scramble eggs in the wok, then remove and set aside.",
      "Add garlic and mixed vegetables, stir-fry for 2 minutes.",
      "Add cold rice, breaking up clumps, and stir-fry for 3-4 minutes.",
      "Return eggs to wok, add soy sauce and green onions. Toss well.",
    ],
    chefTips: [
      "Use day-old cold rice for best texture",
      "Keep the heat high throughout cooking",
      "Don't overcook the eggs before adding rice",
      "Add shrimp or chicken for a protein boost",
    ],
  },
  {
    img: "image/Recipe images/Margherita-Pizza-deck-oven.jpg.webp",
    name: "Margherita Pizza",
    desc: "Classic Neapolitan pizza with tomato, mozzarella, and basil",
    rating: 4.8,
    numOfReviews: 674,
    prepTime: "25",
    cookTime: "25",
    serving: 2,
    difficulty: "Medium",
    cuisine: "Italian",
    nutrition: {
      calories: 560,
      protein: 22,
      carbohydrates: 68,
      fat: 20,
      fiber: 3,
      sodium: 890,
    },
    ingredients: [
      "1 pizza dough ball",
      "1/2 cup tomato sauce",
      "200g fresh mozzarella, torn",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "Salt to taste",
    ],
    instructions: [
      "Preheat oven to the highest temperature with a pizza stone if available.",
      "Stretch dough into a round shape on a floured surface.",
      "Spread tomato sauce evenly, leaving a border for the crust.",
      "Distribute mozzarella pieces over the sauce.",
      "Bake for 10-12 minutes until crust is golden and cheese is bubbly.",
      "Top with fresh basil and a drizzle of olive oil before serving.",
    ],
    chefTips: [
      "Use a very hot oven for an authentic crispy crust",
      "Don't overload with sauce or toppings",
      "Add basil after baking to keep it fresh and green",
      "Let dough rest at room temperature before stretching",
    ],
  },
  {
    img: "image/Recipe images/grilled-salmon-with-avocado-salsa-7.jpg",
    name: "Grilled Salmon",
    desc: "Flaky grilled salmon with a light lemon herb marinade",
    rating: 4.6,
    numOfReviews: 245,
    prepTime: "10",
    cookTime: "12",
    serving: 2,
    difficulty: "Easy",
    cuisine: "American",
    nutrition: {
      calories: 350,
      protein: 34,
      carbohydrates: 4,
      fat: 21,
      fiber: 1,
      sodium: 420,
    },
    ingredients: [
      "2 salmon fillets",
      "2 tablespoons olive oil",
      "1 lemon, juiced and zested",
      "2 cloves garlic, minced",
      "1 teaspoon dried dill",
      "Salt and pepper to taste",
    ],
    instructions: [
      "Mix olive oil, lemon juice, zest, garlic, and dill in a bowl.",
      "Marinate salmon fillets for at least 10 minutes.",
      "Preheat grill or pan over medium-high heat.",
      "Grill salmon skin-side down for 6 minutes, then flip and cook 4-6 more minutes.",
      "Rest for 2 minutes before serving.",
    ],
    chefTips: [
      "Don't overcook - salmon should be slightly translucent in the center",
      "Let the fish reach room temperature before grilling",
      "Oil the grill grates to prevent sticking",
      "Pair with a simple green salad or steamed vegetables",
    ],
  },
  {
    img: "image/Recipe images/Mushroom Risotto.jpg",
    name: "Mushroom Risotto",
    desc: "Creamy Italian rice dish slow-cooked with mushrooms and parmesan",
    rating: 4.5,
    numOfReviews: 167,
    prepTime: "15",
    cookTime: "35",
    serving: 4,
    difficulty: "Hard",
    cuisine: "Italian",
    nutrition: {
      calories: 410,
      protein: 12,
      carbohydrates: 58,
      fat: 14,
      fiber: 3,
      sodium: 650,
    },
    ingredients: [
      "1.5 cups arborio rice",
      "300g mushrooms, sliced",
      "1 liter vegetable stock, warm",
      "1/2 cup white wine",
      "1 onion, finely chopped",
      "1/2 cup grated parmesan cheese",
      "2 tablespoons butter",
      "2 tablespoons olive oil",
    ],
    instructions: [
      "Sauté mushrooms in olive oil until golden, set aside.",
      "In the same pan, cook onion until soft, then add rice and toast for 1 minute.",
      "Pour in wine and stir until absorbed.",
      "Add warm stock one ladle at a time, stirring constantly until absorbed before adding more.",
      "Continue for about 20 minutes until rice is creamy and al dente.",
      "Stir in mushrooms, butter, and parmesan before serving.",
    ],
    chefTips: [
      "Keep the stock warm throughout the process",
      "Stir frequently to release the rice's starch for creaminess",
      "Add stock gradually - don't rush the process",
      "Finish with extra parmesan and black pepper",
    ],
  },
  {
    img: "image/Recipe images/Horiatiki_salad_SQU.jpg",
    name: "Greek Salad",
    desc: "Fresh and light salad with cucumbers, tomatoes, olives, and feta",
    rating: 4.4,
    numOfReviews: 156,
    prepTime: "10",
    cookTime: "0",
    serving: 4,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    nutrition: {
      calories: 220,
      protein: 6,
      carbohydrates: 12,
      fat: 17,
      fiber: 3,
      sodium: 520,
    },
    ingredients: [
      "3 tomatoes, cut into wedges",
      "1 cucumber, sliced",
      "1/2 red onion, thinly sliced",
      "200g feta cheese, cubed",
      "1/2 cup kalamata olives",
      "3 tablespoons olive oil",
      "1 tablespoon red wine vinegar",
      "1 teaspoon dried oregano",
    ],
    instructions: [
      "Combine tomatoes, cucumber, and red onion in a large bowl.",
      "Add feta cheese and olives on top.",
      "Whisk olive oil, vinegar, and oregano together.",
      "Drizzle dressing over the salad just before serving.",
    ],
    chefTips: [
      "Use ripe, firm tomatoes for the best texture",
      "Don't skip the oregano - it's key to the flavor",
      "Serve immediately after dressing to keep vegetables crisp",
      "Use block feta, not pre-crumbled, for better quality",
    ],
  },
  {
    img: "image/Recipe images/images (1).jpg",
    name: "Lasagna Bolognese",
    desc: "Layered Italian pasta with rich meat sauce and béchamel",
    rating: 4.9,
    numOfReviews: 478,
    prepTime: "30",
    cookTime: "60",
    serving: 6,
    difficulty: "Intermediate",
    cuisine: "Italian",
    nutrition: {
      calories: 620,
      protein: 32,
      carbohydrates: 45,
      fat: 34,
      fiber: 4,
      sodium: 980,
    },
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "2 cups tomato sauce",
      "2 cups béchamel sauce",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "1 cup grated parmesan cheese",
      "2 cups shredded mozzarella",
      "Salt and pepper to taste",
    ],
    instructions: [
      "Cook ground beef with onion and garlic until browned, then add tomato sauce and simmer 20 minutes.",
      "Prepare béchamel sauce until smooth and creamy.",
      "Preheat oven to 180°C.",
      "Layer lasagna sheets, meat sauce, and béchamel in a baking dish, repeating layers.",
      "Top with mozzarella and parmesan cheese.",
      "Bake for 40-45 minutes until golden and bubbly.",
      "Rest for 10 minutes before slicing and serving.",
    ],
    chefTips: [
      "Let the lasagna rest before cutting for clean slices",
      "Don't overfill layers with sauce or it becomes soggy",
      "Cover with foil for the first half of baking to prevent burning",
      "Make béchamel ahead to save time on assembly day",
    ],
  },
  {
    img: "image/Recipe images/ground-beef-stew-2.jpg",
    name: "Slow-Cooked Beef Stew",
    desc: "Hearty beef stew simmered slowly with root vegetables",
    rating: 4.7,
    numOfReviews: 213,
    prepTime: "20",
    cookTime: "120",
    serving: 6,
    difficulty: "Easy",
    cuisine: "American",
    nutrition: {
      calories: 480,
      protein: 36,
      carbohydrates: 28,
      fat: 22,
      fiber: 5,
      sodium: 760,
    },
    ingredients: [
      "1kg beef chuck, cubed",
      "4 carrots, chopped",
      "3 potatoes, cubed",
      "2 onions, chopped",
      "3 cups beef broth",
      "2 tablespoons tomato paste",
      "2 cloves garlic, minced",
      "2 bay leaves",
      "Salt and pepper to taste",
    ],
    instructions: [
      "Sear beef cubes in a pot until browned on all sides.",
      "Add onions and garlic, cook until softened.",
      "Stir in tomato paste, then pour in beef broth.",
      "Add bay leaves and bring to a simmer.",
      "Cover and cook on low heat for 1.5-2 hours until beef is tender.",
      "Add carrots and potatoes in the last 40 minutes of cooking.",
      "Season to taste before serving.",
    ],
    chefTips: [
      "Searing the beef first builds deep flavor",
      "Low and slow cooking is key for tender meat",
      "Add vegetables later so they don't turn mushy",
      "Tastes even better the next day",
    ],
  },
  {
    img: "image/Recipe images/imagesdsdss.jpg",
    name: "Herb Roast Chicken",
    desc: "Whole roasted chicken with garlic, lemon, and fresh herbs",
    rating: 4.8,
    numOfReviews: 356,
    prepTime: "15",
    cookTime: "75",
    serving: 5,
    difficulty: "Medium",
    cuisine: "American",
    nutrition: {
      calories: 410,
      protein: 38,
      carbohydrates: 3,
      fat: 26,
      fiber: 0,
      sodium: 540,
    },
    ingredients: [
      "1 whole chicken (1.5kg)",
      "1 lemon, halved",
      "4 cloves garlic",
      "2 tablespoons butter, softened",
      "1 tablespoon fresh rosemary",
      "1 tablespoon fresh thyme",
      "Salt and pepper to taste",
      "2 tablespoons olive oil",
    ],
    instructions: [
      "Preheat oven to 200°C.",
      "Pat chicken dry and rub with butter, salt, and pepper under and over the skin.",
      "Stuff cavity with lemon halves, garlic cloves, and herbs.",
      "Drizzle olive oil over the chicken and place in a roasting pan.",
      "Roast for 70-80 minutes, basting occasionally, until skin is golden and juices run clear.",
      "Rest for 10 minutes before carving.",
    ],
    chefTips: [
      "Let the chicken come to room temperature before roasting",
      "Basting keeps the skin moist and flavorful",
      "Use a meat thermometer to check for doneness (75°C internal)",
      "Rest the chicken before carving to keep juices in",
    ],
  },
  {
    img: "image/Recipe images/imagdsssssssssssssssssssssssssssssssssssssssssssses.jpg",
    name: "Chicken Biryani",
    desc: "Fragrant spiced rice layered with tender marinated chicken",
    rating: 4.9,
    numOfReviews: 421,
    prepTime: "30",
    cookTime: "45",
    serving: 6,
    difficulty: "Hard",
    cuisine: "Indian",
    nutrition: {
      calories: 540,
      protein: 30,
      carbohydrates: 62,
      fat: 18,
      fiber: 3,
      sodium: 820,
    },
    ingredients: [
      "600g chicken, cut into pieces",
      "3 cups basmati rice",
      "2 onions, thinly sliced",
      "1 cup yogurt",
      "2 tablespoons biryani spice mix",
      "4 cloves garlic, minced",
      "1 tablespoon ginger, grated",
      "A pinch of saffron soaked in warm milk",
      "3 tablespoons ghee",
      "Fresh coriander and mint leaves",
    ],
    instructions: [
      "Marinate chicken with yogurt, garlic, ginger, and spice mix for at least 30 minutes.",
      "Fry sliced onions until golden and crispy, set aside.",
      "Cook marinated chicken until nearly done.",
      "Parboil basmati rice with whole spices until 70% cooked.",
      "Layer rice over chicken, top with fried onions, saffron milk, and herbs.",
      "Cover tightly and cook on low heat for 25-30 minutes to let flavors combine.",
      "Gently fluff and mix before serving.",
    ],
    chefTips: [
      "Marinating longer (overnight) deepens the flavor",
      "Don't skip parboiling the rice separately",
      "Seal the pot tightly to trap steam during the final cook",
      "Let it rest 5 minutes before opening the lid",
    ],
  },
];
var rand;
display();
function display() {
  rand = Math.floor(Math.random() * recipes.length);
  function warningf() {
    var warning = document.getElementById("warning");
    var totalTime =
      Number(recipes[rand].cookTime) + Number(recipes[rand].prepTime);
    if (totalTime >= 45) {
      warning.classList.add("d-flex");
      warning.classList.remove("d-none");
    } else {
      warning.classList.remove("d-flex");
      warning.classList.add("d-none");
    }
  }
  warningf();

  document.getElementById("ratingnum").innerHTML = recipes[rand].rating;
  document.getElementById("numOfReviews").innerHTML =
    `(${recipes[rand].numOfReviews} reviews)`;
  document.getElementById("prepTime").innerHTML =
    recipes[rand].prepTime + " min";
  document.getElementById("cookTime").innerHTML =
    recipes[rand].cookTime + " min";
  document.getElementById("Servings").innerHTML =
    `${recipes[rand].serving} people`;
  document.getElementById("Difficulty").innerHTML = recipes[rand].difficulty;
  document.getElementById("Cuisine").innerHTML = recipes[rand].cuisine;
  document.getElementById("name").innerHTML = recipes[rand].name;
  document.getElementById("desc").innerHTML = recipes[rand].desc;
  var instructionsValue = "";
  var instructionsContent = "";
  for (var i = 0; i < recipes[rand].instructions.length; i++) {
    instructionsValue = recipes[rand].instructions[i];
    instructionsContent += `<div class="d-flex gap-3 align-items-center">
                          <div>
                            <span
                              class="d-flex justify-content-center align-items-center main-orange-bg-2 text-white rounded-4 fs-4 fw-medium"
                              style="width: 50px; height: 50px"
                              >${i + 1}</span
                            >
                          </div>
                          <p>
                            ${instructionsValue}
                          </p>
                        </div>`;
  }
  document.getElementById("instructions").innerHTML = instructionsContent;
  var ingredientsContent = "";
  for (var j = 0; j < recipes[rand].ingredients.length; j++) {
    ingredientsValue = recipes[rand].ingredients[j];
    ingredientsContent += ` <div class="d-flex gap-3 align-items-center">
                          <span
                            class="p-1 main-orange-bg-2 text-white rounded-circle d-flex align-items-center justify-content-center fw-medium fs-6"
                            style="width: 25px; height: 25px"
                            >${j + 1}</span
                          >
                          <p> ${ingredientsValue}</p>
                        </div>`;
  }
  document.getElementById("ingredients").innerHTML = ingredientsContent;

  document.getElementById("Calories").innerHTML =
    recipes[rand].nutrition.calories + " kcal";
  document.getElementById("Protein").innerHTML =
    recipes[rand].nutrition.protein + "g";
  document.getElementById("Carbohydrates").innerHTML =
    recipes[rand].nutrition.carbohydrates + "g";
  document.getElementById("Fat").innerHTML = recipes[rand].nutrition.fat + "g";
  document.getElementById("Fiber").innerHTML =
    recipes[rand].nutrition.fiber + "g";
  document.getElementById("Sodium").innerHTML =
    recipes[rand].nutrition.sodium + " mg";
  var chefTips = "";
  var chefTipsContent = "";
  for (var n = 0; n < recipes[rand].chefTips.length; n++) {
    chefTips = recipes[rand].chefTips[n];
    chefTipsContent += ` <div
                          class="p-3 py-4 d-flex align-items-center rounded-4"
                          id="tips"
                          style="
                            background-color: #fffbeb;
                            border-left: 3px solid#FFBB04 !important;
                          "
                        >
                          <i
                            class="fa-solid fa-circle-check me-2 fs-5"
                            style="color: #e17100"
                          ></i>
                          <p>${chefTips}</p>
                        </div>`;
  }

  document.getElementById("tips").innerHTML = chefTipsContent;

  document.getElementById("img").innerHTML =
    `<img src="${recipes[rand].img}" alt="" />`;
}
