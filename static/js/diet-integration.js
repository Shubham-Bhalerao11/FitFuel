/**
 * FitFuel Diet System Integration
 * Bridges DIET_DATA constant with personalized diet generation
 * Generates 7-day plans using the provided dataset
 */

// Generate deterministic 7-day plan using DIET_DATA
function generateDietPlanFromDietData(bmiValue, userId = 'default') {
    if (!DIET_DATA || !DIET_VARIANTS) {
        console.warn('[generateDietPlanFromDietData] DIET_DATA not loaded');
        return null;
    }

    // Determine user variant index (0-9)
    const userIndex = simpleHashToIndex(userId, 10);
    
    // Get BMI category
    const bmiStyle = getBMIStyle(bmiValue);
    const bmiCategory = bmiStyle.category;
    
    // Get foods for this variant and BMI category
    const variant = DIET_VARIANTS[userIndex % 10];
    const variantFoods = variant.foods
        .map(foodId => DIET_DATA[foodId])
        .filter(food => food !== undefined);

    // Get foods suitable for this BMI category
    const categoryFoods = variantFoods.filter(food => food.bmiCategory === bmiCategory);
    
    // If no foods for exact category, get next best option
    let foods = categoryFoods.length > 0 ? categoryFoods : variantFoods;
    
    if (foods.length === 0) {
        console.warn('[generateDietPlanFromDietData] No foods available for variant/category');
        return null;
    }

    // Generate 7-day plan
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const plan = {};
    let totalDailyCalories = 0;

    for (let dayIndex = 0; dayIndex < days.length; dayIndex++) {
        const day = days[dayIndex];
        const dayFoods = [];
        
        // Select different foods for each day
        for (let i = 0; i < Math.min(4, foods.length); i++) {
            const foodIndex = (dayIndex * (i + 1) + userIndex) % foods.length;
            dayFoods.push(foods[foodIndex]);
        }

        // Distribute foods across meals (breakfast, lunch, snack, dinner)
        const mealTypes = ['breakfast', 'lunch', 'snack', 'dinner'];
        const dayPlan = {};
        let dayCalories = 0;

        dayFoods.forEach((food, mealIndex) => {
            const mealType = mealTypes[mealIndex % mealTypes.length];
            dayPlan[mealType] = {
                id: food.id,
                name: food.name,
                meal: food.name,
                category: food.category,
                calories: food.calories,
                macros: food.macros || { protein: 0, carbs: 0, fats: 0 },
                mealType: mealType,
                tags: food.healthTags || [],
                healthTags: food.healthTags || [],
                recipe: food.recipe || [],
                ingredients: food.ingredients || [],
                prepTime: food.prepTime || '15 min'
            };
            dayCalories += food.calories;
        });

        plan[day] = {
            ...dayPlan,
            bmiCategory: bmiCategory,
            dailyCalories: dayCalories,
            calorieTarget: getCalorieTargetByCategory(bmiCategory),
            calorieVariance: dayCalories - getCalorieTargetByCategory(bmiCategory)
        };
        
        totalDailyCalories += dayCalories;
    }

    return {
        plan: plan,
        bmiCategory: bmiCategory,
        bmiValue: bmiValue,
        userVariant: userIndex,
        userId: userId,
        generatedAt: new Date().toISOString()
    };
}

// Helper function for consistent hashing (already defined in diet_plan.html)
function simpleHashToIndex(s, mod) {
    let hash = 0;
    if (!s) s = 'default';
    for (let i = 0; i < s.length; i++) hash = (hash + s.charCodeAt(i)) % 100000;
    return hash % mod;
}

// Export for use in diet_plan.html
if (typeof window !== 'undefined') {
    window.generateDietPlanFromDietData = generateDietPlanFromDietData;
}
