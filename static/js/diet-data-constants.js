/**
 * FitFuel Diet Data Constants
 * Complete dataset with 16 foods across BMI categories
 * Provides 10 unique variants for different user combinations
 */

// Master Diet Database - All 16 Foods
const DIET_DATA = {
    // UNDERWEIGHT - HIGH CALORIE (VEG)
    underweight_veg_1: {
        id: 'uw_veg_1',
        name: 'Peanut Butter Banana Smoothie',
        category: 'Veg',
        calories: 450,
        mealType: 'breakfast',
        bmiCategory: 'UNDERWEIGHT',
        prepTime: '5 min',
        recipe: [
            'Take 1 ripe banana',
            'Add 2 tablespoons peanut butter',
            'Add 1 cup full-fat milk',
            'Add 1 teaspoon honey',
            'Blend until smooth'
        ],
        ingredients: ['Banana', 'Peanut butter', 'Full-fat milk', 'Honey'],
        macros: { protein: 15, carbs: 48, fats: 16 },
        healthTags: ['high-calorie', 'energy-boost', 'protein-rich'],
        excludeConditions: []
    },
    underweight_veg_2: {
        id: 'uw_veg_2',
        name: 'Paneer Paratha',
        category: 'Veg',
        calories: 400,
        mealType: 'breakfast',
        bmiCategory: 'UNDERWEIGHT',
        prepTime: '20 min',
        recipe: [
            'Crumble fresh paneer',
            'Mix with onion, salt, and mild spices',
            'Stuff into wheat dough',
            'Roast with ghee on tawa'
        ],
        ingredients: ['Paneer', 'Wheat dough', 'Onion', 'Ghee', 'Spices'],
        macros: { protein: 14, carbs: 40, fats: 18 },
        healthTags: ['high-calorie', 'traditional', 'protein-rich'],
        excludeConditions: ['LACTOSE_INTOLERANCE']
    },
    underweight_veg_3: {
        id: 'uw_veg_3',
        name: 'Vegetable Khichdi with Ghee',
        category: 'Veg',
        calories: 350,
        mealType: 'lunch',
        bmiCategory: 'UNDERWEIGHT',
        prepTime: '30 min',
        recipe: [
            'Wash rice and moong dal',
            'Cook with vegetables and turmeric',
            'Add ghee before serving'
        ],
        ingredients: ['Rice', 'Moong dal', 'Vegetables', 'Turmeric', 'Ghee'],
        macros: { protein: 12, carbs: 42, fats: 8 },
        healthTags: ['high-calorie', 'digestible', 'comforting'],
        excludeConditions: []
    },

    // UNDERWEIGHT - HIGH CALORIE (NON-VEG)
    underweight_nonveg_1: {
        id: 'uw_nonveg_1',
        name: 'Chicken Egg Omelette',
        category: 'Non-Veg',
        calories: 420,
        mealType: 'breakfast',
        bmiCategory: 'UNDERWEIGHT',
        prepTime: '15 min',
        recipe: [
            'Beat eggs with boiled minced chicken',
            'Add onion and spices',
            'Cook on medium flame with oil'
        ],
        ingredients: ['Eggs', 'Chicken mince', 'Onion', 'Oil', 'Spices'],
        macros: { protein: 28, carbs: 8, fats: 22 },
        healthTags: ['high-protein', 'high-calorie', 'muscle-building'],
        excludeConditions: []
    },
    underweight_nonveg_2: {
        id: 'uw_nonveg_2',
        name: 'Chicken Rice Bowl',
        category: 'Non-Veg',
        calories: 500,
        mealType: 'lunch',
        bmiCategory: 'UNDERWEIGHT',
        prepTime: '25 min',
        recipe: [
            'Cook rice',
            'Sauté chicken with spices',
            'Mix together and garnish'
        ],
        ingredients: ['Chicken', 'Rice', 'Spices', 'Oil', 'Garlic'],
        macros: { protein: 24, carbs: 52, fats: 12 },
        healthTags: ['high-calorie', 'energy-boost', 'complete-meal'],
        excludeConditions: []
    },

    // NORMAL BMI - BALANCED (VEG)
    normal_veg_1: {
        id: 'n_veg_1',
        name: 'Vegetable Poha',
        category: 'Veg',
        calories: 280,
        mealType: 'breakfast',
        bmiCategory: 'NORMAL',
        prepTime: '15 min',
        recipe: [
            'Wash poha',
            'Sauté onion, vegetables',
            'Mix poha and steam lightly'
        ],
        ingredients: ['Poha', 'Onion', 'Vegetables', 'Mustard seeds', 'Oil'],
        macros: { protein: 8, carbs: 42, fats: 6 },
        healthTags: ['light', 'traditional', 'balanced'],
        excludeConditions: []
    },
    normal_veg_2: {
        id: 'n_veg_2',
        name: 'Dal Tadka with Roti',
        category: 'Veg',
        calories: 320,
        mealType: 'lunch',
        bmiCategory: 'NORMAL',
        prepTime: '30 min',
        recipe: [
            'Cook toor dal',
            'Temper with garlic and cumin',
            'Serve with roti'
        ],
        ingredients: ['Toor dal', 'Roti', 'Garlic', 'Cumin', 'Tomato', 'Ghee'],
        macros: { protein: 14, carbs: 48, fats: 4 },
        healthTags: ['high-protein', 'high-fiber', 'traditional'],
        excludeConditions: []
    },

    // NORMAL BMI - BALANCED (NON-VEG)
    normal_nonveg_1: {
        id: 'n_nonveg_1',
        name: 'Grilled Chicken Salad',
        category: 'Non-Veg',
        calories: 300,
        mealType: 'lunch',
        bmiCategory: 'NORMAL',
        prepTime: '20 min',
        recipe: [
            'Grill marinated chicken',
            'Mix with fresh vegetables',
            'Add lemon dressing'
        ],
        ingredients: ['Chicken breast', 'Mixed vegetables', 'Lemon', 'Olive oil', 'Herbs'],
        macros: { protein: 32, carbs: 12, fats: 8 },
        healthTags: ['high-protein', 'balanced', 'healthy'],
        excludeConditions: []
    },
    normal_nonveg_2: {
        id: 'n_nonveg_2',
        name: 'Fish Curry with Rice',
        category: 'Non-Veg',
        calories: 350,
        mealType: 'dinner',
        bmiCategory: 'NORMAL',
        prepTime: '35 min',
        recipe: [
            'Cook fish in spice gravy',
            'Serve with steamed rice'
        ],
        ingredients: ['Fish', 'Spices', 'Coconut milk', 'Tomato', 'Rice'],
        macros: { protein: 28, carbs: 38, fats: 8 },
        healthTags: ['omega-3', 'balanced', 'flavorful'],
        excludeConditions: []
    },

    // OVERWEIGHT - LOW CALORIE (VEG)
    overweight_veg_1: {
        id: 'ow_veg_1',
        name: 'Sprouts Salad',
        category: 'Veg',
        calories: 180,
        mealType: 'lunch',
        bmiCategory: 'OVERWEIGHT',
        prepTime: '10 min',
        recipe: [
            'Boil sprouts',
            'Add cucumber, onion',
            'Season with lemon'
        ],
        ingredients: ['Sprouts', 'Cucumber', 'Onion', 'Lemon', 'Salt'],
        macros: { protein: 8, carbs: 22, fats: 2 },
        healthTags: ['low-calorie', 'high-fiber', 'nutrient-dense'],
        excludeConditions: []
    },
    overweight_veg_2: {
        id: 'ow_veg_2',
        name: 'Vegetable Soup',
        category: 'Veg',
        calories: 150,
        mealType: 'lunch',
        bmiCategory: 'OVERWEIGHT',
        prepTime: '20 min',
        recipe: [
            'Boil mixed vegetables',
            'Blend lightly',
            'Add salt and pepper'
        ],
        ingredients: ['Mixed vegetables', 'Broth', 'Salt', 'Pepper', 'Herbs'],
        macros: { protein: 6, carbs: 18, fats: 2 },
        healthTags: ['low-calorie', 'filling', 'healthy'],
        excludeConditions: []
    },

    // OVERWEIGHT - LOW CALORIE (NON-VEG)
    overweight_nonveg_1: {
        id: 'ow_nonveg_1',
        name: 'Boiled Egg Whites',
        category: 'Non-Veg',
        calories: 120,
        mealType: 'breakfast',
        bmiCategory: 'OVERWEIGHT',
        prepTime: '8 min',
        recipe: [
            'Boil eggs',
            'Remove yolk',
            'Sprinkle pepper'
        ],
        ingredients: ['Eggs', 'Pepper', 'Salt'],
        macros: { protein: 26, carbs: 2, fats: 1 },
        healthTags: ['low-calorie', 'high-protein', 'weight-loss'],
        excludeConditions: []
    },
    overweight_nonveg_2: {
        id: 'ow_nonveg_2',
        name: 'Grilled Fish',
        category: 'Non-Veg',
        calories: 220,
        mealType: 'dinner',
        bmiCategory: 'OVERWEIGHT',
        prepTime: '18 min',
        recipe: [
            'Marinate fish lightly',
            'Grill without oil'
        ],
        ingredients: ['Fish', 'Lemon', 'Spices', 'Herbs'],
        macros: { protein: 32, carbs: 0, fats: 8 },
        healthTags: ['low-calorie', 'high-protein', 'omega-3'],
        excludeConditions: []
    },

    // OBESE / HIGH RISK (VEG)
    obese_veg_1: {
        id: 'ob_veg_1',
        name: 'Steamed Vegetables',
        category: 'Veg',
        calories: 130,
        mealType: 'lunch',
        bmiCategory: 'OBESE',
        prepTime: '15 min',
        recipe: [
            'Steam broccoli, carrot, beans',
            'Add pinch of salt'
        ],
        ingredients: ['Broccoli', 'Carrot', 'Green beans', 'Salt'],
        macros: { protein: 6, carbs: 20, fats: 1 },
        healthTags: ['low-calorie', 'nutrient-dense', 'weight-loss'],
        excludeConditions: []
    },
    obese_veg_2: {
        id: 'ob_veg_2',
        name: 'Oats Porridge',
        category: 'Veg',
        calories: 170,
        mealType: 'breakfast',
        bmiCategory: 'OBESE',
        prepTime: '10 min',
        recipe: [
            'Cook oats in water',
            'Add cinnamon'
        ],
        ingredients: ['Oats', 'Water', 'Cinnamon'],
        macros: { protein: 6, carbs: 28, fats: 3 },
        healthTags: ['low-calorie', 'high-fiber', 'filling'],
        excludeConditions: []
    },

    // OBESE / HIGH RISK (NON-VEG)
    obese_nonveg_1: {
        id: 'ob_nonveg_1',
        name: 'Clear Chicken Soup',
        category: 'Non-Veg',
        calories: 160,
        mealType: 'dinner',
        bmiCategory: 'OBESE',
        prepTime: '25 min',
        recipe: [
            'Boil chicken with spices',
            'Strain and serve'
        ],
        ingredients: ['Chicken breast', 'Broth', 'Spices', 'Herbs'],
        macros: { protein: 28, carbs: 2, fats: 2 },
        healthTags: ['low-calorie', 'high-protein', 'healing'],
        excludeConditions: []
    }
};

/**
 * Diet Variants - 10 unique combinations for different user indices
 * Each variant selects different foods to provide variety
 */
const DIET_VARIANTS = [
    // Variant 0: Mix vegetables with high protein non-veg for balance
    {
        foods: [
            'underweight_veg_1',
            'normal_veg_1',
            'overweight_veg_1',
            'obese_veg_1',
            'underweight_nonveg_1',
            'normal_nonveg_1',
            'overweight_nonveg_1',
            'obese_nonveg_1'
        ]
    },
    // Variant 1: Focus on vegetarian options with lighter meals
    {
        foods: [
            'underweight_veg_2',
            'normal_veg_2',
            'overweight_veg_2',
            'obese_veg_2',
            'normal_nonveg_2',
            'underweight_nonveg_2',
            'overweight_nonveg_2',
            'obese_nonveg_1'
        ]
    },
    // Variant 2: High protein focus
    {
        foods: [
            'underweight_nonveg_1',
            'underweight_nonveg_2',
            'normal_nonveg_1',
            'normal_nonveg_2',
            'overweight_nonveg_1',
            'overweight_nonveg_2',
            'obese_nonveg_1',
            'normal_veg_1'
        ]
    },
    // Variant 3: Balanced mix with emphasis on underweight
    {
        foods: [
            'underweight_veg_1',
            'underweight_veg_2',
            'underweight_nonveg_1',
            'underweight_nonveg_2',
            'normal_veg_1',
            'normal_nonveg_1',
            'overweight_veg_1',
            'obese_veg_1'
        ]
    },
    // Variant 4: Weight management focus
    {
        foods: [
            'overweight_veg_1',
            'overweight_veg_2',
            'overweight_nonveg_1',
            'overweight_nonveg_2',
            'obese_veg_1',
            'obese_veg_2',
            'obese_nonveg_1',
            'normal_veg_2'
        ]
    },
    // Variant 5: Mixed categories evenly
    {
        foods: [
            'underweight_veg_3',
            'normal_veg_1',
            'overweight_veg_1',
            'obese_veg_2',
            'underweight_nonveg_2',
            'normal_nonveg_2',
            'overweight_nonveg_1',
            'obese_nonveg_1'
        ]
    },
    // Variant 6: Protein-rich vegetarian
    {
        foods: [
            'underweight_veg_2',
            'underweight_veg_3',
            'normal_veg_2',
            'overweight_veg_1',
            'obese_veg_1',
            'underweight_nonveg_1',
            'normal_nonveg_1',
            'obese_nonveg_1'
        ]
    },
    // Variant 7: Light meals emphasis
    {
        foods: [
            'overweight_veg_2',
            'obese_veg_1',
            'obese_veg_2',
            'overweight_nonveg_2',
            'obese_nonveg_1',
            'normal_veg_1',
            'normal_nonveg_1',
            'underweight_veg_1'
        ]
    },
    // Variant 8: All categories with variety
    {
        foods: [
            'underweight_veg_1',
            'underweight_veg_2',
            'normal_veg_1',
            'normal_veg_2',
            'overweight_veg_1',
            'obese_veg_1',
            'underweight_nonveg_1',
            'normal_nonveg_2'
        ]
    },
    // Variant 9: Comprehensive with all food types
    {
        foods: [
            'underweight_veg_3',
            'underweight_nonveg_1',
            'normal_veg_2',
            'normal_nonveg_2',
            'overweight_veg_2',
            'overweight_nonveg_1',
            'obese_veg_2',
            'obese_nonveg_1'
        ]
    }
];

/**
 * Get foods for a specific BMI category and variant
 */
function getFoodsForBMICategory(bmiCategory, variantIndex = 0) {
    const variant = DIET_VARIANTS[variantIndex % 10];
    const variantFoods = variant.foods
        .map(foodId => DIET_DATA[foodId])
        .filter(food => food.bmiCategory === bmiCategory);
    return variantFoods;
}

/**
 * Get a specific food by ID
 */
function getFoodById(foodId) {
    return DIET_DATA[foodId];
}

/**
 * Get all foods for a variant
 */
function getFoodsForVariant(variantIndex = 0) {
    const variant = DIET_VARIANTS[variantIndex % 10];
    return variant.foods.map(foodId => DIET_DATA[foodId]);
}

/**
 * Get BMI color styling
 */
function getBMIStyle(bmiValue) {
    if (bmiValue < 18.5) {
        return { color: '#ef4444', icon: '⚠️', label: 'Underweight', category: 'UNDERWEIGHT' };
    }
    if (bmiValue < 25) {
        return { color: '#22c55e', icon: '✓', label: 'Normal Weight', category: 'NORMAL' };
    }
    if (bmiValue < 30) {
        return { color: '#f97316', icon: '⚠️', label: 'Overweight', category: 'OVERWEIGHT' };
    }
    return { color: '#ef4444', icon: '⚠️', label: 'Obese', category: 'OBESE' };
}

/**
 * Get calorie target based on BMI category
 */
function getCalorieTargetByCategory(bmiCategory, weight = 70) {
    const targets = {
        'UNDERWEIGHT': 2400,
        'NORMAL': 2000,
        'OVERWEIGHT': 1800,
        'OBESE': 1600
    };
    return targets[bmiCategory] || 2000;
}
