/**
 * FitFuel - Personalized Diet System
 * Deterministic variation system with 10 unique diet variants
 * Frontend-only, using localStorage for user identification
 */

class PersonalizedDietSystem {
    constructor() {
        this.VARIANTS_COUNT = 10;
        this.storageKey = 'fitfuel_user_id';
        this.variantKey = 'fitfuel_current_variant';
        this.initializeUser();
    }

    /**
     * Initialize user with unique ID if not exists
     */
    initializeUser() {
        let userId = localStorage.getItem(this.storageKey);
        if (!userId) {
            // Generate deterministic user ID based on login count
            const loginCount = this.getLoginCount();
            userId = loginCount % this.VARIANTS_COUNT;
            localStorage.setItem(this.storageKey, userId);
            this.incrementLoginCount();
        }
        this.userId = userId;
    }

    /**
     * Get login count for user identification
     */
    getLoginCount() {
        let count = sessionStorage.getItem('fitfuel_login_count');
        count = count ? parseInt(count) + 1 : 1;
        sessionStorage.setItem('fitfuel_login_count', count);
        return count;
    }

    /**
     * Increment login count
     */
    incrementLoginCount() {
        const count = localStorage.getItem('fitfuel_login_attempt_count') || '0';
        localStorage.setItem('fitfuel_login_attempt_count', parseInt(count) + 1);
    }

    /**
     * Get current user variant (0-9)
     */
    getCurrentVariant() {
        const userId = this.userId;
        let currentVariant = localStorage.getItem(this.variantKey + '_' + userId);
        if (!currentVariant) {
            currentVariant = 0;
            localStorage.setItem(this.variantKey + '_' + userId, currentVariant);
        }
        return parseInt(currentVariant);
    }

    /**
     * Cycle to next diet variant for current user
     */
    getNextVariant() {
        const userId = this.userId;
        let currentVariant = this.getCurrentVariant();
        const nextVariant = (currentVariant + 1) % this.VARIANTS_COUNT;
        localStorage.setItem(this.variantKey + '_' + userId, nextVariant);
        return nextVariant;
    }

    /**
     * Get diet variant foods based on variant number
     * Returns appropriate diet set for the variant
     */
    getDietVariantFoods(variantNumber, bmiCategory) {
        return getDietVariantDataset(variantNumber, bmiCategory);
    }

    /**
     * Generate personalized diet based on user BMI and variant
     */
    generatePersonalizedDiet(bmi, weight, dietaryPreference = 'both', healthConditions = []) {
        const bmiCategory = this.getBMICategory(bmi);
        const currentVariant = this.getCurrentVariant();
        
        // Get variant-specific foods
        const variantFoods = this.getDietVariantFoods(currentVariant, bmiCategory);
        
        // Generate 7-day plan with variant foods
        return this.generateSevenDayPlanFromVariant(variantFoods, bmi, weight, bmiCategory, dietaryPreference, healthConditions);
    }

    /**
     * Determine BMI category
     */
    getBMICategory(bmi) {
        if (bmi < 18.5) return 'UNDERWEIGHT';
        if (bmi < 25) return 'NORMAL';
        if (bmi < 30) return 'OVERWEIGHT';
        return 'OBESE';
    }

    /**
     * Generate 7-day plan from variant foods
     */
    generateSevenDayPlanFromVariant(variantFoods, bmi, weight, bmiCategory, dietaryPreference, healthConditions) {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        const mealTypes = ['breakfast', 'lunch', 'snack', 'dinner'];
        const calorieTarget = this.getCalorieTarget(bmi, weight);
        const plan = {};

        for (let dayIndex = 0; dayIndex < days.length; dayIndex++) {
            const day = days[dayIndex];
            plan[day] = {};
            let dayCalories = 0;

            for (let mealType of mealTypes) {
                // Get foods for this meal type
                let mealFoods = variantFoods.filter(f => 
                    f.mealType === mealType && 
                    this.isSuitableForPreference(f, dietaryPreference) &&
                    this.isSuitableForBMI(f, bmiCategory) &&
                    this.isNotExcluded(f, healthConditions)
                );

                // If no foods found, get any available
                if (mealFoods.length === 0) {
                    mealFoods = variantFoods.filter(f => 
                        f.mealType === mealType && 
                        this.isNotExcluded(f, healthConditions)
                    );
                }

                // Select random food
                const food = mealFoods.length > 0 
                    ? mealFoods[Math.floor(Math.random() * mealFoods.length)]
                    : null;

                if (food) {
                    plan[day][mealType] = {
                        id: food.id,
                        meal: food.name,
                        calories: food.calories,
                        category: food.category,
                        macros: food.macros,
                        tags: food.healthTags,
                        recipe: food.recipe,
                        ingredients: food.ingredients,
                        prepTime: food.prepTime
                    };
                    dayCalories += food.calories;
                } else {
                    plan[day][mealType] = {
                        id: null,
                        meal: 'No meal available',
                        calories: 0,
                        category: 'N/A',
                        macros: { protein: 0, carbs: 0, fats: 0 },
                        tags: [],
                        recipe: [],
                        ingredients: [],
                        prepTime: '0 min'
                    };
                }
            }

            plan[day].dailyCalories = dayCalories;
            plan[day].calorieTarget = calorieTarget;
            plan[day].calorieVariance = dayCalories - calorieTarget;
        }

        return {
            plan: plan,
            calorieTarget: calorieTarget,
            bmi: bmi,
            bmiCategory: bmiCategory,
            variant: this.getCurrentVariant(),
            userId: this.userId,
            dietaryPreference: dietaryPreference,
            healthConditions: healthConditions,
            generatedAt: new Date().toISOString()
        };
    }

    /**
     * Check if food is suitable for preference
     */
    isSuitableForPreference(food, preference) {
        if (preference === 'both') return true;
        return food.category === (preference === 'veg' ? 'Veg' : 'Non-Veg');
    }

    /**
     * Check if food is suitable for BMI category
     */
    isSuitableForBMI(food, bmiCategory) {
        if (!food.bmiRanges) return true;
        return food.bmiRanges.includes(bmiCategory);
    }

    /**
     * Check if food is not excluded by health conditions
     */
    isNotExcluded(food, healthConditions) {
        if (!food.excludeConditions || food.excludeConditions.length === 0) return true;
        for (let condition of healthConditions) {
            if (food.excludeConditions.includes(condition)) return false;
        }
        return true;
    }

    /**
     * Calculate calorie target based on BMI and weight
     */
    getCalorieTarget(bmi, weight) {
        // Base: 2000 calories for average adult
        // Adjust based on BMI: underweight gets more, obese gets less
        if (bmi < 18.5) return 2400; // Underweight: surplus
        if (bmi < 25) return 2000; // Normal: maintenance
        if (bmi < 30) return 1800; // Overweight: mild deficit
        return 1600; // Obese: significant deficit
    }

    /**
     * Get BMI visual styling
     */
    getBMIStyle(bmi) {
        if (bmi < 18.5) {
            return { color: '#ef4444', icon: '⚠️', label: 'Underweight', status: 'warning' };
        }
        if (bmi < 25) {
            return { color: '#22c55e', icon: '✓', label: 'Normal Weight', status: 'good' };
        }
        if (bmi < 30) {
            return { color: '#f97316', icon: '⚠️', label: 'Overweight', status: 'warning' };
        }
        return { color: '#ef4444', icon: '⚠️', label: 'Obese', status: 'danger' };
    }
}

/**
 * Diet Variant Datasets - 10 Unique Variants
 * Each variant has different food selections for variety
 */

function getDietVariantDataset(variantNumber, bmiCategory) {
    const datasets = {
        0: getDietVariant0(),
        1: getDietVariant1(),
        2: getDietVariant2(),
        3: getDietVariant3(),
        4: getDietVariant4(),
        5: getDietVariant5(),
        6: getDietVariant6(),
        7: getDietVariant7(),
        8: getDietVariant8(),
        9: getDietVariant9()
    };
    
    return datasets[variantNumber % 10] || datasets[0];
}

// Variant 0 - Mediterranean Focus
function getDietVariant0() {
    return [
        {
            id: 'v0-breakfast-1',
            name: 'Mediterranean Breakfast Platter',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['UNDERWEIGHT', 'NORMAL', 'OVERWEIGHT'],
            calories: 380,
            macros: { protein: 14, carbs: 42, fats: 15 },
            healthTags: ['heart-healthy', 'mediterranean', 'high-fiber'],
            ingredients: ['Whole wheat bread', 'Feta cheese', 'Olives', 'Tomatoes', 'Cucumbers', 'Olive oil'],
            recipe: ['Toast whole wheat bread', 'Arrange toppings', 'Drizzle olive oil', 'Serve fresh'],
            excludeConditions: ['LACTOSE_INTOLERANCE'],
            prepTime: '10 min'
        },
        {
            id: 'v0-breakfast-2',
            name: 'Spinach and Feta Egg Scramble',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 320,
            macros: { protein: 20, carbs: 18, fats: 18 },
            healthTags: ['high-protein', 'iron-rich', 'greek-cuisine'],
            ingredients: ['Eggs', 'Fresh spinach', 'Feta cheese', 'Olive oil', 'Garlic', 'Salt'],
            recipe: ['Heat olive oil', 'Sauté spinach and garlic', 'Add scrambled eggs', 'Mix with feta', 'Serve hot'],
            excludeConditions: ['LACTOSE_INTOLERANCE'],
            prepTime: '12 min'
        },
        {
            id: 'v0-lunch-1',
            name: 'Greek Salad Bowl with Chickpeas',
            category: 'Veg',
            mealType: 'lunch',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 480,
            macros: { protein: 16, carbs: 52, fats: 20 },
            healthTags: ['high-fiber', 'plant-based', 'low-sodium'],
            ingredients: ['Tomatoes', 'Cucumbers', 'Red onion', 'Olives', 'Feta', 'Chickpeas', 'Olive oil'],
            recipe: ['Chop vegetables', 'Add chickpeas', 'Combine olives and feta', 'Dress with olive oil and vinegar', 'Toss gently'],
            excludeConditions: [],
            prepTime: '15 min'
        },
        {
            id: 'v0-lunch-2',
            name: 'Mediterranean Pasta with Vegetables',
            category: 'Veg',
            mealType: 'lunch',
            bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
            calories: 520,
            macros: { protein: 18, carbs: 68, fats: 14 },
            healthTags: ['italian-cuisine', 'high-carb', 'antioxidants'],
            ingredients: ['Whole wheat pasta', 'Tomatoes', 'Zucchini', 'Bell peppers', 'Garlic', 'Olive oil', 'Basil'],
            recipe: ['Cook pasta', 'Sauté vegetables with garlic', 'Mix with pasta', 'Top with basil', 'Drizzle olive oil'],
            excludeConditions: [],
            prepTime: '20 min'
        },
        {
            id: 'v0-snack-1',
            name: 'Greek Yogurt with Honey and Walnuts',
            category: 'Veg',
            mealType: 'snack',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 220,
            macros: { protein: 16, carbs: 20, fats: 9 },
            healthTags: ['probiotics', 'high-protein', 'calcium-rich'],
            ingredients: ['Greek yogurt', 'Raw walnuts', 'Honey', 'Cinnamon'],
            recipe: ['Pour yogurt into bowl', 'Add walnuts', 'Drizzle honey', 'Sprinkle cinnamon'],
            excludeConditions: ['LACTOSE_INTOLERANCE'],
            prepTime: '3 min'
        },
        {
            id: 'v0-dinner-1',
            name: 'Mediterranean Baked Fish with Rosemary',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 420,
            macros: { protein: 38, carbs: 22, fats: 16 },
            healthTags: ['omega-3', 'high-protein', 'heart-healthy'],
            ingredients: ['Salmon fillet', 'Rosemary', 'Lemon', 'Olive oil', 'Garlic', 'Sea salt'],
            recipe: ['Preheat oven to 400F', 'Place salmon on foil', 'Add herbs and lemon', 'Bake 15 minutes', 'Serve with vegetables'],
            excludeConditions: [],
            prepTime: '25 min'
        },
        {
            id: 'v0-dinner-2',
            name: 'Grilled Chicken with Herb Sauce',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 380,
            macros: { protein: 40, carbs: 18, fats: 14 },
            healthTags: ['high-protein', 'low-fat', 'muscle-building'],
            ingredients: ['Chicken breast', 'Fresh herbs', 'Lemon', 'Olive oil', 'Garlic'],
            recipe: ['Grill chicken 6-7 minutes per side', 'Make herb sauce', 'Serve with vegetables', 'Garnish with fresh herbs'],
            excludeConditions: [],
            prepTime: '20 min'
        }
    ];
}

// Variant 1 - Asian Fusion
function getDietVariant1() {
    return [
        {
            id: 'v1-breakfast-1',
            name: 'Asian Rice Congee with Eggs',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
            calories: 380,
            macros: { protein: 12, carbs: 54, fats: 8 },
            healthTags: ['high-carb', 'easy-digestible', 'traditional'],
            ingredients: ['Rice', 'Eggs', 'Ginger', 'Garlic', 'Soy sauce', 'Green onions'],
            recipe: ['Cook rice until soft', 'Add water to make congee', 'Top with fried eggs', 'Add condiments', 'Serve hot'],
            excludeConditions: [],
            prepTime: '30 min'
        },
        {
            id: 'v1-breakfast-2',
            name: 'Miso Soup with Tofu',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 240,
            macros: { protein: 14, carbs: 20, fats: 8 },
            healthTags: ['probiotics', 'plant-based', 'low-calorie'],
            ingredients: ['Miso paste', 'Tofu', 'Nori', 'Green onions', 'Dashi stock'],
            recipe: ['Heat dashi', 'Dissolve miso paste', 'Add tofu cubes', 'Simmer gently', 'Serve hot'],
            excludeConditions: [],
            prepTime: '10 min'
        },
        {
            id: 'v1-lunch-1',
            name: 'Thai Green Curry with Vegetables',
            category: 'Veg',
            mealType: 'lunch',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 520,
            macros: { protein: 16, carbs: 48, fats: 22 },
            healthTags: ['spicy', 'antioxidants', 'thai-cuisine'],
            ingredients: ['Coconut milk', 'Green curry paste', 'Vegetables', 'Tofu', 'Lime', 'Basil'],
            recipe: ['Fry curry paste', 'Add coconut milk', 'Add vegetables', 'Simmer until soft', 'Garnish with basil'],
            excludeConditions: [],
            prepTime: '25 min'
        },
        {
            id: 'v1-lunch-2',
            name: 'Vietnamese Pho with Noodles',
            category: 'Non-Veg',
            mealType: 'lunch',
            bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
            calories: 560,
            macros: { protein: 32, carbs: 62, fats: 12 },
            healthTags: ['high-carb', 'aromatic', 'vietnamese-cuisine'],
            ingredients: ['Rice noodles', 'Beef broth', 'Beef', 'Star anise', 'Cinnamon', 'Herbs'],
            recipe: ['Simmer broth with spices', 'Cook noodles', 'Add beef', 'Pour broth over', 'Top with fresh herbs'],
            excludeConditions: [],
            prepTime: '40 min'
        },
        {
            id: 'v1-snack-1',
            name: 'Edamame with Sea Salt',
            category: 'Veg',
            mealType: 'snack',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 180,
            macros: { protein: 18, carbs: 14, fats: 8 },
            healthTags: ['high-protein', 'plant-based', 'low-calorie'],
            ingredients: ['Edamame', 'Sea salt', 'Garlic powder'],
            recipe: ['Boil water', 'Add edamame', 'Cook 5 minutes', 'Drain and salt', 'Serve warm'],
            excludeConditions: [],
            prepTime: '8 min'
        },
        {
            id: 'v1-dinner-1',
            name: 'Teriyaki Salmon with Asian Vegetables',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 480,
            macros: { protein: 36, carbs: 32, fats: 18 },
            healthTags: ['omega-3', 'high-protein', 'asian-inspired'],
            ingredients: ['Salmon', 'Teriyaki sauce', 'Bok choy', 'Mushrooms', 'Ginger', 'Garlic'],
            recipe: ['Brush salmon with sauce', 'Grill 6 minutes', 'Stir-fry vegetables', 'Combine and serve'],
            excludeConditions: [],
            prepTime: '20 min'
        },
        {
            id: 'v1-dinner-2',
            name: 'Beef and Broccoli Stir-Fry',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
            calories: 520,
            macros: { protein: 38, carbs: 38, fats: 16 },
            healthTags: ['high-protein', 'asian-cuisine', 'muscle-building'],
            ingredients: ['Beef strips', 'Broccoli', 'Soy sauce', 'Ginger', 'Garlic', 'Sesame oil'],
            recipe: ['Stir-fry beef', 'Add broccoli', 'Add sauce', 'Cook until tender', 'Top with sesame seeds'],
            excludeConditions: [],
            prepTime: '18 min'
        }
    ];
}

// Variant 2 - Indian Spiced
function getDietVariant2() {
    return [
        {
            id: 'v2-breakfast-1',
            name: 'Masala Dosa with Sambar',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
            calories: 420,
            macros: { protein: 12, carbs: 64, fats: 10 },
            healthTags: ['high-carb', 'indian-cuisine', 'traditional'],
            ingredients: ['Dosa batter', 'Potato', 'Onion', 'Spices', 'Sambar powder'],
            recipe: ['Prepare dosa batter', 'Cook on griddle', 'Fill with potato', 'Serve with sambar', 'Add chutney'],
            excludeConditions: [],
            prepTime: '25 min'
        },
        {
            id: 'v2-breakfast-2',
            name: 'Upma with Vegetables',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 320,
            macros: { protein: 10, carbs: 42, fats: 12 },
            healthTags: ['high-fiber', 'vegetarian', 'south-indian'],
            ingredients: ['Semolina', 'Vegetables', 'Mustard seeds', 'Curry leaves', 'Ghee'],
            recipe: ['Toast semolina', 'Sauté mustard seeds', 'Add vegetables', 'Add water', 'Cook until done'],
            excludeConditions: [],
            prepTime: '15 min'
        },
        {
            id: 'v2-lunch-1',
            name: 'Chana Masala with Roti',
            category: 'Veg',
            mealType: 'lunch',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 520,
            macros: { protein: 18, carbs: 68, fats: 12 },
            healthTags: ['high-protein', 'plant-based', 'high-fiber'],
            ingredients: ['Chickpeas', 'Tomatoes', 'Onions', 'Ginger-garlic paste', 'Spices', 'Whole wheat roti'],
            recipe: ['Sauté onions', 'Add ginger-garlic paste', 'Add spices', 'Add chickpeas and tomatoes', 'Serve with roti'],
            excludeConditions: [],
            prepTime: '30 min'
        },
        {
            id: 'v2-lunch-2',
            name: 'Dal Tadka with Brown Rice',
            category: 'Veg',
            mealType: 'lunch',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 480,
            macros: { protein: 16, carbs: 72, fats: 8 },
            healthTags: ['high-protein', 'high-fiber', 'traditional'],
            ingredients: ['Lentils', 'Brown rice', 'Cumin', 'Coriander', 'Tomatoes', 'Ghee'],
            recipe: ['Cook lentils', 'Cook rice separately', 'Prepare tadka', 'Mix together', 'Serve hot'],
            excludeConditions: [],
            prepTime: '35 min'
        },
        {
            id: 'v2-snack-1',
            name: 'Roasted Chickpeas with Spices',
            category: 'Veg',
            mealType: 'snack',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 200,
            macros: { protein: 12, carbs: 24, fats: 6 },
            healthTags: ['high-protein', 'crunchy', 'plant-based'],
            ingredients: ['Chickpeas', 'Olive oil', 'Chaat masala', 'Lemon juice'],
            recipe: ['Dry chickpeas', 'Toss with oil and spices', 'Roast at 400F', 'Cool and serve'],
            excludeConditions: [],
            prepTime: '25 min'
        },
        {
            id: 'v2-dinner-1',
            name: 'Tandoori Chicken with Yogurt Marinade',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 420,
            macros: { protein: 42, carbs: 18, fats: 14 },
            healthTags: ['high-protein', 'indian-cuisine', 'low-fat'],
            ingredients: ['Chicken', 'Greek yogurt', 'Tandoori masala', 'Lemon', 'Ginger-garlic paste'],
            recipe: ['Marinate chicken', 'Grill 15 minutes', 'Turn occasionally', 'Serve with fresh lemon'],
            excludeConditions: [],
            prepTime: '30 min'
        },
        {
            id: 'v2-dinner-2',
            name: 'Butter Chicken with Basmati Rice',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
            calories: 560,
            macros: { protein: 36, carbs: 52, fats: 18 },
            healthTags: ['high-protein', 'aromatic', 'indulgent'],
            ingredients: ['Chicken', 'Tomato gravy', 'Cream', 'Basmati rice', 'Butter', 'Spices'],
            recipe: ['Cook chicken', 'Prepare tomato gravy', 'Add cream and butter', 'Cook rice', 'Serve together'],
            excludeConditions: [],
            prepTime: '35 min'
        }
    ];
}

// Variant 3 - Fitness Focused (High Protein)
function getDietVariant3() {
    return [
        {
            id: 'v3-breakfast-1',
            name: 'High-Protein Egg White Omelet',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 280,
            macros: { protein: 32, carbs: 12, fats: 8 },
            healthTags: ['high-protein', 'low-carb', 'muscle-building'],
            ingredients: ['Egg whites', 'Spinach', 'Mushrooms', 'Low-fat cheese', 'Olive oil spray'],
            recipe: ['Heat non-stick pan', 'Add egg whites', 'Add vegetables', 'Fold in cheese', 'Serve immediately'],
            excludeConditions: [],
            prepTime: '10 min'
        },
        {
            id: 'v3-breakfast-2',
            name: 'Protein Pancakes with Berries',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
            calories: 360,
            macros: { protein: 28, carbs: 38, fats: 6 },
            healthTags: ['high-protein', 'antioxidants', 'tasty'],
            ingredients: ['Protein powder', 'Oats', 'Eggs', 'Berries', 'Almond milk'],
            recipe: ['Mix pancake batter', 'Cook on griddle', 'Top with berries', 'Drizzle honey'],
            excludeConditions: [],
            prepTime: '15 min'
        },
        {
            id: 'v3-lunch-1',
            name: 'Grilled Chicken Breast with Quinoa',
            category: 'Non-Veg',
            mealType: 'lunch',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 580,
            macros: { protein: 48, carbs: 54, fats: 10 },
            healthTags: ['high-protein', 'complete-protein', 'muscle-building'],
            ingredients: ['Chicken breast', 'Quinoa', 'Broccoli', 'Lemon', 'Olive oil'],
            recipe: ['Grill chicken', 'Cook quinoa', 'Steam broccoli', 'Plate together', 'Squeeze lemon'],
            excludeConditions: [],
            prepTime: '25 min'
        },
        {
            id: 'v3-lunch-2',
            name: 'Turkey Ground Lean Bowl',
            category: 'Non-Veg',
            mealType: 'lunch',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 520,
            macros: { protein: 46, carbs: 42, fats: 12 },
            healthTags: ['high-protein', 'low-fat', 'lean-meat'],
            ingredients: ['Ground turkey', 'Brown rice', 'Mixed vegetables', 'Low-sodium sauce'],
            recipe: ['Brown turkey', 'Cook rice', 'Stir-fry vegetables', 'Combine all', 'Serve hot'],
            excludeConditions: [],
            prepTime: '20 min'
        },
        {
            id: 'v3-snack-1',
            name: 'Protein Shaker with Isolate',
            category: 'Veg',
            mealType: 'snack',
            bmiRanges: ['UNDERWEIGHT', 'NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 140,
            macros: { protein: 28, carbs: 12, fats: 1 },
            healthTags: ['high-protein', 'quick', 'convenient'],
            ingredients: ['Whey protein', 'Almond milk', 'Banana'],
            recipe: ['Add protein to shaker', 'Add milk', 'Add banana', 'Shake well', 'Serve immediately'],
            excludeConditions: [],
            prepTime: '5 min'
        },
        {
            id: 'v3-dinner-1',
            name: 'Baked Cod with Sweet Potato',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 480,
            macros: { protein: 44, carbs: 48, fats: 8 },
            healthTags: ['high-protein', 'omega-3', 'lean-fish'],
            ingredients: ['Cod fillet', 'Sweet potato', 'Asparagus', 'Lemon', 'Herbs'],
            recipe: ['Bake cod at 400F', 'Roast sweet potato', 'Steam asparagus', 'Plate and serve'],
            excludeConditions: [],
            prepTime: '25 min'
        },
        {
            id: 'v3-dinner-2',
            name: 'Lean Beef Steak with Vegetables',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 520,
            macros: { protein: 50, carbs: 32, fats: 14 },
            healthTags: ['high-protein', 'iron-rich', 'muscle-building'],
            ingredients: ['Lean beef steak', 'Vegetables', 'Olive oil', 'Garlic', 'Herbs'],
            recipe: ['Grill steak 4-5 min per side', 'Sauté vegetables', 'Rest meat', 'Plate and serve'],
            excludeConditions: [],
            prepTime: '20 min'
        }
    ];
}

// Variant 4 - Low Calorie Focus
function getDietVariant4() {
    return [
        {
            id: 'v4-breakfast-1',
            name: 'Veggie Loaded Egg White Scramble',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['OVERWEIGHT', 'OBESE'],
            calories: 180,
            macros: { protein: 20, carbs: 16, fats: 3 },
            healthTags: ['low-calorie', 'high-protein', 'vegetable-rich'],
            ingredients: ['Egg whites', 'Broccoli', 'Carrots', 'Onion', 'Spray oil'],
            recipe: ['Spray oil in pan', 'Add vegetables', 'Pour egg whites', 'Scramble together', 'Serve hot'],
            excludeConditions: [],
            prepTime: '10 min'
        },
        {
            id: 'v4-breakfast-2',
            name: 'Fruit Salad with Cottage Cheese',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['OVERWEIGHT', 'OBESE'],
            calories: 200,
            macros: { protein: 18, carbs: 24, fats: 2 },
            healthTags: ['low-fat', 'high-protein', 'probiotic-friendly'],
            ingredients: ['Cottage cheese', 'Berries', 'Melon', 'Papaya'],
            recipe: ['Chop fruits', 'Add cottage cheese', 'Mix gently', 'Serve chilled'],
            excludeConditions: [],
            prepTime: '5 min'
        },
        {
            id: 'v4-lunch-1',
            name: 'Grilled Fish with Steamed Vegetables',
            category: 'Non-Veg',
            mealType: 'lunch',
            bmiRanges: ['OVERWEIGHT', 'OBESE'],
            calories: 380,
            macros: { protein: 42, carbs: 28, fats: 8 },
            healthTags: ['low-calorie', 'high-protein', 'omega-3'],
            ingredients: ['Fish fillet', 'Broccoli', 'Carrots', 'Zucchini', 'Lemon'],
            recipe: ['Grill fish', 'Steam vegetables', 'Season with lemon', 'Plate together'],
            excludeConditions: [],
            prepTime: '20 min'
        },
        {
            id: 'v4-lunch-2',
            name: 'Vegetable Soup with Lean Chicken',
            category: 'Non-Veg',
            mealType: 'lunch',
            bmiRanges: ['OVERWEIGHT', 'OBESE'],
            calories: 320,
            macros: { protein: 32, carbs: 32, fats: 4 },
            healthTags: ['low-calorie', 'warming', 'filling'],
            ingredients: ['Chicken breast', 'Vegetable broth', 'Vegetables', 'Herbs'],
            recipe: ['Heat broth', 'Add diced chicken', 'Add vegetables', 'Simmer 15 min', 'Serve hot'],
            excludeConditions: [],
            prepTime: '25 min'
        },
        {
            id: 'v4-snack-1',
            name: 'Green Tea with Almonds',
            category: 'Veg',
            mealType: 'snack',
            bmiRanges: ['OVERWEIGHT', 'OBESE'],
            calories: 120,
            macros: { protein: 6, carbs: 8, fats: 7 },
            healthTags: ['low-calorie', 'antioxidants', 'metabolism-boost'],
            ingredients: ['Green tea', 'Raw almonds'],
            recipe: ['Brew green tea', 'Serve with almonds', 'Enjoy slowly'],
            excludeConditions: [],
            prepTime: '5 min'
        },
        {
            id: 'v4-dinner-1',
            name: 'Baked Tilapia with Herbs',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['OVERWEIGHT', 'OBESE'],
            calories: 360,
            macros: { protein: 40, carbs: 18, fats: 8 },
            healthTags: ['low-calorie', 'lean-fish', 'quick'],
            ingredients: ['Tilapia fillet', 'Fresh herbs', 'Lemon', 'Garlic'],
            recipe: ['Place tilapia on foil', 'Add herbs and lemon', 'Bake 12 minutes', 'Serve with vegetables'],
            excludeConditions: [],
            prepTime: '20 min'
        },
        {
            id: 'v4-dinner-2',
            name: 'Turkey Meatballs with Zucchini Noodles',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['OVERWEIGHT', 'OBESE'],
            calories: 340,
            macros: { protein: 38, carbs: 22, fats: 10 },
            healthTags: ['low-calorie', 'low-carb', 'lean'],
            ingredients: ['Ground turkey', 'Whole grain breadcrumbs', 'Zucchini', 'Tomato sauce'],
            recipe: ['Make meatballs', 'Bake at 375F', 'Spiralize zucchini', 'Combine with sauce'],
            excludeConditions: [],
            prepTime: '30 min'
        }
    ];
}

// Variant 5 - Plant-Based Focus
function getDietVariant5() {
    return [
        {
            id: 'v5-breakfast-1',
            name: 'Tofu Scramble with Herbs',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['UNDERWEIGHT', 'NORMAL', 'OVERWEIGHT'],
            calories: 320,
            macros: { protein: 18, carbs: 28, fats: 14 },
            healthTags: ['vegan', 'plant-based', 'complete-protein'],
            ingredients: ['Firm tofu', 'Turmeric', 'Nutritional yeast', 'Vegetables', 'Olive oil'],
            recipe: ['Crumble tofu', 'Heat oil', 'Add tofu and spices', 'Add vegetables', 'Cook until golden'],
            excludeConditions: [],
            prepTime: '15 min'
        },
        {
            id: 'v5-breakfast-2',
            name: 'Coconut Milk Porridge with Seeds',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
            calories: 380,
            macros: { protein: 12, carbs: 52, fats: 14 },
            healthTags: ['vegan', 'plant-based', 'high-carb'],
            ingredients: ['Rolled oats', 'Coconut milk', 'Chia seeds', 'Hemp seeds', 'Dates'],
            recipe: ['Cook oats in coconut milk', 'Top with seeds', 'Add dates', 'Serve warm'],
            excludeConditions: [],
            prepTime: '12 min'
        },
        {
            id: 'v5-lunch-1',
            name: 'Lentil and Walnut Bolognese',
            category: 'Veg',
            mealType: 'lunch',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 520,
            macros: { protein: 20, carbs: 68, fats: 16 },
            healthTags: ['vegan', 'plant-based', 'hearty'],
            ingredients: ['Lentils', 'Walnuts', 'Pasta', 'Tomato sauce', 'Vegetables'],
            recipe: ['Cook lentils', 'Pulse with walnuts', 'Cook pasta', 'Combine with sauce', 'Serve'],
            excludeConditions: [],
            prepTime: '30 min'
        },
        {
            id: 'v5-lunch-2',
            name: 'Tempeh Buddha Bowl',
            category: 'Veg',
            mealType: 'lunch',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 480,
            macros: { protein: 22, carbs: 56, fats: 14 },
            healthTags: ['vegan', 'plant-based', 'complete-protein'],
            ingredients: ['Tempeh', 'Quinoa', 'Vegetables', 'Tahini', 'Lemon'],
            recipe: ['Grill tempeh', 'Cook quinoa', 'Arrange vegetables', 'Drizzle tahini', 'Squeeze lemon'],
            excludeConditions: [],
            prepTime: '25 min'
        },
        {
            id: 'v5-snack-1',
            name: 'Hummus with Raw Vegetables',
            category: 'Veg',
            mealType: 'snack',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 200,
            macros: { protein: 8, carbs: 18, fats: 10 },
            healthTags: ['vegan', 'plant-based', 'fiber-rich'],
            ingredients: ['Chickpeas', 'Tahini', 'Lemon', 'Vegetables'],
            recipe: ['Blend chickpeas and tahini', 'Add lemon juice', 'Serve with vegetables'],
            excludeConditions: [],
            prepTime: '10 min'
        },
        {
            id: 'v5-dinner-1',
            name: 'Mushroom Stroganoff with Noodles',
            category: 'Veg',
            mealType: 'dinner',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 520,
            macros: { protein: 16, carbs: 68, fats: 16 },
            healthTags: ['vegan', 'plant-based', 'creamy'],
            ingredients: ['Mushrooms', 'Cashew cream', 'Noodles', 'Onion', 'Garlic'],
            recipe: ['Sauté mushrooms', 'Make cashew cream', 'Cook noodles', 'Combine all', 'Serve hot'],
            excludeConditions: [],
            prepTime: '25 min'
        },
        {
            id: 'v5-dinner-2',
            name: 'Black Bean and Sweet Potato Tacos',
            category: 'Veg',
            mealType: 'dinner',
            bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
            calories: 540,
            macros: { protein: 18, carbs: 72, fats: 14 },
            healthTags: ['vegan', 'plant-based', 'high-fiber'],
            ingredients: ['Black beans', 'Sweet potato', 'Tortillas', 'Vegetables', 'Avocado'],
            recipe: ['Roast sweet potato', 'Warm beans', 'Toast tortillas', 'Fill and assemble', 'Serve with salsa'],
            excludeConditions: [],
            prepTime: '30 min'
        }
    ];
}

// Variant 6 - Mediterranean Lean
function getDietVariant6() {
    return [
        {
            id: 'v6-breakfast-1',
            name: 'Turkish Breakfast Platter',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 340,
            macros: { protein: 16, carbs: 32, fats: 12 },
            healthTags: ['mediterranean', 'traditional', 'heart-healthy'],
            ingredients: ['Whole wheat bread', 'Feta cheese', 'Vegetables', 'Olives', 'Eggs'],
            recipe: ['Arrange bread, cheese, vegetables', 'Hard boil eggs', 'Add olives', 'Serve fresh'],
            excludeConditions: [],
            prepTime: '12 min'
        },
        {
            id: 'v6-breakfast-2',
            name: 'Whole Grain Toast with Avocado',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 320,
            macros: { protein: 12, carbs: 36, fats: 14 },
            healthTags: ['mediterranean', 'heart-healthy', 'plant-based'],
            ingredients: ['Whole grain bread', 'Avocado', 'Tomato', 'Lemon', 'Olive oil'],
            recipe: ['Toast bread', 'Mash avocado', 'Add tomato slices', 'Drizzle olive oil', 'Season and serve'],
            excludeConditions: [],
            prepTime: '8 min'
        },
        {
            id: 'v6-lunch-1',
            name: 'Mediterranean Tuna Salad',
            category: 'Non-Veg',
            mealType: 'lunch',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 420,
            macros: { protein: 36, carbs: 28, fats: 16 },
            healthTags: ['low-calorie', 'high-protein', 'omega-3'],
            ingredients: ['Canned tuna', 'Lettuce', 'Vegetables', 'Olives', 'Olive oil', 'Lemon'],
            recipe: ['Mix tuna with olive oil and lemon', 'Arrange vegetables', 'Toss together', 'Serve fresh'],
            excludeConditions: [],
            prepTime: '10 min'
        },
        {
            id: 'v6-lunch-2',
            name: 'Grilled Vegetables with Chickpeas',
            category: 'Veg',
            mealType: 'lunch',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 480,
            macros: { protein: 16, carbs: 58, fats: 16 },
            healthTags: ['mediterranean', 'vegetarian', 'high-fiber'],
            ingredients: ['Vegetables', 'Chickpeas', 'Olive oil', 'Herbs', 'Lemon'],
            recipe: ['Grill vegetables', 'Toss with chickpeas', 'Add herbs and olive oil', 'Squeeze lemon'],
            excludeConditions: [],
            prepTime: '20 min'
        },
        {
            id: 'v6-snack-1',
            name: 'Olives and Almonds Mix',
            category: 'Veg',
            mealType: 'snack',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 240,
            macros: { protein: 8, carbs: 12, fats: 18 },
            healthTags: ['mediterranean', 'heart-healthy', 'convenient'],
            ingredients: ['Olives', 'Raw almonds', 'Sea salt'],
            recipe: ['Mix almonds and olives', 'Add sea salt', 'Serve as snack'],
            excludeConditions: [],
            prepTime: '2 min'
        },
        {
            id: 'v6-dinner-1',
            name: 'Baked Sardines with Lemon',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 380,
            macros: { protein: 40, carbs: 16, fats: 16 },
            healthTags: ['omega-3', 'high-protein', 'mediterranean'],
            ingredients: ['Sardines', 'Lemon', 'Olive oil', 'Garlic', 'Herbs'],
            recipe: ['Place sardines on foil', 'Add lemon and herbs', 'Bake 12 minutes', 'Serve with vegetables'],
            excludeConditions: [],
            prepTime: '18 min'
        },
        {
            id: 'v6-dinner-2',
            name: 'Grilled Octopus with Vegetables',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 420,
            macros: { protein: 38, carbs: 24, fats: 14 },
            healthTags: ['mediterranean', 'seafood', 'high-protein'],
            ingredients: ['Octopus', 'Vegetables', 'Olive oil', 'Garlic', 'Lemon'],
            recipe: ['Boil octopus briefly', 'Grill with vegetables', 'Add lemon and oil', 'Serve hot'],
            excludeConditions: [],
            prepTime: '35 min'
        }
    ];
}

// Variant 7 - Mexican Spiced
function getDietVariant7() {
    return [
        {
            id: 'v7-breakfast-1',
            name: 'Mexican Breakfast Scramble',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 380,
            macros: { protein: 18, carbs: 42, fats: 12 },
            healthTags: ['spicy', 'mexican-cuisine', 'protein-rich'],
            ingredients: ['Eggs', 'Bell peppers', 'Onions', 'Tortillas', 'Cheese', 'Cilantro'],
            recipe: ['Sauté peppers and onions', 'Scramble eggs', 'Warm tortillas', 'Combine in tortilla', 'Add cilantro'],
            excludeConditions: [],
            prepTime: '15 min'
        },
        {
            id: 'v7-breakfast-2',
            name: 'Black Beans and Avocado Toast',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
            calories: 340,
            macros: { protein: 14, carbs: 48, fats: 10 },
            healthTags: ['mexican-inspired', 'high-fiber', 'plant-based'],
            ingredients: ['Whole grain toast', 'Black beans', 'Avocado', 'Lime', 'Cilantro'],
            recipe: ['Toast bread', 'Warm beans', 'Mash avocado', 'Layer together', 'Add lime and cilantro'],
            excludeConditions: [],
            prepTime: '12 min'
        },
        {
            id: 'v7-lunch-1',
            name: 'Chicken Enchilada Bowl',
            category: 'Non-Veg',
            mealType: 'lunch',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 540,
            macros: { protein: 36, carbs: 56, fats: 14 },
            healthTags: ['mexican-cuisine', 'high-protein', 'spicy'],
            ingredients: ['Chicken', 'Rice', 'Black beans', 'Enchilada sauce', 'Cheese', 'Vegetables'],
            recipe: ['Cook rice and beans', 'Grill chicken', 'Layer in bowl', 'Add enchilada sauce', 'Top with cheese'],
            excludeConditions: [],
            prepTime: '25 min'
        },
        {
            id: 'v7-lunch-2',
            name: 'Taco Salad with Turkey',
            category: 'Non-Veg',
            mealType: 'lunch',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 480,
            macros: { protein: 40, carbs: 32, fats: 16 },
            healthTags: ['mexican-cuisine', 'high-protein', 'crispy'],
            ingredients: ['Ground turkey', 'Lettuce', 'Tomatoes', 'Beans', 'Corn', 'Tortilla chips'],
            recipe: ['Brown turkey with spices', 'Toss with vegetables', 'Add beans and corn', 'Top with chips'],
            excludeConditions: [],
            prepTime: '20 min'
        },
        {
            id: 'v7-snack-1',
            name: 'Guacamole with Tortilla Chips',
            category: 'Veg',
            mealType: 'snack',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 260,
            macros: { protein: 6, carbs: 28, fats: 14 },
            healthTags: ['mexican-inspired', 'healthy-fat', 'delicious'],
            ingredients: ['Avocados', 'Lime', 'Cilantro', 'Tortilla chips', 'Tomato'],
            recipe: ['Mash avocados', 'Add lime and cilantro', 'Mix with tomato', 'Serve with chips'],
            excludeConditions: [],
            prepTime: '8 min'
        },
        {
            id: 'v7-dinner-1',
            name: 'Chili Con Carne',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
            calories: 560,
            macros: { protein: 38, carbs: 52, fats: 16 },
            healthTags: ['mexican-cuisine', 'hearty', 'comfort-food'],
            ingredients: ['Lean beef', 'Beans', 'Tomatoes', 'Chili powder', 'Onion', 'Garlic'],
            recipe: ['Brown beef', 'Add vegetables', 'Add beans and tomatoes', 'Simmer 20 minutes', 'Serve hot'],
            excludeConditions: [],
            prepTime: '35 min'
        },
        {
            id: 'v7-dinner-2',
            name: 'Carne Asada Lettuce Wraps',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 420,
            macros: { protein: 42, carbs: 18, fats: 16 },
            healthTags: ['mexican-cuisine', 'low-carb', 'high-protein'],
            ingredients: ['Steak', 'Lime', 'Cilantro', 'Lettuce', 'Vegetables'],
            recipe: ['Marinate steak', 'Grill steak', 'Slice thinly', 'Wrap in lettuce', 'Serve with lime'],
            excludeConditions: [],
            prepTime: '28 min'
        }
    ];
}

// Variant 8 - Mediterranean Pescatarian
function getDietVariant8() {
    return [
        {
            id: 'v8-breakfast-1',
            name: 'Smoked Mackerel Breakfast',
            category: 'Non-Veg',
            mealType: 'breakfast',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 360,
            macros: { protein: 28, carbs: 24, fats: 14 },
            healthTags: ['omega-3', 'high-protein', 'mediterranean'],
            ingredients: ['Smoked mackerel', 'Whole grain bread', 'Tomato', 'Cucumber', 'Lemon'],
            recipe: ['Toast bread', 'Add mackerel', 'Top with vegetables', 'Squeeze lemon', 'Serve fresh'],
            excludeConditions: [],
            prepTime: '8 min'
        },
        {
            id: 'v8-breakfast-2',
            name: 'Shrimp and Egg Scramble',
            category: 'Non-Veg',
            mealType: 'breakfast',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 320,
            macros: { protein: 32, carbs: 16, fats: 12 },
            healthTags: ['high-protein', 'low-carb', 'seafood'],
            ingredients: ['Shrimp', 'Eggs', 'Garlic', 'Vegetables', 'Olive oil'],
            recipe: ['Sauté garlic', 'Add shrimp', 'Add scrambled eggs', 'Mix vegetables', 'Serve hot'],
            excludeConditions: [],
            prepTime: '12 min'
        },
        {
            id: 'v8-lunch-1',
            name: 'Mediterranean Seafood Pasta',
            category: 'Non-Veg',
            mealType: 'lunch',
            bmiRanges: ['NORMAL'],
            calories: 520,
            macros: { protein: 32, carbs: 64, fats: 10 },
            healthTags: ['seafood', 'mediterranean', 'omega-3'],
            ingredients: ['Seafood mix', 'Pasta', 'Tomatoes', 'Garlic', 'Olive oil', 'Parsley'],
            recipe: ['Cook pasta', 'Sauté garlic', 'Add seafood', 'Add tomatoes', 'Combine and serve'],
            excludeConditions: [],
            prepTime: '25 min'
        },
        {
            id: 'v8-lunch-2',
            name: 'Grilled Squid Salad',
            category: 'Non-Veg',
            mealType: 'lunch',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 420,
            macros: { protein: 36, carbs: 24, fats: 14 },
            healthTags: ['low-calorie', 'high-protein', 'mediterranean'],
            ingredients: ['Squid', 'Lettuce', 'Vegetables', 'Olive oil', 'Lemon'],
            recipe: ['Grill squid', 'Chop vegetables', 'Combine in bowl', 'Dress with olive oil and lemon'],
            excludeConditions: [],
            prepTime: '18 min'
        },
        {
            id: 'v8-snack-1',
            name: 'Seasoned Anchovies with Vegetables',
            category: 'Non-Veg',
            mealType: 'snack',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 180,
            macros: { protein: 20, carbs: 8, fats: 8 },
            healthTags: ['omega-3', 'high-protein', 'low-carb'],
            ingredients: ['Anchovies', 'Vegetables', 'Olive oil', 'Lemon'],
            recipe: ['Arrange anchovies', 'Add vegetables', 'Drizzle olive oil', 'Squeeze lemon'],
            excludeConditions: [],
            prepTime: '5 min'
        },
        {
            id: 'v8-dinner-1',
            name: 'Whole Baked Mediterranean Fish',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 480,
            macros: { protein: 42, carbs: 22, fats: 16 },
            healthTags: ['mediterranean', 'omega-3', 'high-protein'],
            ingredients: ['Whole fish', 'Herbs', 'Lemon', 'Olive oil', 'Vegetables'],
            recipe: ['Place fish on foil', 'Add herbs and lemon', 'Bake at 400F', 'Serve with roasted vegetables'],
            excludeConditions: [],
            prepTime: '30 min'
        },
        {
            id: 'v8-dinner-2',
            name: 'Mussel and Clam Stew',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['NORMAL'],
            calories: 480,
            macros: { protein: 38, carbs: 42, fats: 10 },
            healthTags: ['seafood', 'mediterranean', 'iron-rich'],
            ingredients: ['Mussels', 'Clams', 'Tomatoes', 'Wine', 'Garlic', 'Herbs'],
            recipe: ['Sauté garlic', 'Add wine', 'Add shellfish', 'Add tomatoes', 'Simmer until cooked'],
            excludeConditions: [],
            prepTime: '25 min'
        }
    ];
}

// Variant 9 - Organic and Whole Foods
function getDietVariant9() {
    return [
        {
            id: 'v9-breakfast-1',
            name: 'Organic Granola with Local Honey',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
            calories: 380,
            macros: { protein: 12, carbs: 54, fats: 12 },
            healthTags: ['organic', 'whole-foods', 'natural-source'],
            ingredients: ['Organic granola', 'Greek yogurt', 'Local honey', 'Berries'],
            recipe: ['Layer yogurt', 'Add granola', 'Add berries', 'Drizzle honey', 'Serve'],
            excludeConditions: [],
            prepTime: '5 min'
        },
        {
            id: 'v9-breakfast-2',
            name: 'Freshly Squeezed Juice Bowl',
            category: 'Veg',
            mealType: 'breakfast',
            bmiRanges: ['UNDERWEIGHT', 'NORMAL'],
            calories: 340,
            macros: { protein: 8, carbs: 68, fats: 4 },
            healthTags: ['organic', 'natural', 'vitamin-rich'],
            ingredients: ['Fresh fruits', 'Fresh vegetables', 'Greek yogurt', 'Seeds'],
            recipe: ['Make fresh juice', 'Pour into bowl', 'Top with yogurt', 'Add seeds and fruit'],
            excludeConditions: [],
            prepTime: '20 min'
        },
        {
            id: 'v9-lunch-1',
            name: 'Organic Vegetable Stir-Fry',
            category: 'Veg',
            mealType: 'lunch',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 480,
            macros: { protein: 16, carbs: 62, fats: 12 },
            healthTags: ['organic', 'whole-foods', 'vegetarian'],
            ingredients: ['Organic vegetables', 'Brown rice', 'Coconut oil', 'Herbs'],
            recipe: ['Cook brown rice', 'Stir-fry organic vegetables', 'Add herbs', 'Serve combined'],
            excludeConditions: [],
            prepTime: '25 min'
        },
        {
            id: 'v9-lunch-2',
            name: 'Farm Fresh Salad with Organic Dressing',
            category: 'Veg',
            mealType: 'lunch',
            bmiRanges: ['NORMAL', 'OVERWEIGHT', 'OBESE'],
            calories: 420,
            macros: { protein: 14, carbs: 48, fats: 16 },
            healthTags: ['organic', 'whole-foods', 'farm-fresh'],
            ingredients: ['Local vegetables', 'Organic greens', 'Organic olive oil', 'Vinegar'],
            recipe: ['Combine greens and vegetables', 'Make dressing', 'Toss together', 'Serve fresh'],
            excludeConditions: [],
            prepTime: '12 min'
        },
        {
            id: 'v9-snack-1',
            name: 'Organic Whole Grain Crackers',
            category: 'Veg',
            mealType: 'snack',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 200,
            macros: { protein: 7, carbs: 28, fats: 7 },
            healthTags: ['organic', 'whole-foods', 'minimalist'],
            ingredients: ['Organic whole grain crackers', 'Organic almond butter'],
            recipe: ['Serve crackers with almond butter', 'Enjoy slowly'],
            excludeConditions: [],
            prepTime: '3 min'
        },
        {
            id: 'v9-dinner-1',
            name: 'Grass-Fed Beef with Organic Vegetables',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 520,
            macros: { protein: 44, carbs: 32, fats: 16 },
            healthTags: ['organic', 'grass-fed', 'whole-foods'],
            ingredients: ['Grass-fed beef', 'Organic vegetables', 'Herbs', 'Olive oil'],
            recipe: ['Grill grass-fed beef', 'Roast organic vegetables', 'Season with herbs', 'Serve together'],
            excludeConditions: [],
            prepTime: '25 min'
        },
        {
            id: 'v9-dinner-2',
            name: 'Wild-Caught Fish with Organic Sides',
            category: 'Non-Veg',
            mealType: 'dinner',
            bmiRanges: ['NORMAL', 'OVERWEIGHT'],
            calories: 480,
            macros: { protein: 40, carbs: 38, fats: 14 },
            healthTags: ['organic', 'wild-caught', 'whole-foods'],
            ingredients: ['Wild-caught fish', 'Organic sweet potato', 'Organic vegetables', 'Fresh herbs'],
            recipe: ['Bake fish at 400F', 'Roast organic sweet potato', 'Steam organic vegetables', 'Serve together'],
            excludeConditions: [],
            prepTime: '30 min'
        }
    ];
}

// Global instance
const personalizedDietSystem = new PersonalizedDietSystem();

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PersonalizedDietSystem };
}
