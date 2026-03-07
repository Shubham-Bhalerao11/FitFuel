/**
 * FitFuel - Diet Plan Generator Module
 * Generates personalized diet plans with non-repetitive food selection
 * Uses LocalStorage to track used items and prevent repetition
 */

class DietPlanGenerator {
    constructor() {
        this.storageKey = 'fitfuel_diet_history';
        this.loadHistory();
    }

    /**
     * Load diet history from LocalStorage
     */
    loadHistory() {
        const stored = localStorage.getItem(this.storageKey);
        this.history = stored ? JSON.parse(stored) : {};
    }

    /**
     * Save diet history to LocalStorage
     */
    saveHistory() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.history));
    }

    /**
     * Get available foods for a specific meal type and category
     */
    getAvailableFoods(bmi, mealType, dietaryPreference, healthConditions, category) {
        let foods = filterFoodsByPreferences(bmi, dietaryPreference, healthConditions);
        foods = foods.filter(f => f.mealType === mealType && f.category === category);
        return foods;
    }

    /**
     * Select random food items avoiding repetition
     */
    selectFoodItem(availableFoods, mealType, dayIndex, userId = 'default') {
        if (availableFoods.length === 0) {
            return null;
        }

        // Initialize user history if not exists
        if (!this.history[userId]) {
            this.history[userId] = {};
        }
        if (!this.history[userId][mealType]) {
            this.history[userId][mealType] = [];
        }

        // Get used food IDs for this meal type
        const usedIds = this.history[userId][mealType];

        // Filter out used items
        let availableUnused = availableFoods.filter(f => !usedIds.includes(f.id));

        // If all items have been used, reset history
        if (availableUnused.length === 0) {
            this.history[userId][mealType] = [];
            availableUnused = availableFoods;
        }

        // Select random item from available unused foods
        const selected = availableUnused[Math.floor(Math.random() * availableUnused.length)];

        // Mark as used
        this.history[userId][mealType].push(selected.id);

        // Keep only the last 20 used items to prevent localStorage from growing too large
        if (this.history[userId][mealType].length > 20) {
            this.history[userId][mealType].shift();
        }

        this.saveHistory();
        return selected;
    }

    /**
     * Generate a 7-day diet plan
     */
    generateSevenDayPlan(bmi, weight, dietaryPreference = 'both', healthConditions = [], goal = 'maintain', userId = 'default') {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        const mealTypes = ['breakfast', 'lunch', 'snack', 'dinner'];
        const calorieTarget = getCalorieTarget(bmi, weight, goal);
        const plan = {};

        for (let dayIndex = 0; dayIndex < days.length; dayIndex++) {
            const day = days[dayIndex];
            plan[day] = {};
            let dayCalories = 0;

            for (let mealType of mealTypes) {
                // Alternate between Veg and Non-Veg for variety
                const vegPreference = dayIndex % 2 === 0 ? 'veg' : 'non-veg';
                let preference = dietaryPreference === 'both' ? vegPreference : dietaryPreference;

                // Get available foods
                let availableFoods = filterFoodsByPreferences(bmi, preference, healthConditions);
                availableFoods = availableFoods.filter(f => f.mealType === mealType);

                // If not enough foods found, try the other type
                if (availableFoods.length === 0) {
                    const otherPreference = vegPreference === 'veg' ? 'non-veg' : 'veg';
                    availableFoods = filterFoodsByPreferences(bmi, otherPreference, healthConditions);
                    availableFoods = availableFoods.filter(f => f.mealType === mealType);
                }

                // Select food item
                const food = this.selectFoodItem(availableFoods, mealType, dayIndex, userId);

                if (food) {
                    plan[day][mealType] = {
                        id: food.id,
                        meal: food.name,
                        calories: food.calories,
                        category: food.category,
                        macros: food.macros,
                        tags: food.healthTags
                    };
                    dayCalories += food.calories;
                } else {
                    plan[day][mealType] = {
                        id: null,
                        meal: 'No meal available',
                        calories: 0,
                        category: 'N/A',
                        macros: { protein: 0, carbs: 0, fats: 0 },
                        tags: []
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
            goal: goal,
            dietaryPreference: preference,
            healthConditions: healthConditions,
            generatedAt: new Date().toISOString()
        };
    }

    /**
     * Get meal details including recipe
     */
    getMealDetails(foodId) {
        return FOOD_DATABASE.find(f => f.id === foodId);
    }

    /**
     * Clear diet history
     */
    clearHistory(userId = 'default') {
        if (this.history[userId]) {
            delete this.history[userId];
            this.saveHistory();
        }
    }

    /**
     * Clear all history
     */
    clearAllHistory() {
        this.history = {};
        this.saveHistory();
    }

    /**
     * Get statistics about diet plan
     */
    getPlanStatistics(planData) {
        const stats = {
            totalCalories: 0,
            averageCalories: 0,
            totalProtein: 0,
            totalCarbs: 0,
            totalFats: 0,
            mealCount: 0,
            vegCount: 0,
            nonVegCount: 0,
            healthTags: {}
        };

        for (let day in planData.plan) {
            for (let mealType in planData.plan[day]) {
                if (mealType !== 'dailyCalories' && mealType !== 'calorieTarget' && mealType !== 'calorieVariance') {
                    const meal = planData.plan[day][mealType];
                    stats.totalCalories += meal.calories;
                    stats.totalProtein += meal.macros.protein;
                    stats.totalCarbs += meal.macros.carbs;
                    stats.totalFats += meal.macros.fats;
                    stats.mealCount += 1;

                    if (meal.category === 'Veg') stats.vegCount += 1;
                    if (meal.category === 'Non-Veg') stats.nonVegCount += 1;

                    // Count health tags
                    meal.tags.forEach(tag => {
                        stats.healthTags[tag] = (stats.healthTags[tag] || 0) + 1;
                    });
                }
            }
        }

        stats.averageCalories = Math.round(stats.totalCalories / 7); // Average per day
        stats.averageProtein = Math.round(stats.totalProtein / 7);
        stats.averageCarbs = Math.round(stats.totalCarbs / 7);
        stats.averageFats = Math.round(stats.totalFats / 7);

        return stats;
    }
}

// Global instance
const dietGenerator = new DietPlanGenerator();

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DietPlanGenerator };
}
