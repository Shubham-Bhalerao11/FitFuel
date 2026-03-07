/**
 * ======================================================
 * FITFUEL COMPREHENSIVE FOOD DATABASE
 * 50+ Foods with Images, Recipes, YouTube Links & Health Conditions
 * ======================================================
 */

const EXPANDED_FOOD_DATABASE = {
    // UNDERWEIGHT VEGETARIAN MEALS (High Calories - 2400/day)
    uw_veg_high_cal_1: {
        id: 'uw_veg_high_cal_1',
        name: 'Paneer Butter Masala with Naan',
        category: 'Veg',
        bmiCategory: 'UNDERWEIGHT',
        mealType: 'dinner',
        calories: 650,
        prepTime: '35 mins',
        imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=4LQkEZ4fblk',
        ingredients: [
            'Paneer (cottage cheese) - 250g',
            'Butter - 3 tbsp',
            'Heavy cream - 100ml',
            'Tomato sauce - 150ml',
            'Ginger-garlic paste - 1 tbsp',
            'Onions - 2 medium',
            'Green chillies - 2',
            'Garam masala - 1 tsp',
            'Cumin seeds - 1 tsp',
            'Salt & pepper to taste'
        ],
        recipe: [
            'Heat butter in a heavy-bottomed pan and add cumin seeds',
            'Add ginger-garlic paste and sauté for 1 minute',
            'Add chopped onions and cook until golden brown (8-10 mins)',
            'Pour tomato sauce and cook for 5 minutes on medium heat',
            'Add garam masala and mix well',
            'Cut paneer into cubes and add to the sauce',
            'Simmer for 8-10 minutes until paneer absorbs flavors',
            'Add heavy cream and mix gently',
            'Cook for another 3-4 minutes on low heat',
            'Serve hot with freshly baked naan bread'
        ],
        macros: { protein: 18, carbs: 45, fats: 28 },
        healthTags: ['high-calorie', 'protein-rich', 'calcium-rich'],
        excludeConditions: [],
        nutritionBenefits: 'Excellent protein source for muscle building. Rich in calcium and phosphorus for bone health.'
    },

    uw_veg_high_cal_2: {
        id: 'uw_veg_high_cal_2',
        name: 'Mixed Vegetable Fried Rice with Egg',
        category: 'Veg',
        bmiCategory: 'UNDERWEIGHT',
        mealType: 'lunch',
        calories: 580,
        prepTime: '20 mins',
        imageUrl: 'https://images.unsplash.com/photo-1585238341710-4b316514b2fa?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=q5cdEsC2ZgE',
        ingredients: [
            'Cooked rice - 2 cups',
            'Eggs - 2',
            'Mixed vegetables (peas, corn, carrots) - 1 cup',
            'Onion - 1 medium',
            'Soy sauce - 2 tbsp',
            'Garlic - 3 cloves',
            'Ginger - 1 tsp',
            'Green chillies - 1-2',
            'Oil - 3 tbsp',
            'Salt & white pepper to taste'
        ],
        recipe: [
            'Heat oil in a wok or large pan over high heat',
            'Add garlic, ginger, and green chillies, stir-fry for 30 seconds',
            'Add diced onions and cook until translucent (2-3 mins)',
            'Push vegetables to the side and scramble eggs in the empty space',
            'Add mixed vegetables and stir-fry for 2 minutes',
            'Add cooked rice and break any lumps',
            'Add soy sauce and toss everything together',
            'Stir-fry for 3-4 minutes on high heat',
            'Season with salt and white pepper',
            'Serve hot with soy sauce on the side'
        ],
        macros: { protein: 12, carbs: 52, fats: 18 },
        healthTags: ['balanced', 'quick-meal', 'vegetables'],
        excludeConditions: [],
        nutritionBenefits: 'Complete meal with carbs for energy, protein for muscle, and vegetables for micronutrients.'
    },

    uw_veg_high_cal_3: {
        id: 'uw_veg_high_cal_3',
        name: 'Chickpea & Coconut Curry with Brown Rice',
        category: 'Veg',
        bmiCategory: 'UNDERWEIGHT',
        mealType: 'dinner',
        calories: 620,
        prepTime: '40 mins',
        imageUrl: 'https://images.unsplash.com/photo-1567878691499-6ddf15a78f03?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=MqVFQeWaIz0',
        ingredients: [
            'Chickpeas (canned) - 1.5 cups',
            'Coconut milk - 400ml',
            'Brown rice - 1.5 cups cooked',
            'Onions - 2',
            'Tomatoes - 2',
            'Ginger-garlic paste - 2 tbsp',
            'Cumin seeds - 1 tsp',
            'Turmeric - 0.5 tsp',
            'Coriander powder - 1 tsp',
            'Green chillies - 2',
            'Oil - 2 tbsp',
            'Salt to taste'
        ],
        recipe: [
            'Heat oil and add cumin seeds until they crackle',
            'Add ginger-garlic paste and fry for 1 minute',
            'Add chopped onions and cook until golden (5 mins)',
            'Add turmeric powder and stir',
            'Add chopped tomatoes and cook until soft (5 mins)',
            'Add chickpeas and stir well',
            'Pour coconut milk and bring to a boil',
            'Reduce heat and simmer for 15 minutes',
            'Add coriander powder and green chillies',
            'Simmer for another 5 minutes and season with salt',
            'Serve over fluffy brown rice'
        ],
        macros: { protein: 14, carbs: 58, fats: 16 },
        healthTags: ['high-fiber', 'plant-protein', 'antioxidants'],
        excludeConditions: [],
        nutritionBenefits: 'Excellent source of plant-based protein and fiber for digestive health. Coconut milk adds healthy fats.'
    },

    // NORMAL WEIGHT VEGETARIAN MEALS (2000/day target)
    n_veg_balanced_1: {
        id: 'n_veg_balanced_1',
        name: 'Grilled Tofu Vegetable Stir Fry',
        category: 'Veg',
        bmiCategory: 'NORMAL',
        mealType: 'lunch',
        calories: 420,
        prepTime: '25 mins',
        imageUrl: 'https://images.unsplash.com/photo-1609322813557-f4c73ef27d91?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=gFFH5-rXApk',
        ingredients: [
            'Firm tofu - 300g',
            'Broccoli - 1 cup',
            'Bell peppers - 1 cup',
            'Mushrooms - 150g',
            'Soy sauce - 2 tbsp',
            'Sesame oil - 1 tbsp',
            'Garlic - 4 cloves',
            'Ginger - 1 tbsp',
            'Green onions - 2',
            'Brown rice vinegar - 1 tbsp',
            'Oil - 1 tbsp',
            'Sesame seeds - 1 tbsp'
        ],
        recipe: [
            'Press tofu to remove excess water, cut into cubes',
            'Heat oil in a wok over high heat',
            'Stir-fry tofu until golden on all sides (6-8 mins), remove',
            'Add garlic and ginger, stir for 30 seconds',
            'Add vegetables and stir-fry for 4-5 minutes',
            'Return tofu to the wok',
            'Mix soy sauce, vinegar, and sesame oil',
            'Pour sauce over vegetables and tofu',
            'Toss everything for 1-2 minutes',
            'Garnish with sesame seeds and green onions',
            'Serve immediately'
        ],
        macros: { protein: 18, carbs: 35, fats: 14 },
        healthTags: ['high-protein', 'low-calorie', 'gluten-free'],
        excludeConditions: [],
        nutritionBenefits: 'Perfect protein source for vegetarians. Vegetables provide essential vitamins and minerals.'
    },

    n_veg_balanced_2: {
        id: 'n_veg_balanced_2',
        name: 'Spinach & Feta Quinoa Bowl',
        category: 'Veg',
        bmiCategory: 'NORMAL',
        mealType: 'lunch',
        calories: 380,
        prepTime: '25 mins',
        imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=aXRwQh7FhM0',
        ingredients: [
            'Quinoa - 1 cup cooked',
            'Fresh spinach - 3 cups',
            'Feta cheese - 100g',
            'Cherry tomatoes - 150g',
            'Cucumber - 1',
            'Red onion - 0.5',
            'Lemon juice - 2 tbsp',
            'Olive oil - 1.5 tbsp',
            'Garlic - 2 cloves',
            'Salt & pepper to taste',
            'Dill - 1 tbsp fresh'
        ],
        recipe: [
            'Cook quinoa according to package instructions',
            'Heat olive oil and add minced garlic',
            'Sauté spinach until wilted (2-3 mins)',
            'In a large bowl, combine cooked quinoa and spinach',
            'Add diced tomatoes, cucumber, and red onion',
            'Crumble feta cheese over the bowl',
            'Whisk lemon juice with olive oil for dressing',
            'Pour dressing over the salad',
            'Toss gently to combine',
            'Season with salt, pepper, and fresh dill',
            'Serve immediately or chill'
        ],
        macros: { protein: 14, carbs: 38, fats: 12 },
        healthTags: ['superfood', 'antioxidant-rich', 'vegetarian'],
        excludeConditions: [],
        nutritionBenefits: 'Complete protein in quinoa, iron-rich spinach, and calcium from feta cheese.'
    },

    // OVERWEIGHT VEGETARIAN MEALS (1800/day)
    ow_veg_low_cal_1: {
        id: 'ow_veg_low_cal_1',
        name: 'Lentil & Vegetable Soup',
        category: 'Veg',
        bmiCategory: 'OVERWEIGHT',
        mealType: 'lunch',
        calories: 280,
        prepTime: '40 mins',
        imageUrl: 'https://images.unsplash.com/photo-1547592166-7aae4d755e47?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=d8J8eG0lmMo',
        ingredients: [
            'Red lentils - 1 cup',
            'Vegetable broth - 6 cups',
            'Carrots - 2',
            'Celery - 2 stalks',
            'Onion - 1',
            'Tomatoes (canned) - 1 cup',
            'Garlic - 3 cloves',
            'Cumin - 1 tsp',
            'Turmeric - 0.5 tsp',
            'Coriander - 1 tsp',
            'Olive oil - 1 tbsp',
            'Salt & pepper to taste'
        ],
        recipe: [
            'Heat olive oil in a large pot',
            'Sauté diced onion, garlic, carrots, and celery for 5 minutes',
            'Add turmeric and cumin, stir for 1 minute',
            'Add red lentils and vegetable broth',
            'Bring to a boil, then reduce to simmer',
            'Add canned tomatoes and stir well',
            'Simmer for 25-30 minutes until lentils are soft',
            'Add coriander powder',
            'Season with salt and pepper to taste',
            'Blend partially for creamy texture if desired',
            'Serve hot with whole grain bread'
        ],
        macros: { protein: 16, carbs: 42, fats: 4 },
        healthTags: ['high-fiber', 'low-fat', 'weight-loss'],
        excludeConditions: [],
        nutritionBenefits: 'High in protein and fiber for satiety. Helps support weight loss goals.'
    },

    ow_veg_low_cal_2: {
        id: 'ow_veg_low_cal_2',
        name: 'Baked Portobello Mushroom Steaks',
        category: 'Veg',
        bmiCategory: 'OVERWEIGHT',
        mealType: 'dinner',
        calories: 240,
        prepTime: '20 mins',
        imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=kYJlJqUKt3s',
        ingredients: [
            'Portobello mushrooms - 4 large',
            'Balsamic vinegar - 3 tbsp',
            'Olive oil - 1.5 tbsp',
            'Garlic - 4 cloves',
            'Fresh thyme - 1 tbsp',
            'Salt & pepper to taste',
            'Lemon - 1',
            'Mixed vegetables (zucchini, asparagus) - 2 cups'
        ],
        recipe: [
            'Preheat oven to 400°F (200°C)',
            'Remove gills from mushroom caps with a spoon',
            'Mix balsamic vinegar, olive oil, minced garlic, and thyme',
            'Place mushroom caps gill-side up on a baking sheet',
            'Brush the marinade generously on mushrooms',
            'Arrange mixed vegetables around mushrooms',
            'Bake for 15 minutes until mushrooms are tender',
            'Season with salt and pepper to taste',
            'Squeeze fresh lemon juice over the dish',
            'Serve immediately while hot'
        ],
        macros: { protein: 10, carbs: 22, fats: 8 },
        healthTags: ['low-calorie', 'umami-rich', 'weight-loss'],
        excludeConditions: [],
        nutritionBenefits: 'Low calorie, high in antioxidants. Perfect for weight loss diets.'
    },

    // OBESE VEGETARIAN MEALS (1600/day)
    ob_veg_very_low_cal_1: {
        id: 'ob_veg_very_low_cal_1',
        name: 'Cucumber & Tomato Salad with Chickpeas',
        category: 'Veg',
        bmiCategory: 'OBESE',
        mealType: 'lunch',
        calories: 220,
        prepTime: '10 mins',
        imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=B5EO1eP72DM',
        ingredients: [
            'Cucumber - 2',
            'Tomatoes - 3',
            'Chickpeas (canned, drained) - 0.75 cup',
            'Red onion - 0.5',
            'Parsley - 0.5 cup',
            'Lemon juice - 3 tbsp',
            'Olive oil - 1 tbsp',
            'Garlic - 2 cloves',
            'Salt & pepper to taste',
            'Sumac powder - 1 tsp (optional)'
        ],
        recipe: [
            'Dice cucumbers and tomatoes into bite-sized pieces',
            'Finely chop red onion',
            'Add drained chickpeas to a large bowl',
            'Mix in cucumbers, tomatoes, onion, and parsley',
            'Mince garlic and whisk with lemon juice and olive oil',
            'Pour dressing over salad',
            'Toss gently until all ingredients are coated',
            'Season with salt and pepper',
            'Sprinkle sumac powder if using',
            'Chill for 10 minutes before serving'
        ],
        macros: { protein: 8, carbs: 28, fats: 5 },
        healthTags: ['very-low-calorie', 'fiber-rich', 'weight-loss'],
        excludeConditions: [],
        nutritionBenefits: 'Very low calorie with high fiber content. Perfect for aggressive weight loss.'
    },

    // UNDERWEIGHT NON-VEGETARIAN MEALS
    uw_nonveg_high_cal_1: {
        id: 'uw_nonveg_high_cal_1',
        name: 'Butter Chicken with Rice',
        category: 'Non-Veg',
        bmiCategory: 'UNDERWEIGHT',
        mealType: 'dinner',
        calories: 680,
        prepTime: '45 mins',
        imageUrl: 'https://images.unsplash.com/photo-1565620798887-3e46f88d1a7f?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=8C-d9Y4x9oE',
        ingredients: [
            'Chicken breast - 400g',
            'Butter - 4 tbsp',
            'Heavy cream - 150ml',
            'Tomato sauce - 200ml',
            'Yogurt - 100g',
            'Ginger-garlic paste - 2 tbsp',
            'Onions - 2',
            'Kasuri methi - 2 tbsp',
            'Garam masala - 1.5 tsp',
            'Cumin - 1 tsp',
            'Basmati rice - 1.5 cups cooked'
        ],
        recipe: [
            'Marinate chicken pieces in yogurt and ginger-garlic paste for at least 2 hours',
            'Heat 2 tbsp butter and pan-fry marinated chicken until cooked (8-10 mins)',
            'Remove chicken and set aside',
            'Heat remaining 2 tbsp butter and add cumin seeds',
            'Add chopped onions and cook until golden (8 mins)',
            'Add ginger-garlic paste and fry for 1 minute',
            'Add tomato sauce and cook for 5 minutes',
            'Add garam masala and mix well',
            'Return chicken to the pan',
            'Add heavy cream and combine gently',
            'Simmer for 10 minutes on low heat',
            'Garnish with kasuri methi and fresh cilantro',
            'Serve over fluffy basmati rice'
        ],
        macros: { protein: 35, carbs: 48, fats: 22 },
        healthTags: ['high-protein', 'muscle-building', 'rich-flavor'],
        excludeConditions: [],
        nutritionBenefits: 'Excellent protein source for muscle development and recovery.'
    },

    uw_nonveg_high_cal_2: {
        id: 'uw_nonveg_high_cal_2',
        name: 'Salmon with Hollandaise & Asparagus',
        category: 'Non-Veg',
        bmiCategory: 'UNDERWEIGHT',
        mealType: 'dinner',
        calories: 620,
        prepTime: '30 mins',
        imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=K6Q2JG9xO5k',
        ingredients: [
            'Salmon fillet - 300g',
            'Asparagus - 300g',
            'Butter - 100g',
            'Egg yolks - 3',
            'Lemon juice - 2 tbsp',
            'Salt & pepper to taste',
            'Olive oil - 1 tbsp',
            'Garlic - 2 cloves',
            'Fresh dill - 2 tbsp'
        ],
        recipe: [
            'Preheat oven to 400°F (200°C)',
            'Season salmon fillet with salt, pepper, and fresh dill',
            'Place on a baking sheet and drizzle with olive oil',
            'Bake for 15-18 minutes until fish flakes easily',
            'Meanwhile, trim asparagus and toss with olive oil, salt, and garlic',
            'Roast asparagus alongside salmon for 12-15 minutes',
            'For hollandaise: melt butter and keep warm',
            'Whisk egg yolks with lemon juice and a pinch of salt in a bowl over hot water',
            'Slowly drizzle in melted butter while whisking constantly',
            'Continue until sauce thickens (about 5 minutes)',
            'Season with salt and pepper to taste',
            'Plate salmon with asparagus and drizzle hollandaise',
            'Garnish with fresh dill'
        ],
        macros: { protein: 32, carbs: 12, fats: 34 },
        healthTags: ['omega-3-rich', 'anti-inflammatory', 'high-protein'],
        excludeConditions: [],
        nutritionBenefits: 'Rich in omega-3 fatty acids for heart health. Excellent muscle building protein.'
    },

    // NORMAL WEIGHT NON-VEGETARIAN MEALS
    n_nonveg_balanced_1: {
        id: 'n_nonveg_balanced_1',
        name: 'Grilled Chicken Breast with Quinoa & Broccoli',
        category: 'Non-Veg',
        bmiCategory: 'NORMAL',
        mealType: 'lunch',
        calories: 420,
        prepTime: '25 mins',
        imageUrl: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=4HhWq-YJYKU',
        ingredients: [
            'Chicken breast - 180g',
            'Quinoa - 0.75 cup cooked',
            'Broccoli - 2 cups',
            'Olive oil - 1.5 tbsp',
            'Lemon - 1',
            'Garlic - 3 cloves',
            'Black pepper - 1 tsp',
            'Salt to taste',
            'Cayenne pepper - optional'
        ],
        recipe: [
            'Season chicken breast with salt, pepper, and minced garlic',
            'Preheat grill to medium-high heat',
            'Grill chicken for 6-7 minutes on each side until cooked through',
            'Let rest for 3 minutes, then slice',
            'Toss broccoli with olive oil, salt, and cayenne',
            'Grill broccoli for 4-5 minutes until charred and tender',
            'Plate quinoa as the base',
            'Top with grilled chicken slices',
            'Arrange broccoli on the side',
            'Squeeze fresh lemon juice over everything',
            'Drizzle with remaining olive oil'
        ],
        macros: { protein: 32, carbs: 35, fats: 10 },
        healthTags: ['lean-protein', 'high-protein', 'balanced'],
        excludeConditions: [],
        nutritionBenefits: 'Perfect balance of lean protein, complex carbs, and healthy fats.'
    },

    n_nonveg_balanced_2: {
        id: 'n_nonveg_balanced_2',
        name: 'Baked White Fish with Sweet Potato',
        category: 'Non-Veg',
        bmiCategory: 'NORMAL',
        mealType: 'dinner',
        calories: 380,
        prepTime: '30 mins',
        imageUrl: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=ZuBIZNJxKMY',
        ingredients: [
            'White fish (cod/halibut) - 200g',
            'Sweet potato - 200g',
            'Green beans - 150g',
            'Olive oil - 1 tbsp',
            'Lemon - 1',
            'Garlic - 3 cloves',
            'Fresh thyme - 1 tbsp',
            'Salt & pepper to taste'
        ],
        recipe: [
            'Preheat oven to 400°F (200°C)',
            'Cut sweet potato into cubes and toss with olive oil',
            'Season with salt and pepper, spread on baking sheet',
            'Roast for 15 minutes',
            'Pat fish dry and place on top of sweet potatoes',
            'Season fish with salt, pepper, thyme, and minced garlic',
            'Squeeze lemon juice over fish',
            'Add green beans to the baking sheet',
            'Bake for 12-15 minutes until fish is cooked through',
            'Serve immediately with lemon wedges'
        ],
        macros: { protein: 28, carbs: 38, fats: 6 },
        healthTags: ['lean-protein', 'antioxidant-rich', 'diabetes-friendly'],
        excludeConditions: [],
        nutritionBenefits: 'Excellent source of lean protein and complex carbs. High in vitamin A from sweet potato.'
    },

    // OVERWEIGHT NON-VEGETARIAN MEALS
    ow_nonveg_low_cal_1: {
        id: 'ow_nonveg_low_cal_1',
        name: 'Turkey Meatballs with Zucchini Noodles',
        category: 'Non-Veg',
        bmiCategory: 'OVERWEIGHT',
        mealType: 'dinner',
        calories: 320,
        prepTime: '35 mins',
        imageUrl: 'https://images.unsplash.com/photo-1569718776563-430f63602d4b?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=qF6QCFhfOiU',
        ingredients: [
            'Ground turkey - 300g',
            'Zucchini - 3',
            'Egg - 1',
            'Whole wheat breadcrumbs - 2 tbsp',
            'Parmesan cheese - 20g',
            'Garlic - 4 cloves',
            'Parsley - 2 tbsp',
            'Olive oil - 1 tbsp',
            'Tomato sauce - 150ml',
            'Basil - 1 tbsp',
            'Salt & pepper to taste'
        ],
        recipe: [
            'Mix ground turkey with egg, breadcrumbs, grated Parmesan, minced garlic, and chopped parsley',
            'Season with salt and pepper',
            'Form into 12-15 meatballs',
            'Heat olive oil in a large pan',
            'Brown meatballs on all sides (8-10 mins)',
            'Remove meatballs and set aside',
            'Spiralize zucchini into noodles',
            'Heat tomato sauce in the same pan',
            'Return meatballs to pan and simmer for 10 minutes',
            'Quickly sauté zucchini noodles in a separate pan (2-3 mins)',
            'Plate zucchini noodles and top with meatballs and sauce',
            'Garnish with fresh basil'
        ],
        macros: { protein: 32, carbs: 16, fats: 8 },
        healthTags: ['high-protein', 'low-calorie', 'low-carb'],
        excludeConditions: [],
        nutritionBenefits: 'High protein, low calorie meal perfect for weight loss. Zucchini adds fiber with minimal calories.'
    },

    // BREAKFAST OPTIONS
    breakfast_oatmeal_berries: {
        id: 'breakfast_oatmeal_berries',
        name: 'Overnight Oats with Mixed Berries',
        category: 'Veg',
        bmiCategory: 'NORMAL',
        mealType: 'breakfast',
        calories: 320,
        prepTime: '10 mins (+ overnight)',
        imageUrl: 'https://images.unsplash.com/photo-1590612261209-192f69ce0b16?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=6J2EwMINnSw',
        ingredients: [
            'Rolled oats - 0.5 cup',
            'Almond milk - 0.75 cup',
            'Greek yogurt - 100g',
            'Mixed berries - 0.75 cup',
            'Honey - 1 tbsp',
            'Chia seeds - 1 tbsp',
            'Vanilla extract - 0.5 tsp',
            'Ground cinnamon - 0.5 tsp'
        ],
        recipe: [
            'In a mason jar, combine rolled oats and almond milk',
            'Add Greek yogurt and vanilla extract',
            'Stir well to combine',
            'Cover and refrigerate overnight (minimum 4 hours)',
            'In the morning, stir and add more milk if needed for consistency',
            'Top with mixed berries',
            'Sprinkle chia seeds and cinnamon',
            'Drizzle with honey',
            'Serve cold or heat in microwave for 1-2 minutes'
        ],
        macros: { protein: 12, carbs: 42, fats: 6 },
        healthTags: ['high-fiber', 'probiotic', 'antioxidant'],
        excludeConditions: [],
        nutritionBenefits: 'Great source of fiber and probiotics for digestive health. Antioxidants from berries.'
    },

    breakfast_veggie_omelet: {
        id: 'breakfast_veggie_omelet',
        name: 'Vegetable Omelet with Whole Grain Toast',
        category: 'Veg',
        bmiCategory: 'NORMAL',
        mealType: 'breakfast',
        calories: 350,
        prepTime: '15 mins',
        imageUrl: 'https://images.unsplash.com/photo-1535920527742-b44f29e9f15a?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=O0o3T1tCt90',
        ingredients: [
            'Eggs - 2',
            'Bell peppers - 0.5 cup',
            'Onions - 0.25 cup',
            'Mushrooms - 50g',
            'Spinach - 0.5 cup',
            'Low-fat cheese - 20g',
            'Olive oil - 1 tbsp',
            'Whole grain bread - 2 slices',
            'Tomato - 1 medium',
            'Salt & pepper to taste'
        ],
        recipe: [
            'Heat olive oil in a non-stick pan over medium heat',
            'Add diced onions and sauté for 2 minutes',
            'Add bell peppers and mushrooms, cook for 3 minutes',
            'Add spinach and cook until wilted (1-2 mins)',
            'Beat eggs with salt and pepper',
            'Push vegetables to the side and pour in beaten eggs',
            'Let eggs set for 2 minutes before stirring gently',
            'When almost set, sprinkle cheese on one half',
            'Fold omelet in half',
            'Toast whole grain bread until golden',
            'Slice tomato and arrange on plate',
            'Serve omelet with toast and tomato'
        ],
        macros: { protein: 14, carbs: 38, fats: 12 },
        healthTags: ['protein-rich', 'vegetable-packed', 'balanced'],
        excludeConditions: [],
        nutritionBenefits: 'Complete breakfast with protein from eggs, complex carbs from whole grain bread, and nutrients from vegetables.'
    },

    // SNACK OPTIONS
    snack_protein_smoothie: {
        id: 'snack_protein_smoothie',
        name: 'Protein Banana Berry Smoothie',
        category: 'Veg',
        bmiCategory: 'NORMAL',
        mealType: 'snack',
        calories: 280,
        prepTime: '5 mins',
        imageUrl: 'https://images.unsplash.com/photo-1606312519545-95c71d3fdf46?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=TH0nM2cdMTw',
        ingredients: [
            'Banana - 1',
            'Mixed berries (frozen) - 1 cup',
            'Greek yogurt - 100g',
            'Almond milk - 1 cup',
            'Protein powder - 1 scoop',
            'Honey - 1 tsp',
            'Ice - 0.5 cup',
            'Almonds (sliced) - 15g'
        ],
        recipe: [
            'Add almond milk to blender first',
            'Add Greek yogurt and protein powder',
            'Add banana and frozen berries',
            'Add ice cubes',
            'Blend on high until smooth (2-3 mins)',
            'Pour into a tall glass',
            'Drizzle honey on top',
            'Sprinkle sliced almonds',
            'Add a straw and serve immediately'
        ],
        macros: { protein: 20, carbs: 35, fats: 5 },
        healthTags: ['protein-packed', 'quick-snack', 'muscle-recovery'],
        excludeConditions: [],
        nutritionBenefits: 'Excellent post-workout recovery drink. High protein supports muscle building and repair.'
    },

    snack_apple_almond_butter: {
        id: 'snack_apple_almond_butter',
        name: 'Apple with Almond Butter',
        category: 'Veg',
        bmiCategory: 'NORMAL',
        mealType: 'snack',
        calories: 200,
        prepTime: '3 mins',
        imageUrl: 'https://images.unsplash.com/photo-1560568613-2fcbe687bda3?w=400',
        youtubeLink: 'https://www.youtube.com/watch?v=9y9HVzlR0c4',
        ingredients: [
            'Apple - 1 medium',
            'Almond butter - 2 tbsp',
            'Lemon juice - 1 tsp',
            'Cinnamon - pinch'
        ],
        recipe: [
            'Wash and slice apple into thin wedges',
            'Sprinkle lemon juice to prevent browning',
            'Arrange apple slices on a plate',
            'Add almond butter to a small bowl',
            'Drizzle with a bit of honey if desired',
            'Sprinkle cinnamon on top',
            'Dip apple slices in almond butter and enjoy',
            'Consume immediately'
        ],
        macros: { protein: 7, carbs: 18, fats: 8 },
        healthTags: ['quick-snack', 'fiber-rich', 'antioxidant'],
        excludeConditions: [],
        nutritionBenefits: 'Great source of fiber and healthy fats. Keeps blood sugar stable.'
    }
};

/**
 * ======================================================
 * HEALTH CONDITIONS DATABASE
 * ======================================================
 */

const HEALTH_CONDITIONS = {
    DIABETES: {
        id: 'diabetes',
        name: 'Diabetes',
        emoji: '🩺',
        description: 'Low glycemic index foods, high fiber, limited refined sugars',
        restrictedFoods: ['sugar-heavy', 'refined-carbs', 'sugary-drinks'],
        recommendedTags: ['high-fiber', 'low-glycemic', 'protein-rich'],
        mealModifications: {
            increase: ['complex-carbs', 'lean-protein', 'vegetables'],
            decrease: ['simple-sugars', 'refined-flour', 'sweet-items']
        }
    },
    SUGAR_DEFICIENCY: {
        id: 'sugar_deficiency',
        name: 'Low Blood Sugar',
        emoji: '⚡',
        description: 'Balanced meals with quick-acting carbs and protein',
        restrictedFoods: ['very-low-calorie', 'high-fiber-only'],
        recommendedTags: ['balanced', 'quick-energy', 'protein-carb-combo'],
        mealModifications: {
            increase: ['glucose-sources', 'balanced-meals', 'frequent-meals'],
            decrease: ['very-low-calorie', 'excessive-fiber']
        }
    },
    HYPERTENSION_HIGH: {
        id: 'hypertension_high',
        name: 'High Blood Pressure',
        emoji: '💓',
        description: 'Low sodium, potassium-rich foods, lean proteins',
        restrictedFoods: ['high-sodium', 'saturated-fat-heavy'],
        recommendedTags: ['low-sodium', 'potassium-rich', 'heart-healthy'],
        mealModifications: {
            increase: ['potassium-foods', 'lean-protein', 'vegetables'],
            decrease: ['salt', 'processed-foods', 'saturated-fats']
        }
    },
    HYPERTENSION_LOW: {
        id: 'hypertension_low',
        name: 'Low Blood Pressure',
        emoji: '💧',
        description: 'Adequate sodium, iron-rich foods, regular meals',
        restrictedFoods: ['extreme-low-calorie'],
        recommendedTags: ['balanced-meals', 'iron-rich', 'regular-meals'],
        mealModifications: {
            increase: ['frequent-meals', 'iron-sources', 'balanced-nutrition'],
            decrease: ['extreme-calorie-deficit']
        }
    },
    THYROID: {
        id: 'thyroid',
        name: 'Thyroid Issues',
        emoji: '🦋',
        description: 'Iodine-rich foods, selenium, limit goitrogens',
        restrictedFoods: ['raw-cruciferous-in-excess'],
        recommendedTags: ['iodine-rich', 'selenium-rich', 'antioxidant'],
        mealModifications: {
            increase: ['iodine-sources', 'selenium-sources', 'cooked-vegetables'],
            decrease: []
        }
    },
    GENERAL_WEAKNESS: {
        id: 'general_weakness',
        name: 'General Weakness',
        emoji: '💪',
        description: 'High-calorie, protein-rich, iron and B-vitamin rich',
        restrictedFoods: [],
        recommendedTags: ['high-protein', 'high-calorie', 'iron-rich', 'energy-dense'],
        mealModifications: {
            increase: ['high-calorie', 'protein-sources', 'iron-sources', 'B-vitamins'],
            decrease: []
        }
    }
};

/**
 * ======================================================
 * FOOD VARIANT DISTRIBUTION (10 Unique Variants)
 * ======================================================
 */

const EXPANDED_FOOD_VARIANTS = [
    // Variant 0: Focus on High-Calorie Nutritious Foods
    {
        index: 0,
        name: 'Nutrition Builder',
        foodIds: [
            'uw_veg_high_cal_1', 'uw_veg_high_cal_2', 'uw_veg_high_cal_3',
            'uw_nonveg_high_cal_1', 'uw_nonveg_high_cal_2',
            'n_nonveg_balanced_1', 'breakfast_oatmeal_berries', 'snack_protein_smoothie'
        ]
    },
    // Variant 1: Vegetarian Focus
    {
        index: 1,
        name: 'Plant Power',
        foodIds: [
            'uw_veg_high_cal_1', 'uw_veg_high_cal_3', 'n_veg_balanced_1',
            'n_veg_balanced_2', 'ow_veg_low_cal_1', 'ow_veg_low_cal_2',
            'breakfast_veggie_omelet', 'snack_apple_almond_butter'
        ]
    },
    // Variant 2: Protein & Muscle Building
    {
        index: 2,
        name: 'Muscle Maker',
        foodIds: [
            'uw_nonveg_high_cal_1', 'uw_nonveg_high_cal_2', 'n_nonveg_balanced_1',
            'n_nonveg_balanced_2', 'ow_nonveg_low_cal_1', 'uw_veg_high_cal_1',
            'breakfast_oatmeal_berries', 'snack_protein_smoothie'
        ]
    },
    // Variant 3: Balanced & Healthy
    {
        index: 3,
        name: 'Balance Master',
        foodIds: [
            'n_veg_balanced_1', 'n_veg_balanced_2', 'n_nonveg_balanced_1',
            'n_nonveg_balanced_2', 'ow_veg_low_cal_1', 'ow_veg_low_cal_2',
            'breakfast_veggie_omelet', 'snack_apple_almond_butter'
        ]
    },
    // Variant 4: Low-Calorie Weight Loss
    {
        index: 4,
        name: 'Weight Loss Warrior',
        foodIds: [
            'ow_veg_low_cal_1', 'ow_veg_low_cal_2', 'ob_veg_very_low_cal_1',
            'ow_nonveg_low_cal_1', 'n_veg_balanced_1', 'n_nonveg_balanced_1',
            'breakfast_oatmeal_berries', 'snack_apple_almond_butter'
        ]
    },
    // Variant 5: Seafood & Fish Focus
    {
        index: 5,
        name: 'Ocean Harvest',
        foodIds: [
            'uw_nonveg_high_cal_2', 'n_nonveg_balanced_2', 'ow_nonveg_low_cal_1',
            'n_veg_balanced_1', 'n_veg_balanced_2', 'uw_veg_high_cal_3',
            'breakfast_oatmeal_berries', 'snack_protein_smoothie'
        ]
    },
    // Variant 6: Indian Cuisine Focus
    {
        index: 6,
        name: 'Spice Master',
        foodIds: [
            'uw_veg_high_cal_1', 'uw_veg_high_cal_3', 'uw_nonveg_high_cal_1',
            'n_veg_balanced_1', 'n_nonveg_balanced_1', 'ow_veg_low_cal_1',
            'breakfast_veggie_omelet', 'snack_apple_almond_butter'
        ]
    },
    // Variant 7: Mediterranean Style
    {
        index: 7,
        name: 'Mediterranean Pro',
        foodIds: [
            'n_veg_balanced_2', 'n_nonveg_balanced_2', 'uw_nonveg_high_cal_2',
            'ow_nonveg_low_cal_1', 'ow_veg_low_cal_1', 'uw_veg_high_cal_1',
            'breakfast_oatmeal_berries', 'snack_apple_almond_butter'
        ]
    },
    // Variant 8: Quick & Easy Meals
    {
        index: 8,
        name: 'Express Eater',
        foodIds: [
            'uw_veg_high_cal_2', 'n_veg_balanced_1', 'n_nonveg_balanced_1',
            'ow_nonveg_low_cal_1', 'breakfast_veggie_omelet', 'breakfast_oatmeal_berries',
            'snack_apple_almond_butter', 'snack_protein_smoothie'
        ]
    },
    // Variant 9: Vegan & Plant-Based
    {
        index: 9,
        name: 'Plant Enthusiast',
        foodIds: [
            'uw_veg_high_cal_3', 'n_veg_balanced_1', 'n_veg_balanced_2',
            'ow_veg_low_cal_1', 'ob_veg_very_low_cal_1', 'uw_veg_high_cal_1',
            'breakfast_oatmeal_berries', 'snack_apple_almond_butter'
        ]
    }
];

/**
 * ======================================================
 * HELPER FUNCTIONS
 * ======================================================
 */

function getExpandedFoodById(foodId) {
    return EXPANDED_FOOD_DATABASE[foodId] || null;
}

function getExpandedFoodsForVariant(variantIndex) {
    const variant = EXPANDED_FOOD_VARIANTS[variantIndex % 10];
    return variant.foodIds.map(id => getExpandedFoodById(id)).filter(Boolean);
}

function getExpandedFoodsByCategory(category) {
    return Object.values(EXPANDED_FOOD_DATABASE).filter(food => food.category === category);
}

function getHealthCondition(conditionId) {
    return Object.values(HEALTH_CONDITIONS).find(cond => cond.id === conditionId);
}

function filterFoodsForCondition(foods, conditionId) {
    const condition = getHealthCondition(conditionId);
    if (!condition) return foods;
    
    return foods.filter(food => {
        // Remove foods with restricted tags
        const hasRestrictedTag = food.healthTags.some(tag => 
            condition.restrictedFoods.includes(tag)
        );
        return !hasRestrictedTag;
    });
}

function getRecommendedFoodsForCondition(foods, conditionId) {
    const condition = getHealthCondition(conditionId);
    if (!condition) return foods;
    
    return foods.filter(food => 
        food.healthTags.some(tag => condition.recommendedTags.includes(tag))
    ).sort((a, b) => {
        const aMatch = a.healthTags.filter(tag => condition.recommendedTags.includes(tag)).length;
        const bMatch = b.healthTags.filter(tag => condition.recommendedTags.includes(tag)).length;
        return bMatch - aMatch;
    });
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        EXPANDED_FOOD_DATABASE,
        HEALTH_CONDITIONS,
        EXPANDED_FOOD_VARIANTS,
        getExpandedFoodById,
        getExpandedFoodsForVariant,
        getExpandedFoodsByCategory,
        getHealthCondition,
        filterFoodsForCondition,
        getRecommendedFoodsForCondition
    };
}
