/**
 * FitFuel - Food Database Module
 * Comprehensive food items database with recipes, macros, and health tags
 * Supports BMI-based filtering and dietary preferences
 */

// BMI Range Classifications
const BMI_RANGES = {
    UNDERWEIGHT: { min: 0, max: 18.4, label: 'Underweight', description: 'Calorie surplus recommended' },
    NORMAL: { min: 18.5, max: 24.9, label: 'Normal Weight', description: 'Maintenance diet' },
    OVERWEIGHT: { min: 25, max: 29.9, label: 'Overweight', description: 'Moderate calorie deficit' },
    OBESE: { min: 30, max: 34.9, label: 'Obese (Class I)', description: 'Calorie deficit + exercise' },
    OBESE_2: { min: 35, max: 39.9, label: 'Obese (Class II)', description: 'Significant calorie deficit' },
    OBESE_3: { min: 40, max: Infinity, label: 'Obese (Class III)', description: 'Medical supervision recommended' }
};

// Health Conditions
const HEALTH_CONDITIONS = {
    DIABETES: 'diabetes',
    HEART_DISEASE: 'heart-disease',
    ANEMIA: 'anemia',
    THYROID: 'thyroid',
    LACTOSE_INTOLERANCE: 'lactose-intolerance',
    GLUTEN_INTOLERANCE: 'gluten-intolerance',
    HYPERTENSION: 'hypertension',
    CHOLESTEROL: 'high-cholesterol'
};

// Comprehensive Food Database
const FOOD_DATABASE = [
    // ========== VEGETARIAN FOODS - BREAKFAST ==========
    {
        id: 'veg-breakfast-001',
        name: 'Oatmeal with Berries and Almonds',
        category: 'Veg',
        mealType: 'breakfast',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 350,
        macros: { protein: 12, carbs: 48, fats: 10 },
        healthTags: ['high-fiber', 'antioxidants', 'heart-healthy', 'diabetic-friendly'],
        ingredients: [
            '1 cup rolled oats',
            '1.5 cups water or almond milk',
            '0.5 cup mixed berries (blueberries, strawberries)',
            '2 tablespoons sliced almonds',
            '1 teaspoon honey',
            'Pinch of cinnamon'
        ],
        recipe: [
            'Bring water or milk to a boil in a saucepan.',
            'Add rolled oats and reduce heat to low.',
            'Stir occasionally for 5-7 minutes until creamy.',
            'Transfer to a bowl and top with fresh berries and almonds.',
            'Drizzle with honey and sprinkle cinnamon.',
            'Serve warm.'
        ],
        video: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
        excludeConditions: [],
        prepTime: '10 min'
    },
    {
        id: 'veg-breakfast-002',
        name: 'Vegetable Scrambled Eggs with Whole Wheat Toast',
        category: 'Veg',
        mealType: 'breakfast',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL', 'OVERWEIGHT'],
        calories: 340,
        macros: { protein: 18, carbs: 35, fats: 12 },
        healthTags: ['high-protein', 'vitamin-rich', 'energy-boost'],
        ingredients: [
            '2 large eggs',
            '0.5 cup diced bell peppers (mixed colors)',
            '0.5 cup diced tomatoes',
            '2 tablespoons chopped spinach',
            '1 slice whole wheat bread',
            '1 teaspoon olive oil',
            'Salt and pepper to taste'
        ],
        recipe: [
            'Heat olive oil in a non-stick pan over medium heat.',
            'Add diced bell peppers and sauté for 2 minutes.',
            'Add tomatoes and spinach, cook for 1 minute.',
            'Beat eggs in a bowl with salt and pepper.',
            'Pour eggs into the pan and scramble gently for 3-4 minutes.',
            'Toast the whole wheat bread until golden.',
            'Serve eggs with toasted bread.'
        ],
        excludeConditions: [],
        prepTime: '12 min'
    },
    {
        id: 'veg-breakfast-003',
        name: 'Greek Yogurt Parfait with Granola and Honey',
        category: 'Veg',
        mealType: 'breakfast',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 280,
        macros: { protein: 20, carbs: 32, fats: 6 },
        healthTags: ['high-protein', 'probiotics', 'calcium-rich', 'diabetic-friendly'],
        ingredients: [
            '1 cup Greek yogurt (plain, low-fat)',
            '0.5 cup granola',
            '0.5 cup mixed berries',
            '1 tablespoon raw almonds',
            '1 tablespoon honey',
            'Dash of vanilla extract'
        ],
        recipe: [
            'Pour Greek yogurt into a bowl.',
            'Add a splash of vanilla extract and mix gently.',
            'Layer half the yogurt in a glass or bowl.',
            'Add half the berries and granola.',
            'Layer remaining yogurt, berries, and granola.',
            'Top with almonds and drizzle honey.',
            'Serve immediately or refrigerate for later.'
        ],
        excludeConditions: ['LACTOSE_INTOLERANCE'],
        prepTime: '5 min'
    },
    {
        id: 'veg-breakfast-004',
        name: 'Smoothie Bowl with Fruits and Coconut',
        category: 'Veg',
        mealType: 'breakfast',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL', 'OVERWEIGHT'],
        calories: 400,
        macros: { protein: 15, carbs: 62, fats: 8 },
        healthTags: ['high-carb', 'antioxidants', 'vitamin-c-rich'],
        ingredients: [
            '1 frozen banana',
            '0.5 cup frozen berries',
            '1 cup unsweetened almond milk',
            '0.5 cup Greek yogurt',
            '0.25 cup granola',
            '2 tablespoons shredded coconut',
            '1 tablespoon sliced almonds',
            '1 tablespoon raw honey'
        ],
        recipe: [
            'Blend frozen banana, frozen berries, almond milk, and Greek yogurt until smooth.',
            'Pour the smoothie base into a bowl.',
            'Arrange granola, shredded coconut, almonds, and fresh berries on top.',
            'Drizzle with honey.',
            'Serve immediately with a spoon.'
        ],
        excludeConditions: [],
        prepTime: '8 min'
    },
    {
        id: 'veg-breakfast-005',
        name: 'Chia Seed Pudding with Fruits',
        category: 'Veg',
        mealType: 'breakfast',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 320,
        macros: { protein: 12, carbs: 28, fats: 18 },
        healthTags: ['high-fiber', 'omega-3', 'low-sugar', 'diabetic-friendly'],
        ingredients: [
            '3 tablespoons chia seeds',
            '1 cup unsweetened almond milk',
            '0.5 cup Greek yogurt',
            '0.5 tablespoon honey or agave',
            '0.5 teaspoon vanilla extract',
            '0.5 cup mixed fresh berries',
            'Pinch of sea salt'
        ],
        recipe: [
            'Mix chia seeds, almond milk, Greek yogurt, honey, and vanilla in a bowl.',
            'Stir well to prevent chia seeds from clumping.',
            'Cover and refrigerate for at least 4 hours or overnight.',
            'Stir again before serving and add more milk if needed for desired consistency.',
            'Top with fresh berries.',
            'Serve chilled.'
        ],
        excludeConditions: [],
        prepTime: '5 min (+ 4 hrs chilling)'
    },

    // ========== VEGETARIAN FOODS - LUNCH ==========
    {
        id: 'veg-lunch-001',
        name: 'Chickpea and Quinoa Buddha Bowl',
        category: 'Veg',
        mealType: 'lunch',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 520,
        macros: { protein: 18, carbs: 65, fats: 15 },
        healthTags: ['high-protein', 'complete-protein', 'high-fiber', 'vegan-friendly'],
        ingredients: [
            '0.5 cup cooked quinoa',
            '0.75 cup chickpeas (canned, drained)',
            '1 cup mixed greens (spinach, kale)',
            '0.5 cup diced cucumber',
            '0.5 avocado, sliced',
            '0.25 cup diced tomato',
            '2 tablespoons tahini dressing',
            'Lemon juice, salt, and pepper'
        ],
        recipe: [
            'Cook quinoa according to package instructions and let cool.',
            'Warm chickpeas in a small pan with cumin and paprika.',
            'Arrange mixed greens in a bowl as the base.',
            'Add cooled quinoa in one section.',
            'Add chickpeas, cucumber, avocado, and tomato in separate sections.',
            'Drizzle tahini dressing over the bowl.',
            'Squeeze fresh lemon juice and season with salt and pepper.',
            'Serve at room temperature or chilled.'
        ],
        video: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
        excludeConditions: [],
        prepTime: '20 min'
    },
    {
        id: 'veg-lunch-002',
        name: 'Vegetable Stir-Fry with Brown Rice',
        category: 'Veg',
        mealType: 'lunch',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL', 'OVERWEIGHT'],
        calories: 480,
        macros: { protein: 14, carbs: 72, fats: 12 },
        healthTags: ['high-carb', 'vitamin-rich', 'low-sodium'],
        ingredients: [
            '1 cup cooked brown rice',
            '1.5 cups mixed vegetables (broccoli, bell peppers, carrots, snap peas)',
            '0.5 cup diced tofu or chickpeas',
            '2 cloves garlic, minced',
            '1 teaspoon ginger, minced',
            '2 tablespoons low-sodium soy sauce',
            '1 teaspoon sesame oil',
            '2 teaspoons olive oil',
            'Sesame seeds for garnish'
        ],
        recipe: [
            'Heat olive oil in a large wok or pan over medium-high heat.',
            'Add garlic and ginger, cook for 30 seconds until fragrant.',
            'Add harder vegetables first (carrots, broccoli) and stir-fry for 3 minutes.',
            'Add softer vegetables (bell peppers, snap peas) and stir-fry for 2 minutes.',
            'Add tofu and cook for 1 minute.',
            'Add soy sauce and sesame oil, toss everything together.',
            'Serve over cooked brown rice.',
            'Garnish with sesame seeds.'
        ],
        excludeConditions: [],
        prepTime: '18 min'
    },
    {
        id: 'veg-lunch-003',
        name: 'Falafel and Hummus Wrap',
        category: 'Veg',
        mealType: 'lunch',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
        calories: 560,
        macros: { protein: 16, carbs: 68, fats: 22 },
        healthTags: ['high-protein', 'fiber-rich', 'plant-based'],
        ingredients: [
            '2 homemade falafel balls (or store-bought)',
            '1 large whole wheat tortilla or flatbread',
            '3 tablespoons hummus',
            '1 cup mixed greens (lettuce, spinach)',
            '0.5 cup diced cucumber',
            '0.5 cup diced tomato',
            '2 tablespoons tahini sauce',
            'Lemon juice and salt to taste'
        ],
        recipe: [
            'If making fresh falafel, prepare according to your favorite recipe or bake store-bought.',
            'Warm the tortilla or flatbread.',
            'Spread hummus and tahini sauce evenly on the bread.',
            'Layer mixed greens, falafel balls, cucumber, and tomato.',
            'Squeeze fresh lemon juice over the filling.',
            'Roll tightly, cut in half, and serve.',
            'Pair with a side salad if desired.'
        ],
        excludeConditions: [],
        prepTime: '15 min'
    },
    {
        id: 'veg-lunch-004',
        name: 'Vegetable Soup with Lentils',
        category: 'Veg',
        mealType: 'lunch',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 380,
        macros: { protein: 18, carbs: 58, fats: 5 },
        healthTags: ['high-protein', 'high-fiber', 'iron-rich', 'low-fat'],
        ingredients: [
            '1 cup red or green lentils',
            '2 cups vegetable broth',
            '1 medium carrot, diced',
            '1 medium onion, diced',
            '2 cloves garlic, minced',
            '1 can (14 oz) diced tomatoes',
            '1 teaspoon cumin',
            '1 bay leaf',
            'Salt and pepper to taste',
            'Olive oil for cooking'
        ],
        recipe: [
            'Rinse lentils and pick out any debris.',
            'Heat olive oil in a large pot over medium heat.',
            'Sauté onion, carrot, and garlic for 3 minutes until softened.',
            'Add lentils, vegetable broth, and diced tomatoes.',
            'Add cumin and bay leaf.',
            'Bring to a boil, then reduce heat and simmer for 25-30 minutes until lentils are tender.',
            'Season with salt and pepper to taste.',
            'Serve hot with crusty bread or crackers.'
        ],
        excludeConditions: [],
        prepTime: '35 min'
    },

    // ========== VEGETARIAN FOODS - DINNER ==========
    {
        id: 'veg-dinner-001',
        name: 'Paneer Tikka with Mint Rice',
        category: 'Veg',
        mealType: 'dinner',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
        calories: 580,
        macros: { protein: 22, carbs: 64, fats: 18 },
        healthTags: ['high-protein', 'calcium-rich', 'indian-cuisine'],
        ingredients: [
            '200g paneer, cubed',
            '0.5 cup Greek yogurt',
            '1 tablespoon ginger-garlic paste',
            '2 teaspoons garam masala',
            '1 teaspoon turmeric',
            'Juice of 1 lemon',
            '1 cup basmati rice',
            'Fresh mint leaves',
            'Salt and pepper to taste',
            'Skewers for grilling'
        ],
        recipe: [
            'Cook basmati rice with fresh mint leaves.',
            'Mix yogurt, ginger-garlic paste, garam masala, turmeric, and lemon juice.',
            'Marinate paneer cubes in this mixture for 20 minutes.',
            'Thread paneer onto skewers and grill or bake at 400°F for 12-15 minutes.',
            'Serve tikka over mint rice.',
            'Garnish with fresh cilantro and lemon wedges.'
        ],
        video: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
        excludeConditions: ['LACTOSE_INTOLERANCE'],
        prepTime: '30 min'
    },
    {
        id: 'veg-dinner-002',
        name: 'Baked Tofu with Roasted Vegetables and Quinoa',
        category: 'Veg',
        mealType: 'dinner',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 450,
        macros: { protein: 20, carbs: 48, fats: 15 },
        healthTags: ['high-protein', 'complete-protein', 'vegan-friendly', 'low-sodium'],
        ingredients: [
            '200g firm tofu, pressed and cubed',
            '1 cup cooked quinoa',
            '1 cup broccoli florets',
            '1 cup diced bell peppers',
            '0.5 cup diced sweet potato',
            '2 tablespoons olive oil',
            '1 teaspoon smoked paprika',
            '1 teaspoon garlic powder',
            'Salt and pepper to taste'
        ],
        recipe: [
            'Preheat oven to 400°F.',
            'Toss tofu cubes with olive oil, paprika, garlic powder, salt, and pepper.',
            'Spread on one side of a baking sheet.',
            'Toss vegetables with remaining olive oil and seasonings.',
            'Spread vegetables on the other side of the baking sheet.',
            'Bake for 25 minutes, stirring halfway through.',
            'Serve baked tofu and vegetables over quinoa.',
            'Drizzle with tahini sauce if desired.'
        ],
        excludeConditions: [],
        prepTime: '35 min'
    },
    {
        id: 'veg-dinner-003',
        name: 'Eggplant Parmesan with Whole Wheat Pasta',
        category: 'Veg',
        mealType: 'dinner',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
        calories: 520,
        macros: { protein: 20, carbs: 58, fats: 18 },
        healthTags: ['italian-cuisine', 'antioxidants', 'fiber-rich'],
        ingredients: [
            '1 medium eggplant, sliced',
            '2 cups marinara sauce',
            '1 cup mozzarella cheese, shredded',
            '0.5 cup parmesan cheese, grated',
            '0.5 cup whole wheat pasta (cooked)',
            '1 egg, beaten',
            '0.5 cup whole wheat breadcrumbs',
            'Olive oil for cooking',
            'Fresh basil and oregano'
        ],
        recipe: [
            'Salt eggplant slices and let sit for 10 minutes to remove moisture.',
            'Pat dry with paper towels.',
            'Dip slices in beaten egg, then coat with breadcrumbs.',
            'Pan-fry in olive oil until golden on both sides, about 8 minutes total.',
            'Preheat oven to 375°F.',
            'Spread marinara sauce in a baking dish.',
            'Layer fried eggplant, mozzarella, and parmesan.',
            'Repeat layers and finish with cheese.',
            'Bake for 25-30 minutes until bubbly and golden.',
            'Serve with whole wheat pasta and fresh basil.'
        ],
        excludeConditions: [],
        prepTime: '50 min'
    },

    // ========== NON-VEGETARIAN FOODS - BREAKFAST ==========
    {
        id: 'non-veg-breakfast-001',
        name: 'Turkey and Egg Breakfast Sandwich',
        category: 'Non-Veg',
        mealType: 'breakfast',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 380,
        macros: { protein: 28, carbs: 32, fats: 14 },
        healthTags: ['high-protein', 'low-carb', 'energy-boost'],
        ingredients: [
            '2 slices whole wheat bread',
            '2 slices lean turkey breast',
            '1 large egg',
            '1 slice low-fat cheese (optional)',
            '1 tomato slice',
            '1 leaf lettuce',
            '1 teaspoon mustard',
            'Salt and pepper to taste'
        ],
        recipe: [
            'Toast the whole wheat bread until golden.',
            'Fry the egg sunny-side up or over-easy in a non-stick pan.',
            'Warm the turkey slices in the pan.',
            'Spread mustard on one slice of toast.',
            'Layer turkey, egg, cheese, tomato, and lettuce on the toast.',
            'Top with the second slice of bread.',
            'Cut diagonally and serve immediately.'
        ],
        excludeConditions: [],
        prepTime: '10 min'
    },
    {
        id: 'non-veg-breakfast-002',
        name: 'Salmon with Whole Grain Toast and Avocado',
        category: 'Non-Veg',
        mealType: 'breakfast',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
        calories: 420,
        macros: { protein: 24, carbs: 38, fats: 16 },
        healthTags: ['omega-3', 'high-protein', 'heart-healthy'],
        ingredients: [
            '100g smoked salmon',
            '2 slices whole grain bread',
            '0.5 avocado',
            '1 tablespoon cream cheese',
            '1 lemon wedge',
            'Fresh dill',
            'Capers (optional)',
            'Salt and pepper to taste'
        ],
        recipe: [
            'Toast the whole grain bread until crispy.',
            'Spread cream cheese on each slice.',
            'Layer smoked salmon on the toast.',
            'Top with thinly sliced avocado.',
            'Sprinkle fresh dill and capers.',
            'Squeeze lemon juice over the top.',
            'Season with salt and pepper.',
            'Serve immediately.'
        ],
        excludeConditions: [],
        prepTime: '8 min'
    },

    // ========== NON-VEGETARIAN FOODS - LUNCH ==========
    {
        id: 'non-veg-lunch-001',
        name: 'Grilled Chicken Breast with Brown Rice and Broccoli',
        category: 'Non-Veg',
        mealType: 'lunch',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 580,
        macros: { protein: 42, carbs: 58, fats: 8 },
        healthTags: ['high-protein', 'low-fat', 'muscle-building'],
        ingredients: [
            '150g chicken breast, skinless',
            '1 cup cooked brown rice',
            '1.5 cups broccoli florets',
            '1 tablespoon olive oil',
            '1 teaspoon lemon juice',
            '1 teaspoon garlic powder',
            'Salt, pepper, and paprika to taste'
        ],
        recipe: [
            'Preheat grill or grill pan to medium-high heat.',
            'Season chicken breast with garlic powder, salt, pepper, and paprika.',
            'Grill for 6-7 minutes on each side until cooked through (internal temp 165°F).',
            'Let rest for 3 minutes, then slice.',
            'Steam or boil broccoli for 4-5 minutes until tender-crisp.',
            'Cook brown rice according to package instructions.',
            'Toss broccoli with lemon juice and olive oil.',
            'Arrange chicken, rice, and broccoli on a plate.',
            'Serve hot.'
        ],
        video: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
        excludeConditions: [],
        prepTime: '22 min'
    },
    {
        id: 'non-veg-lunch-002',
        name: 'Tuna Salad with Olive Oil Dressing',
        category: 'Non-Veg',
        mealType: 'lunch',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 420,
        macros: { protein: 32, carbs: 28, fats: 18 },
        healthTags: ['omega-3', 'high-protein', 'low-calorie'],
        ingredients: [
            '150g canned tuna (in water, drained)',
            '2 cups mixed greens',
            '0.5 cup diced cucumber',
            '0.5 cup diced tomato',
            '0.25 red onion, sliced',
            '2 tablespoons olive oil',
            '1 tablespoon balsamic vinegar',
            '1 teaspoon lemon juice',
            'Salt and pepper to taste',
            'Fresh herbs (optional)'
        ],
        recipe: [
            'Flake the canned tuna in a bowl.',
            'Arrange mixed greens in a large bowl.',
            'Top with tuna, cucumber, tomato, and red onion.',
            'Whisk together olive oil, balsamic vinegar, and lemon juice.',
            'Drizzle dressing over the salad.',
            'Toss gently to combine.',
            'Season with salt, pepper, and fresh herbs.',
            'Serve immediately.'
        ],
        excludeConditions: [],
        prepTime: '10 min'
    },
    {
        id: 'non-veg-lunch-003',
        name: 'Lean Beef with Quinoa and Mixed Vegetables',
        category: 'Non-Veg',
        mealType: 'lunch',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
        calories: 620,
        macros: { protein: 44, carbs: 58, fats: 16 },
        healthTags: ['high-protein', 'iron-rich', 'muscle-building'],
        ingredients: [
            '150g lean ground beef (93% lean)',
            '0.75 cup cooked quinoa',
            '1 cup mixed vegetables (carrots, peas, zucchini)',
            '1 tablespoon olive oil',
            '1 teaspoon garlic powder',
            '1 teaspoon cumin',
            'Salt and pepper to taste',
            'Fresh cilantro (optional)'
        ],
        recipe: [
            'Heat olive oil in a large skillet over medium-high heat.',
            'Add ground beef and cook until browned, breaking it up as it cooks, about 5-7 minutes.',
            'Drain excess fat if needed.',
            'Add mixed vegetables and cook for 3 minutes.',
            'Season with garlic powder, cumin, salt, and pepper.',
            'Stir in cooked quinoa and heat through for 2 minutes.',
            'Garnish with fresh cilantro.',
            'Serve hot.'
        ],
        excludeConditions: [],
        prepTime: '25 min'
    },

    // ========== NON-VEGETARIAN FOODS - DINNER ==========
    {
        id: 'non-veg-dinner-001',
        name: 'Baked Salmon with Sweet Potato and Asparagus',
        category: 'Non-Veg',
        mealType: 'dinner',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 550,
        macros: { protein: 38, carbs: 48, fats: 16 },
        healthTags: ['omega-3', 'high-protein', 'heart-healthy', 'vitamin-d'],
        ingredients: [
            '150g salmon fillet',
            '1 medium sweet potato',
            '1 cup asparagus spears',
            '1 tablespoon olive oil',
            '1 teaspoon lemon zest',
            '1 teaspoon garlic powder',
            'Salt and pepper to taste',
            'Fresh herbs (dill or parsley)'
        ],
        recipe: [
            'Preheat oven to 400°F.',
            'Cut sweet potato into wedges and toss with 0.5 tablespoon olive oil.',
            'Place on a baking sheet and roast for 15 minutes.',
            'Brush salmon fillet with remaining olive oil and season with lemon zest, garlic powder, salt, and pepper.',
            'Add salmon to the baking sheet along with asparagus spears.',
            'Roast for another 12-15 minutes until salmon is cooked through.',
            'Serve hot, garnished with fresh herbs.'
        ],
        video: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
        excludeConditions: [],
        prepTime: '35 min'
    },
    {
        id: 'non-veg-dinner-002',
        name: 'Turkey Meatballs with Whole Wheat Pasta',
        category: 'Non-Veg',
        mealType: 'dinner',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 520,
        macros: { protein: 36, carbs: 62, fats: 10 },
        healthTags: ['high-protein', 'lean-meat', 'low-fat'],
        ingredients: [
            '200g lean ground turkey',
            '1 cup whole wheat pasta',
            '1.5 cups marinara sauce',
            '1 egg',
            '0.5 cup whole wheat breadcrumbs',
            '2 cloves garlic, minced',
            '1 teaspoon Italian seasoning',
            'Salt and pepper to taste',
            'Fresh basil for garnish'
        ],
        recipe: [
            'Preheat oven to 375°F.',
            'Mix ground turkey, egg, breadcrumbs, garlic, Italian seasoning, salt, and pepper.',
            'Form into 12 meatballs.',
            'Place on a baking sheet and bake for 18-20 minutes until cooked through.',
            'Cook pasta according to package instructions.',
            'Heat marinara sauce in a saucepan.',
            'Add cooked meatballs to the sauce.',
            'Drain pasta and toss with meatball sauce.',
            'Serve hot, garnished with fresh basil and grated parmesan.'
        ],
        excludeConditions: [],
        prepTime: '30 min'
    },
    {
        id: 'non-veg-dinner-003',
        name: 'Grilled Fish Fillet with Roasted Vegetables',
        category: 'Non-Veg',
        mealType: 'dinner',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 480,
        macros: { protein: 40, carbs: 42, fats: 12 },
        healthTags: ['high-protein', 'omega-3', 'low-fat', 'heart-healthy'],
        ingredients: [
            '150g white fish fillet (cod or tilapia)',
            '1 cup roasted vegetables mix (zucchini, bell pepper, carrots)',
            '1 cup wild rice',
            '1 tablespoon olive oil',
            '1 teaspoon lemon juice',
            '0.5 teaspoon paprika',
            'Salt, pepper, and fresh herbs to taste'
        ],
        recipe: [
            'Cook wild rice according to package instructions.',
            'Preheat grill or grill pan to medium-high heat.',
            'Brush fish with olive oil and season with paprika, salt, and pepper.',
            'Grill for 4-5 minutes per side until cooked through.',
            'Toss vegetables with olive oil and roast at 400°F for 20 minutes.',
            'Drizzle fish with fresh lemon juice.',
            'Arrange fish, rice, and vegetables on a plate.',
            'Garnish with fresh herbs and serve.'
        ],
        excludeConditions: [],
        prepTime: '35 min'
    },

    // ========== SNACKS ==========
    {
        id: 'snack-001',
        name: 'Greek Yogurt with Berries',
        category: 'Veg',
        mealType: 'snack',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 180,
        macros: { protein: 18, carbs: 20, fats: 2 },
        healthTags: ['high-protein', 'probiotics', 'low-fat', 'calcium-rich'],
        ingredients: [
            '1 cup Greek yogurt (plain, low-fat)',
            '0.5 cup mixed berries',
            '1 tablespoon honey (optional)'
        ],
        recipe: [
            'Pour Greek yogurt into a bowl.',
            'Top with fresh mixed berries.',
            'Drizzle with honey if desired.',
            'Serve immediately.'
        ],
        video: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
        excludeConditions: ['LACTOSE_INTOLERANCE'],
        prepTime: '2 min'
    },
    {
        id: 'snack-002',
        name: 'Mixed Nuts and Dried Fruits',
        category: 'Veg',
        mealType: 'snack',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
        calories: 220,
        macros: { protein: 8, carbs: 20, fats: 12 },
        healthTags: ['energy-boost', 'antioxidants', 'heart-healthy'],
        ingredients: [
            '0.25 cup raw almonds',
            '0.25 cup raw cashews',
            '2 tablespoons dried cranberries',
            '2 tablespoons dried raisins'
        ],
        recipe: [
            'Mix almonds, cashews, dried cranberries, and raisins in a bowl.',
            'Portion into containers for on-the-go snacking.',
            'Serve at room temperature.'
        ],
        excludeConditions: [],
        prepTime: '5 min'
    },
    {
        id: 'snack-003',
        name: 'Hummus and Vegetable Sticks',
        category: 'Veg',
        mealType: 'snack',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 150,
        macros: { protein: 6, carbs: 16, fats: 6 },
        healthTags: ['high-fiber', 'low-calorie', 'fiber-rich'],
        ingredients: [
            '0.25 cup homemade or store-bought hummus',
            '1 medium carrot, cut into sticks',
            '1 medium cucumber, cut into sticks',
            '0.5 cup celery sticks',
            '0.5 red bell pepper, cut into strips'
        ],
        recipe: [
            'Prepare vegetables by washing and cutting into sticks or strips.',
            'Place hummus in a small bowl.',
            'Arrange vegetable sticks around the hummus.',
            'Serve as a dipping snack.'
        ],
        excludeConditions: [],
        prepTime: '8 min'
    },
    {
        id: 'snack-004',
        name: 'Protein Bar with Fruit',
        category: 'Non-Veg',
        mealType: 'snack',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 250,
        macros: { protein: 12, carbs: 30, fats: 8 },
        healthTags: ['high-protein', 'energy-boost', 'convenient'],
        ingredients: [
            '1 protein bar (store-bought)',
            '1 medium apple or banana'
        ],
        recipe: [
            'Select a protein bar of your choice.',
            'Pair with a fresh apple or banana.',
            'Eat as needed for a quick energy boost.',
            'Stay hydrated with water.'
        ],
        excludeConditions: [],
        prepTime: '1 min'
    },
    // ========== ADDITIONAL BREAKFAST OPTIONS ==========
    {
        id: 'veg-breakfast-006',
        name: 'Greek Yogurt Parfait with Honey',
        category: 'Veg',
        mealType: 'breakfast',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL', 'OVERWEIGHT'],
        calories: 280,
        macros: { protein: 15, carbs: 35, fats: 6 },
        healthTags: ['probiotic', 'high-protein', 'calcium-rich', 'diabetic-friendly'],
        ingredients: [
            '1 cup Greek yogurt (plain)',
            '0.5 cup mixed berries',
            '2 tablespoons granola',
            '1 teaspoon honey',
            '1 teaspoon chia seeds'
        ],
        recipe: [
            'Pour Greek yogurt into a bowl.',
            'Top with mixed berries.',
            'Sprinkle granola and chia seeds.',
            'Drizzle with honey.',
            'Mix gently and serve immediately.'
        ],
        excludeConditions: ['lactose-intolerance'],
        prepTime: '5 min'
    },
    {
        id: 'veg-breakfast-007',
        name: 'Whole Wheat Toast with Avocado',
        category: 'Veg',
        mealType: 'breakfast',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 320,
        macros: { protein: 10, carbs: 28, fats: 18 },
        healthTags: ['heart-healthy', 'high-fiber', 'potassium-rich'],
        ingredients: [
            '2 slices whole wheat bread',
            '1 ripe avocado',
            '1 tomato, sliced',
            'Black pepper and sea salt',
            '0.5 lemon, for juice'
        ],
        recipe: [
            'Toast the whole wheat bread until golden brown.',
            'Cut avocado in half, remove pit, and scoop flesh.',
            'Mash avocado in a bowl with lemon juice, salt, and pepper.',
            'Spread mashed avocado on toast.',
            'Top with tomato slices and serve immediately.'
        ],
        excludeConditions: [],
        prepTime: '10 min'
    },
    {
        id: 'veg-breakfast-008',
        name: 'Smoothie Bowl with Nuts',
        category: 'Veg',
        mealType: 'breakfast',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
        calories: 350,
        macros: { protein: 12, carbs: 45, fats: 12 },
        healthTags: ['antioxidants', 'energy-boost', 'fruit-rich'],
        ingredients: [
            '1 cup mixed frozen berries',
            '1 banana',
            '0.5 cup Greek yogurt',
            '0.5 cup almond milk',
            '2 tablespoons mixed nuts',
            '1 tablespoon honey'
        ],
        recipe: [
            'Blend frozen berries, banana, yogurt, and almond milk.',
            'Pour smoothie into a bowl.',
            'Top with granola, nuts, and honey.',
            'Serve with a spoon and enjoy.'
        ],
        excludeConditions: ['lactose-intolerance'],
        prepTime: '8 min'
    },
    {
        id: 'veg-breakfast-009',
        name: 'Vegetable Omelet with Cheese',
        category: 'Veg',
        mealType: 'breakfast',
        bmiRanges: ['NORMAL', 'OVERWEIGHT'],
        calories: 290,
        macros: { protein: 18, carbs: 8, fats: 20 },
        healthTags: ['high-protein', 'low-carb', 'calcium-rich'],
        ingredients: [
            '2 eggs',
            '0.5 cup bell peppers (mixed colors)',
            '0.5 cup mushrooms, sliced',
            '0.25 cup onions, diced',
            '0.25 cup cheese',
            '1 teaspoon olive oil',
            'Salt and pepper'
        ],
        recipe: [
            'Heat olive oil in a non-stick pan.',
            'Sauté peppers, mushrooms, and onions until soft.',
            'Beat eggs with salt and pepper.',
            'Pour eggs over vegetables.',
            'Once set, add cheese and fold omelet in half.',
            'Serve hot.'
        ],
        excludeConditions: ['lactose-intolerance'],
        prepTime: '12 min'
    },
    {
        id: 'veg-breakfast-010',
        name: 'Chickpea Breakfast Curry',
        category: 'Veg',
        mealType: 'breakfast',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 310,
        macros: { protein: 14, carbs: 38, fats: 10 },
        healthTags: ['high-fiber', 'high-protein', 'plant-based', 'diabetic-friendly'],
        ingredients: [
            '1 can chickpeas, drained',
            '1 cup spinach',
            '1 small tomato, diced',
            '1 small onion, diced',
            '1 teaspoon turmeric',
            '1 teaspoon cumin',
            '1 tablespoon coconut oil'
        ],
        recipe: [
            'Heat coconut oil in a pan.',
            'Add onion and tomato, cook until soft.',
            'Add turmeric and cumin, stir well.',
            'Add chickpeas and spinach.',
            'Cook for 5 minutes until spinach wilts.',
            'Serve hot with whole wheat bread.'
        ],
        excludeConditions: [],
        prepTime: '15 min'
    },
    // ========== ADDITIONAL LUNCH OPTIONS ==========
    {
        id: 'veg-lunch-005',
        name: 'Quinoa Buddha Bowl',
        category: 'Veg',
        mealType: 'lunch',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 420,
        macros: { protein: 16, carbs: 52, fats: 14 },
        healthTags: ['high-fiber', 'complete-protein', 'gluten-free'],
        ingredients: [
            '1 cup cooked quinoa',
            '1 cup roasted chickpeas',
            '1 cup mixed greens',
            '0.5 cup roasted vegetables',
            '0.25 cup tahini dressing',
            'Pumpkin seeds for topping'
        ],
        recipe: [
            'Cook quinoa according to package directions.',
            'Roast chickpeas with spices at 400°F for 20 minutes.',
            'Arrange greens in a bowl.',
            'Add quinoa and roasted vegetables.',
            'Drizzle with tahini dressing.',
            'Top with pumpkin seeds and serve.'
        ],
        excludeConditions: [],
        prepTime: '30 min'
    },
    {
        id: 'veg-lunch-006',
        name: 'Lentil and Vegetable Soup',
        category: 'Veg',
        mealType: 'lunch',
        bmiRanges: ['OVERWEIGHT', 'OBESE', 'OBESE_2'],
        calories: 280,
        macros: { protein: 14, carbs: 38, fats: 4 },
        healthTags: ['high-fiber', 'low-fat', 'heart-healthy', 'diabetic-friendly'],
        ingredients: [
            '1 cup red lentils',
            '4 cups vegetable broth',
            '1 carrot, chopped',
            '2 celery stalks, chopped',
            '1 onion, diced',
            '2 garlic cloves, minced',
            'Turmeric and cumin to taste'
        ],
        recipe: [
            'Heat broth in a large pot.',
            'Add chopped vegetables and lentils.',
            'Bring to boil, then simmer for 20 minutes.',
            'Add spices and continue cooking until lentils are soft.',
            'Blend partially for creamier texture if desired.',
            'Serve hot with whole grain bread.'
        ],
        excludeConditions: [],
        prepTime: '35 min'
    },
    {
        id: 'veg-lunch-007',
        name: 'Falafel Wrap with Tahini',
        category: 'Veg',
        mealType: 'lunch',
        bmiRanges: ['NORMAL', 'UNDERWEIGHT'],
        calories: 450,
        macros: { protein: 14, carbs: 48, fats: 20 },
        healthTags: ['plant-based', 'high-fiber', 'energy-boost'],
        ingredients: [
            '1 can chickpeas',
            '0.25 cup flour',
            '1 onion, minced',
            '2 garlic cloves, minced',
            '1 whole wheat wrap',
            '3 tablespoons tahini sauce',
            'Lettuce and tomato'
        ],
        recipe: [
            'Blend chickpeas with onion, garlic, and spices.',
            'Form into balls and bake at 375°F for 20 minutes.',
            'Warm the wrap and spread tahini sauce.',
            'Fill with falafel, lettuce, and tomato.',
            'Roll tightly and serve.'
        ],
        excludeConditions: [],
        prepTime: '25 min'
    },
    {
        id: 'veg-lunch-008',
        name: 'Spinach and Paneer Curry',
        category: 'Veg',
        mealType: 'lunch',
        bmiRanges: ['NORMAL', 'UNDERWEIGHT'],
        calories: 380,
        macros: { protein: 22, carbs: 15, fats: 24 },
        healthTags: ['high-protein', 'calcium-rich', 'iron-rich'],
        ingredients: [
            '2 cups fresh spinach',
            '200g paneer cheese, cubed',
            '1 onion, diced',
            '1 tomato, pureed',
            '2 tablespoons yogurt',
            '1 tablespoon ghee',
            'Spices: ginger, garlic, turmeric, garam masala'
        ],
        recipe: [
            'Heat ghee in a pan.',
            'Sauté onions until golden.',
            'Add ginger-garlic paste and cook.',
            'Add tomato puree and spices.',
            'Add spinach and cook until wilted.',
            'Add paneer cubes and yogurt.',
            'Simmer for 5 minutes and serve with rice.'
        ],
        excludeConditions: ['lactose-intolerance'],
        prepTime: '20 min'
    },
    // ========== ADDITIONAL DINNER OPTIONS ==========
    {
        id: 'veg-dinner-004',
        name: 'Brown Rice and Tofu Stir Fry',
        category: 'Veg',
        mealType: 'dinner',
        bmiRanges: ['OVERWEIGHT', 'OBESE', 'OBESE_2'],
        calories: 380,
        macros: { protein: 18, carbs: 42, fats: 12 },
        healthTags: ['high-protein', 'low-fat', 'plant-based'],
        ingredients: [
            '1 cup cooked brown rice',
            '200g firm tofu, cubed',
            '1 cup broccoli florets',
            '1 bell pepper, sliced',
            '2 tablespoons soy sauce',
            '1 tablespoon sesame oil',
            '2 garlic cloves, minced'
        ],
        recipe: [
            'Cook brown rice if not already done.',
            'Heat sesame oil in a wok or large pan.',
            'Add tofu and stir fry until golden.',
            'Add vegetables and garlic.',
            'Cook until vegetables are tender-crisp.',
            'Add soy sauce and mix well.',
            'Serve over brown rice.'
        ],
        excludeConditions: [],
        prepTime: '25 min'
    },
    {
        id: 'veg-dinner-005',
        name: 'Baked Sweet Potato with Beans',
        category: 'Veg',
        mealType: 'dinner',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 360,
        macros: { protein: 13, carbs: 56, fats: 6 },
        healthTags: ['high-fiber', 'low-fat', 'vitamin-rich', 'diabetes-friendly'],
        ingredients: [
            '2 medium sweet potatoes',
            '1 can black beans, drained',
            '0.5 cup corn',
            '1 bell pepper, diced',
            '2 tablespoons lime juice',
            '1 tablespoon olive oil',
            'Cilantro for garnish'
        ],
        recipe: [
            'Bake sweet potatoes at 400°F for 25-30 minutes.',
            'Mix black beans, corn, bell pepper, lime juice, and oil.',
            'Cut open baked potatoes and fluff inside.',
            'Top with bean mixture.',
            'Garnish with cilantro and serve.'
        ],
        excludeConditions: [],
        prepTime: '35 min'
    },
    {
        id: 'veg-dinner-006',
        name: 'Vegetable Biryani',
        category: 'Veg',
        mealType: 'dinner',
        bmiRanges: ['NORMAL', 'UNDERWEIGHT'],
        calories: 420,
        macros: { protein: 12, carbs: 58, fats: 12 },
        healthTags: ['complete-meal', 'aromatic', 'traditional'],
        ingredients: [
            '1.5 cups basmati rice',
            '1 potato, diced',
            '1 cup carrots, diced',
            '0.5 cup peas',
            '1 onion, sliced',
            '3 tablespoons ghee',
            'Spices: bay leaves, cinnamon, cloves, cardamom'
        ],
        recipe: [
            'Soak rice for 20 minutes.',
            'Heat ghee and fry onions until golden.',
            'Add diced vegetables and cook for 5 minutes.',
            'Add soaked rice and sauté for 2 minutes.',
            'Add water (1.5 cups) and spices.',
            'Cover and cook until rice is done.',
            'Serve hot with a side of yogurt.'
        ],
        excludeConditions: [],
        prepTime: '45 min'
    },
    {
        id: 'veg-dinner-007',
        name: 'Grilled Vegetable Skewers with Couscous',
        category: 'Veg',
        mealType: 'dinner',
        bmiRanges: ['NORMAL', 'OVERWEIGHT'],
        calories: 340,
        macros: { protein: 11, carbs: 45, fats: 10 },
        healthTags: ['low-fat', 'grilled', 'vegetable-rich'],
        ingredients: [
            '1 cup zucchini chunks',
            '1 cup bell pepper chunks',
            '1 cup mushrooms',
            '1 cup cherry tomatoes',
            '1 cup cooked couscous',
            '2 tablespoons olive oil',
            'Lemon and herbs'
        ],
        recipe: [
            'Thread vegetables onto skewers alternately.',
            'Brush with olive oil and lemon juice.',
            'Grill over medium heat for 10-12 minutes.',
            'Prepare couscous according to package directions.',
            'Serve skewers over couscous.',
            'Garnish with fresh herbs.'
        ],
        excludeConditions: [],
        prepTime: '20 min'
    },
    // ========== NON-VEG BREAKFAST ==========
    {
        id: 'non-veg-breakfast-003',
        name: 'Scrambled Eggs with Bacon',
        category: 'Non-Veg',
        mealType: 'breakfast',
        bmiRanges: ['NORMAL', 'UNDERWEIGHT'],
        calories: 380,
        macros: { protein: 24, carbs: 8, fats: 28 },
        healthTags: ['high-protein', 'low-carb', 'energy-boost'],
        ingredients: [
            '3 eggs',
            '3 strips bacon',
            '2 slices whole wheat toast',
            '1 tomato, sliced',
            'Butter and salt'
        ],
        recipe: [
            'Cook bacon in a skillet until crispy.',
            'Remove bacon and keep warm.',
            'Beat eggs with salt and pour into same pan.',
            'Scramble eggs until cooked through.',
            'Toast whole wheat bread.',
            'Plate eggs, bacon, toast, and tomato slices.'
        ],
        excludeConditions: ['heart-disease', 'high-cholesterol'],
        prepTime: '12 min'
    },
    {
        id: 'non-veg-breakfast-004',
        name: 'Salmon and Egg Breakfast',
        category: 'Non-Veg',
        mealType: 'breakfast',
        bmiRanges: ['NORMAL', 'OVERWEIGHT'],
        calories: 420,
        macros: { protein: 28, carbs: 15, fats: 28 },
        healthTags: ['omega-3', 'high-protein', 'heart-healthy'],
        ingredients: [
            '100g smoked salmon',
            '2 eggs',
            '1 cup spinach',
            '1 whole wheat English muffin',
            '1 teaspoon butter'
        ],
        recipe: [
            'Toast English muffin.',
            'Heat butter and cook spinach until wilted.',
            'Fry or poach eggs to preference.',
            'Layer muffin with salmon, spinach, and eggs.',
            'Serve immediately while hot.'
        ],
        excludeConditions: [],
        prepTime: '10 min'
    },
    // ========== NON-VEG LUNCH ==========
    {
        id: 'non-veg-lunch-004',
        name: 'Grilled Chicken Breast with Quinoa',
        category: 'Non-Veg',
        mealType: 'lunch',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 420,
        macros: { protein: 35, carbs: 42, fats: 8 },
        healthTags: ['high-protein', 'low-fat', 'lean-meat'],
        ingredients: [
            '150g chicken breast',
            '1 cup cooked quinoa',
            '1 cup roasted vegetables',
            '2 tablespoons lemon juice',
            '1 tablespoon olive oil',
            'Herbs and spices'
        ],
        recipe: [
            'Marinate chicken in lemon juice, oil, and herbs.',
            'Grill chicken for 6-7 minutes per side.',
            'Prepare quinoa as per package directions.',
            'Roast vegetables at 400°F for 20 minutes.',
            'Plate and serve together.'
        ],
        excludeConditions: [],
        prepTime: '20 min'
    },
    {
        id: 'non-veg-lunch-005',
        name: 'Fish Curry with Brown Rice',
        category: 'Non-Veg',
        mealType: 'lunch',
        bmiRanges: ['NORMAL', 'OVERWEIGHT'],
        calories: 440,
        macros: { protein: 32, carbs: 45, fats: 12 },
        healthTags: ['omega-3', 'high-protein', 'heart-healthy'],
        ingredients: [
            '150g fish fillet',
            '1 cup cooked brown rice',
            '1 cup coconut milk',
            '1 tomato, diced',
            '1 onion, diced',
            'Curry paste and spices'
        ],
        recipe: [
            'Heat oil and sauté onion.',
            'Add curry paste and cook for 1 minute.',
            'Add tomato and cook until soft.',
            'Add fish and simmer for 5 minutes.',
            'Add coconut milk and spices.',
            'Serve over brown rice.'
        ],
        excludeConditions: [],
        prepTime: '20 min'
    },
    {
        id: 'non-veg-lunch-006',
        name: 'Chicken Tikka Salad',
        category: 'Non-Veg',
        mealType: 'lunch',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 350,
        macros: { protein: 32, carbs: 18, fats: 16 },
        healthTags: ['high-protein', 'low-carb', 'spicy'],
        ingredients: [
            '150g chicken breast',
            '0.5 cup Greek yogurt',
            '3 tablespoons tikka paste',
            '2 cups mixed greens',
            '0.5 cucumber, sliced',
            '1 tomato, diced'
        ],
        recipe: [
            'Marinate chicken in yogurt and tikka paste for 30 minutes.',
            'Grill chicken until cooked through.',
            'Cut into bite-sized pieces.',
            'Toss with mixed greens, cucumber, and tomato.',
            'Serve with extra yogurt on the side.'
        ],
        excludeConditions: ['lactose-intolerance'],
        prepTime: '35 min'
    },
    // ========== NON-VEG DINNER ==========
    {
        id: 'non-veg-dinner-004',
        name: 'Lean Turkey Meatballs with Pasta',
        category: 'Non-Veg',
        mealType: 'dinner',
        bmiRanges: ['NORMAL', 'OVERWEIGHT'],
        calories: 420,
        macros: { protein: 34, carbs: 48, fats: 10 },
        healthTags: ['lean-meat', 'high-protein', 'low-fat'],
        ingredients: [
            '200g ground turkey',
            '1 cup whole wheat pasta',
            '0.5 cup tomato sauce',
            '1 egg',
            '0.25 cup breadcrumbs',
            'Garlic and herbs'
        ],
        recipe: [
            'Mix ground turkey, egg, breadcrumbs, and seasonings.',
            'Form into meatballs.',
            'Bake at 375°F for 15 minutes.',
            'Cook pasta according to package directions.',
            'Heat tomato sauce and add meatballs.',
            'Serve sauce and meatballs over pasta.'
        ],
        excludeConditions: [],
        prepTime: '25 min'
    },
    {
        id: 'non-veg-dinner-005',
        name: 'Baked Cod with Vegetables',
        category: 'Non-Veg',
        mealType: 'dinner',
        bmiRanges: ['OVERWEIGHT', 'OBESE', 'OBESE_2'],
        calories: 320,
        macros: { protein: 32, carbs: 22, fats: 10 },
        healthTags: ['low-fat', 'white-fish', 'heart-healthy', 'lean-protein'],
        ingredients: [
            '150g cod fillet',
            '1 cup broccoli',
            '1 carrot, sliced',
            '1 lemon',
            '1 tablespoon olive oil',
            'Herbs and spices'
        ],
        recipe: [
            'Place cod on parchment paper.',
            'Arrange vegetables around the fish.',
            'Drizzle with olive oil and lemon juice.',
            'Season with herbs and spices.',
            'Bake at 400°F for 15 minutes.',
            'Serve with whole grain side.'
        ],
        excludeConditions: [],
        prepTime: '18 min'
    },
    {
        id: 'non-veg-dinner-006',
        name: 'Shrimp and Bell Pepper Stir Fry',
        category: 'Non-Veg',
        mealType: 'dinner',
        bmiRanges: ['NORMAL', 'OVERWEIGHT'],
        calories: 310,
        macros: { protein: 30, carbs: 20, fats: 12 },
        healthTags: ['low-calorie', 'high-protein', 'seafood'],
        ingredients: [
            '200g large shrimp',
            '1 red bell pepper, sliced',
            '1 yellow bell pepper, sliced',
            '1 onion, sliced',
            '2 garlic cloves, minced',
            '2 tablespoons soy sauce',
            '1 tablespoon sesame oil'
        ],
        recipe: [
            'Heat sesame oil in a wok or large pan.',
            'Add garlic and cook for 30 seconds.',
            'Add shrimp and cook until pink.',
            'Add bell peppers and onion.',
            'Stir fry for 3-4 minutes until vegetables soften.',
            'Add soy sauce and toss well.',
            'Serve with brown rice or noodles.'
        ],
        excludeConditions: [],
        prepTime: '15 min'
    },
    // ========== ADDITIONAL SNACKS ==========
    {
        id: 'snack-005',
        name: 'Boiled Chickpeas',
        category: 'Veg',
        mealType: 'snack',
        bmiRanges: ['OVERWEIGHT', 'OBESE'],
        calories: 180,
        macros: { protein: 12, carbs: 20, fats: 4 },
        healthTags: ['high-protein', 'high-fiber', 'plant-based'],
        ingredients: [
            '1 can chickpeas, drained',
            '1 teaspoon olive oil',
            '0.5 teaspoon salt',
            '0.5 teaspoon paprika',
            'Lime juice'
        ],
        recipe: [
            'Rinse and drain chickpeas.',
            'Toss with olive oil, salt, and paprika.',
            'Roast at 375°F for 20 minutes.',
            'Squeeze lime juice over top.',
            'Eat as a crunchy snack.'
        ],
        excludeConditions: [],
        prepTime: '25 min'
    },
    {
        id: 'snack-006',
        name: 'Cottage Cheese with Berries',
        category: 'Veg',
        mealType: 'snack',
        bmiRanges: ['NORMAL', 'OVERWEIGHT'],
        calories: 160,
        macros: { protein: 14, carbs: 18, fats: 3 },
        healthTags: ['high-protein', 'low-fat', 'calcium-rich'],
        ingredients: [
            '0.5 cup cottage cheese',
            '0.5 cup mixed berries',
            '1 teaspoon honey'
        ],
        recipe: [
            'Place cottage cheese in a bowl.',
            'Top with mixed berries.',
            'Drizzle with honey.',
            'Mix gently and serve.'
        ],
        excludeConditions: ['lactose-intolerance'],
        prepTime: '2 min'
    },
    {
        id: 'snack-007',
        name: 'Whole Grain Crackers with Peanut Butter',
        category: 'Veg',
        mealType: 'snack',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
        calories: 220,
        macros: { protein: 9, carbs: 22, fats: 12 },
        healthTags: ['whole-grain', 'energy-boost', 'protein-rich'],
        ingredients: [
            '6 whole grain crackers',
            '2 tablespoons peanut butter',
            '1 banana'
        ],
        recipe: [
            'Spread peanut butter on crackers.',
            'Slice banana.',
            'Top crackers with banana slices.',
            'Serve immediately.'
        ],
        excludeConditions: [],
        prepTime: '3 min'
    },
    {
        id: 'snack-008',
        name: 'Hard Boiled Eggs',
        category: 'Non-Veg',
        mealType: 'snack',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 140,
        macros: { protein: 12, carbs: 1, fats: 10 },
        healthTags: ['high-protein', 'portable', 'low-carb'],
        ingredients: [
            '2 large eggs',
            'Salt and pepper'
        ],
        recipe: [
            'Place eggs in a pot with water.',
            'Bring to boil.',
            'Remove from heat and cover for 10 minutes.',
            'Cool in ice bath.',
            'Peel and season with salt and pepper.'
        ],
        excludeConditions: ['high-cholesterol'],
        prepTime: '15 min'
    },
    {
        id: 'snack-009',
        name: 'Grilled Chicken Strips',
        category: 'Non-Veg',
        mealType: 'snack',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 160,
        macros: { protein: 22, carbs: 0, fats: 8 },
        healthTags: ['high-protein', 'low-fat', 'portable'],
        ingredients: [
            '100g chicken breast',
            '1 tablespoon olive oil',
            'Salt, pepper, and spices'
        ],
        recipe: [
            'Cut chicken breast into strips.',
            'Season with salt, pepper, and spices.',
            'Grill for 6-8 minutes until cooked.',
            'Cool and serve as a portable snack.'
        ],
        excludeConditions: [],
        prepTime: '12 min'
    },
    {
        id: 'snack-010',
        name: 'Dark Chocolate with Almonds',
        category: 'Veg',
        mealType: 'snack',
        bmiRanges: ['NORMAL', 'UNDERWEIGHT'],
        calories: 200,
        macros: { protein: 6, carbs: 18, fats: 12 },
        healthTags: ['antioxidants', 'heart-healthy', 'mood-boost'],
        ingredients: [
            '1 oz dark chocolate (70%)',
            '0.25 cup almonds'
        ],
        recipe: [
            'Break dark chocolate into small pieces.',
            'Mix with almonds in a small bowl.',
            'Enjoy as a satisfying snack.'
        ],
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        excludeConditions: [],
        prepTime: '1 min'
    },

    // ========== ADDITIONAL VEGETARIAN FOODS ==========
    {
        id: 'veg-lunch-005',
        name: 'Lentil Dal with Basmati Rice',
        category: 'Veg',
        mealType: 'lunch',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 480,
        macros: { protein: 18, carbs: 72, fats: 8 },
        healthTags: ['high-protein', 'iron-rich', 'fiber-rich', 'vegan-friendly'],
        ingredients: [
            '0.75 cup red lentils',
            '3 cups vegetable broth',
            '1 medium onion, diced',
            '3 cloves garlic, minced',
            '1 tablespoon ginger, minced',
            '2 teaspoons cumin seeds',
            '1 teaspoon turmeric',
            '2 tablespoons ghee or oil',
            '1 cup basmati rice',
            'Fresh cilantro',
            'Salt to taste'
        ],
        recipe: [
            'Cook basmati rice according to package directions.',
            'Heat ghee in a pot and temper with cumin seeds.',
            'Add onions, garlic, and ginger, sauté until golden.',
            'Add turmeric and lentils, stir well.',
            'Pour in vegetable broth and bring to boil.',
            'Reduce heat and simmer 20-25 minutes until lentils are tender.',
            'Season with salt.',
            'Serve dal over rice, garnished with cilantro.'
        ],
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        excludeConditions: [],
        prepTime: '35 min'
    },
    {
        id: 'veg-dinner-004',
        name: 'Vegetable Biryani',
        category: 'Veg',
        mealType: 'dinner',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
        calories: 520,
        macros: { protein: 14, carbs: 78, fats: 12 },
        healthTags: ['aromatic', 'complete-meal', 'festival-food'],
        ingredients: [
            '1.5 cups basmati rice',
            '1 cup mixed vegetables',
            '4 onions (2 fried, 2 caramelized)',
            '3 tablespoons ghee',
            '1 tablespoon ginger-garlic paste',
            '2 green chilies',
            'Garam masala, bay leaves, cardamom',
            'Fresh mint and cilantro',
            'Yogurt',
            'Salt and pepper'
        ],
        recipe: [
            'Heat ghee and fry half the onions until golden.',
            'Add ginger-garlic paste and green chilies, cook briefly.',
            'Add mixed vegetables and cook until 50% done.',
            'Add soaked rice and remaining fried onions.',
            'Add warm water and spices.',
            'Cover and cook on medium heat for 8-10 minutes.',
            'Reduce heat to low and cook for 12-15 minutes until rice is tender.',
            'Let rest covered for 5 minutes.',
            'Garnish with caramelized onions, mint, and cilantro.'
        ],
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        excludeConditions: [],
        prepTime: '45 min'
    },
    {
        id: 'veg-snack-011',
        name: 'Hummus with Vegetable Sticks',
        category: 'Veg',
        mealType: 'snack',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 180,
        macros: { protein: 8, carbs: 16, fats: 9 },
        healthTags: ['fiber-rich', 'vegan-friendly', 'calcium-rich'],
        ingredients: [
            '0.5 cup chickpeas (canned)',
            '2 tablespoons tahini',
            '2 tablespoons lemon juice',
            '1 clove garlic',
            '1 tablespoon olive oil',
            '2 carrots',
            '2 celery stalks',
            '1 bell pepper',
            'Salt and paprika'
        ],
        recipe: [
            'Blend chickpeas, tahini, lemon juice, garlic, and olive oil until smooth.',
            'Season with salt and paprika to taste.',
            'Chop vegetables into sticks.',
            'Transfer hummus to a serving bowl.',
            'Arrange vegetable sticks around the hummus.',
            'Serve with pita chips or crackers.'
        ],
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        excludeConditions: [],
        prepTime: '15 min'
    },
    {
        id: 'veg-breakfast-006',
        name: 'Spinach and Feta Omelet',
        category: 'Veg',
        mealType: 'breakfast',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 320,
        macros: { protein: 22, carbs: 8, fats: 22 },
        healthTags: ['high-protein', 'calcium-rich', 'iron-rich'],
        ingredients: [
            '3 large eggs',
            '1.5 cups fresh spinach (chopped)',
            '0.25 cup crumbled feta cheese',
            '0.5 red onion (sliced)',
            '1 tablespoon olive oil',
            'Salt, pepper, and oregano'
        ],
        recipe: [
            'Heat olive oil in a non-stick pan over medium heat.',
            'Add onions and sauté until softened.',
            'Add spinach and cook until wilted.',
            'Beat eggs in a bowl with salt and pepper.',
            'Pour eggs over vegetables and cook until partially set.',
            'Fold omelet in half and add feta cheese.',
            'Cook until set and slide onto a plate.',
            'Serve warm.'
        ],
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        excludeConditions: ['LACTOSE_INTOLERANCE'],
        prepTime: '12 min'
    },

    // ========== ADDITIONAL NON-VEGETARIAN FOODS ==========
    {
        id: 'non-veg-lunch-004',
        name: 'Shrimp Curry with Brown Rice',
        category: 'Non-Veg',
        mealType: 'lunch',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 480,
        macros: { protein: 34, carbs: 54, fats: 10 },
        healthTags: ['high-protein', 'omega-3', 'low-fat', 'iodine-rich'],
        ingredients: [
            '200g medium shrimp, cleaned',
            '1 cup cooked brown rice',
            '0.5 cup coconut milk (light)',
            '1 medium onion, diced',
            '4 cloves garlic, minced',
            '1 tablespoon ginger, minced',
            '2 teaspoons curry powder',
            '1 cup spinach',
            '1 tablespoon coconut oil',
            'Lime juice, salt, and pepper'
        ],
        recipe: [
            'Heat coconut oil in a large pan.',
            'Sauté onion, garlic, and ginger until fragrant.',
            'Add curry powder and stir for 1 minute.',
            'Add shrimp and cook for 2 minutes per side.',
            'Pour in light coconut milk and simmer for 5 minutes.',
            'Add spinach and cook until wilted.',
            'Season with lime juice, salt, and pepper.',
            'Serve over cooked brown rice.'
        ],
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        excludeConditions: [],
        prepTime: '20 min'
    },
    {
        id: 'non-veg-dinner-002',
        name: 'Turkey Meatballs with Marinara and Zucchini Noodles',
        category: 'Non-Veg',
        mealType: 'dinner',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 420,
        macros: { protein: 38, carbs: 32, fats: 12 },
        healthTags: ['high-protein', 'low-fat', 'low-carb', 'lean-meat'],
        ingredients: [
            '300g lean ground turkey',
            '0.5 cup whole wheat breadcrumbs',
            '1 egg',
            '3 cloves garlic, minced',
            '2 cups marinara sauce',
            '3 cups zucchini (spiralized)',
            '2 tablespoons olive oil',
            'Fresh basil, salt, and pepper'
        ],
        recipe: [
            'Mix ground turkey, breadcrumbs, egg, and garlic.',
            'Form into 12 meatballs.',
            'Heat olive oil in a pan and brown meatballs on all sides.',
            'Add marinara sauce and simmer for 12-15 minutes.',
            'Spiralize zucchini and lightly sauté in a separate pan for 3-4 minutes.',
            'Serve meatballs and sauce over zucchini noodles.',
            'Garnish with fresh basil.'
        ],
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        excludeConditions: [],
        prepTime: '30 min'
    },
    {
        id: 'non-veg-breakfast-003',
        name: 'Egg White Scramble with Chicken Sausage',
        category: 'Non-Veg',
        mealType: 'breakfast',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 280,
        macros: { protein: 32, carbs: 12, fats: 10 },
        healthTags: ['high-protein', 'low-fat', 'muscle-building'],
        ingredients: [
            '4 egg whites',
            '2 chicken sausage links',
            '1 cup spinach',
            '0.5 cup mushrooms, diced',
            '1 tablespoon olive oil',
            'Salt, pepper, and paprika'
        ],
        recipe: [
            'Cook chicken sausage according to package instructions.',
            'Slice into bite-sized pieces.',
            'Heat olive oil in a pan over medium heat.',
            'Add mushrooms and cook for 3 minutes.',
            'Add spinach and cook until wilted.',
            'Beat egg whites in a bowl.',
            'Pour egg whites into the pan and scramble until set.',
            'Fold in sausage pieces.',
            'Season and serve hot.'
        ],
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        excludeConditions: ['high-cholesterol'],
        prepTime: '10 min'
    },
    {
        id: 'non-veg-lunch-005',
        name: 'Mediterranean Fish with Roasted Vegetables',
        category: 'Non-Veg',
        mealType: 'lunch',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL', 'OVERWEIGHT'],
        calories: 520,
        macros: { protein: 40, carbs: 38, fats: 18 },
        healthTags: ['omega-3', 'heart-healthy', 'vitamin-d'],
        ingredients: [
            '180g white fish fillet (cod or tilapia)',
            '1 medium zucchini, sliced',
            '1 bell pepper, diced',
            '1 cup cherry tomatoes',
            '0.5 cup new potatoes',
            '2 tablespoons olive oil',
            '1 lemon, sliced',
            'Herbs (oregano, thyme)',
            'Garlic, salt, and pepper'
        ],
        recipe: [
            'Preheat oven to 400°F.',
            'Toss vegetables with 1 tablespoon olive oil and herbs.',
            'Spread on a baking sheet.',
            'Place fish on top, drizzle with remaining olive oil.',
            'Season with salt, pepper, and garlic.',
            'Top with lemon slices.',
            'Bake for 18-20 minutes until fish is cooked and flakes easily.',
            'Serve hot.'
        ],
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        excludeConditions: [],
        prepTime: '25 min'
    },
    {
        id: 'veg-lunch-006',
        name: 'Sweet Potato and Black Bean Burrito',
        category: 'Veg',
        mealType: 'lunch',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL', 'OVERWEIGHT'],
        calories: 480,
        macros: { protein: 16, carbs: 72, fats: 12 },
        healthTags: ['high-fiber', 'plant-based', 'iron-rich'],
        ingredients: [
            '1 large whole wheat tortilla',
            '1 medium sweet potato (roasted)',
            '0.75 cup black beans (canned)',
            '0.5 cup shredded cheese',
            '0.5 avocado, sliced',
            '0.5 cup salsa',
            '1 tablespoon Greek yogurt',
            'Fresh cilantro',
            'Lime juice'
        ],
        recipe: [
            'Roast sweet potato cubes at 425°F for 20 minutes.',
            'Warm black beans in a pan.',
            'Warm the tortilla.',
            'Spread Greek yogurt on the tortilla.',
            'Layer roasted sweet potato, black beans, cheese, and avocado.',
            'Roll tightly and serve with salsa on the side.',
            'Garnish with cilantro and lime juice.'
        ],
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        excludeConditions: [],
        prepTime: '30 min'
    },
    {
        id: 'non-veg-snack-010',
        name: 'Tuna Salad Sandwich',
        category: 'Non-Veg',
        mealType: 'snack',
        bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
        calories: 320,
        macros: { protein: 24, carbs: 32, fats: 10 },
        healthTags: ['omega-3', 'high-protein', 'portable'],
        ingredients: [
            '100g canned tuna (drained)',
            '2 slices whole wheat bread',
            '1 tablespoon low-fat mayo',
            '0.5 celery stalk, chopped',
            '0.5 red onion, minced',
            '1 cup mixed greens',
            '1 tomato slice',
            'Lemon juice, salt, and pepper'
        ],
        recipe: [
            'Mix canned tuna with mayo, celery, and red onion.',
            'Season with lemon juice, salt, and pepper.',
            'Toast the bread.',
            'Layer greens and tomato on one slice of toast.',
            'Spread tuna mixture on top.',
            'Cover with second slice of toast.',
            'Serve with a side of fruit or vegetables.'
        ],
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        excludeConditions: [],
        prepTime: '8 min'
    },
    {
        id: 'veg-breakfast-007',
        name: 'Protein Pancakes with Berries',
        category: 'Veg',
        mealType: 'breakfast',
        bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
        calories: 420,
        macros: { protein: 20, carbs: 56, fats: 10 },
        healthTags: ['high-protein', 'antioxidants', 'energy-boost'],
        ingredients: [
            '1 cup oat flour',
            '1 scoop vanilla protein powder',
            '2 eggs',
            '0.5 cup unsweetened almond milk',
            '1 teaspoon baking powder',
            '0.5 teaspoon vanilla extract',
            '0.5 cup mixed berries',
            '1 tablespoon honey',
            'Cooking spray'
        ],
        recipe: [
            'Mix oat flour, protein powder, baking powder in a bowl.',
            'Whisk eggs, almond milk, and vanilla in another bowl.',
            'Combine wet and dry ingredients to form a batter.',
            'Heat a non-stick pan with cooking spray.',
            'Pour batter in small portions and cook 2-3 minutes per side.',
            'Top with fresh berries and drizzle with honey.',
            'Serve warm.'
        ],
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        excludeConditions: [],
        prepTime: '15 min'
    }
];

// Function to get BMI category
function getBMICategory(bmi) {
    if (bmi < BMI_RANGES.UNDERWEIGHT.max) return 'UNDERWEIGHT';
    if (bmi < BMI_RANGES.NORMAL.max) return 'NORMAL';
    if (bmi < BMI_RANGES.OVERWEIGHT.max) return 'OVERWEIGHT';
    if (bmi < BMI_RANGES.OBESE.max) return 'OBESE';
    if (bmi < BMI_RANGES.OBESE_2.max) return 'OBESE_2';
    return 'OBESE_3';
}

// Function to filter foods by BMI and dietary preferences
function filterFoodsByPreferences(bmi, dietaryPreference = 'both', healthConditions = []) {
    const bmiCategory = getBMICategory(bmi);
    
    return FOOD_DATABASE.filter(food => {
        // Filter by BMI range
        if (!food.bmiRanges.includes(bmiCategory)) return false;
        
        // Filter by dietary preference
        if (dietaryPreference === 'veg' && food.category !== 'Veg') return false;
        if (dietaryPreference === 'non-veg' && food.category !== 'Non-Veg') return false;
        
        // Filter by health conditions (exclude foods not suitable for conditions)
        if (healthConditions.length > 0) {
            // Normalize condition strings for tolerant comparison
            const normalize = s => String(s || '').toLowerCase().replace(/[_\s]/g, '-');
            const normalizedFoodExcludes = (food.excludeConditions || []).map(normalize);
            for (let condition of healthConditions) {
                if (normalizedFoodExcludes.includes(normalize(condition))) {
                    return false;
                }
            }
        }
        
        return true;
    });
}

// Function to get daily calorie target based on BMI
function getCalorieTarget(bmi, weight, goal = 'maintain') {
    const bmiCategory = getBMICategory(bmi);
    const baseCalories = weight * 25;
    let categoryMultiplier = 1.2; // default maintenance

    if (bmiCategory === 'UNDERWEIGHT') categoryMultiplier = 1.4; // Surplus
    else if (bmiCategory === 'NORMAL') categoryMultiplier = 1.2; // Maintenance
    else if (bmiCategory === 'OVERWEIGHT') categoryMultiplier = 0.9; // Mild deficit
    else if (bmiCategory === 'OBESE' || bmiCategory === 'OBESE_2') categoryMultiplier = 0.75; // Moderate deficit
    else categoryMultiplier = 0.65; // Significant deficit

    let target = baseCalories * categoryMultiplier;

    // Adjust based on explicit goal preference
    const g = String(goal || '').toLowerCase();
    if (g === 'gain' || g === 'weight-gain') target = Math.round(target * 1.1);
    if (g === 'loss' || g === 'weight-loss') target = Math.round(target * 0.9);

    return Math.round(target);
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        FOOD_DATABASE,
        BMI_RANGES,
        HEALTH_CONDITIONS,
        getBMICategory,
        filterFoodsByPreferences,
        getCalorieTarget
    };
}
