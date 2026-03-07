/**
 * ======================================================
 * FITFUEL HEALTH CONDITIONS SYSTEM
 * Filter foods and meals based on health conditions
 * Store condition preferences in localStorage
 * ======================================================
 */

class HealthConditionsManager {
    constructor() {
        this.selectedConditions = this.loadConditions();
    }

    /**
     * Load selected conditions from localStorage
     */
    loadConditions() {
        try {
            const data = localStorage.getItem('fitfuel_health_conditions');
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.warn('Failed to load health conditions:', e);
            return [];
        }
    }

    /**
     * Save conditions to localStorage
     */
    saveConditions() {
        try {
            localStorage.setItem('fitfuel_health_conditions', JSON.stringify(this.selectedConditions));
        } catch (e) {
            console.warn('Failed to save health conditions:', e);
        }
    }

    /**
     * Add condition
     */
    addCondition(conditionId) {
        if (!this.selectedConditions.includes(conditionId)) {
            this.selectedConditions.push(conditionId);
            this.saveConditions();
        }
    }

    /**
     * Remove condition
     */
    removeCondition(conditionId) {
        this.selectedConditions = this.selectedConditions.filter(id => id !== conditionId);
        this.saveConditions();
    }

    /**
     * Toggle condition
     */
    toggleCondition(conditionId) {
        if (this.selectedConditions.includes(conditionId)) {
            this.removeCondition(conditionId);
        } else {
            this.addCondition(conditionId);
        }
    }

    /**
     * Check if food is safe for selected conditions
     */
    isFoodSafe(food) {
        // If no conditions selected, all foods are safe
        if (this.selectedConditions.length === 0) return true;

        // Check against each selected condition's restrictions
        for (let conditionId of this.selectedConditions) {
            const condition = Object.values(HEALTH_CONDITIONS).find(c => c.id === conditionId);
            if (!condition) continue;

            // Check if food has any restricted tags
            const hasRestrictedTag = food.healthTags && food.healthTags.some(tag => 
                condition.restrictedFoods.includes(tag)
            );

            if (hasRestrictedTag) {
                return false;
            }
        }

        return true;
    }

    /**
     * Filter foods based on health conditions
     */
    filterFoods(foods) {
        if (this.selectedConditions.length === 0) return foods;
        return foods.filter(food => this.isFoodSafe(food));
    }

    /**
     * Get recommended foods for current conditions
     */
    getRecommendedFoods(foods) {
        const safe = this.filterFoods(foods);
        
        if (this.selectedConditions.length === 0) return safe;

        // Sort by how many recommended tags match
        return safe.sort((a, b) => {
            let aScore = 0;
            let bScore = 0;

            for (let conditionId of this.selectedConditions) {
                const condition = Object.values(HEALTH_CONDITIONS).find(c => c.id === conditionId);
                if (!condition) continue;

                aScore += a.healthTags.filter(tag => condition.recommendedTags.includes(tag)).length;
                bScore += b.healthTags.filter(tag => condition.recommendedTags.includes(tag)).length;
            }

            return bScore - aScore;
        });
    }

    /**
     * Get warnings for specific food
     */
    getFoodWarnings(food) {
        const warnings = [];

        for (let conditionId of this.selectedConditions) {
            const condition = Object.values(HEALTH_CONDITIONS).find(c => c.id === conditionId);
            if (!condition) continue;

            const hasRestrictedTag = food.healthTags && food.healthTags.some(tag => 
                condition.restrictedFoods.includes(tag)
            );

            if (hasRestrictedTag) {
                warnings.push({
                    condition: condition.name,
                    message: `⚠️ This ${food.category} may not be ideal for ${condition.name.toLowerCase()}`
                });
            }
        }

        return warnings;
    }

    /**
     * Create HTML for condition selector
     */
    createConditionSelector() {
        const container = document.createElement('div');
        container.className = 'health-conditions-selector';
        container.innerHTML = `
            <div class="conditions-header">
                <h3>🏥 Health Conditions</h3>
                <p>Select any conditions to customize your meal recommendations</p>
            </div>
            <div class="conditions-grid">
                ${Object.entries(HEALTH_CONDITIONS).map(([key, condition]) => `
                    <label class="condition-checkbox">
                        <input 
                            type="checkbox" 
                            value="${condition.id}"
                            ${this.selectedConditions.includes(condition.id) ? 'checked' : ''}
                            onchange="window.healthConditionsManager.toggleCondition('${condition.id}')"
                        />
                        <div class="condition-label">
                            <span class="condition-emoji">${condition.emoji}</span>
                            <span class="condition-name">${condition.name}</span>
                        </div>
                        <span class="condition-desc">${condition.description}</span>
                    </label>
                `).join('')}
            </div>
        `;
        return container;
    }

    /**
     * Display warnings for a food
     */
    displayFoodWarnings(food, targetElement) {
        const warnings = this.getFoodWarnings(food);
        
        if (warnings.length === 0) {
            const safeDiv = document.createElement('div');
            safeDiv.className = 'food-safe-badge';
            safeDiv.innerHTML = '✅ Safe for your health conditions';
            targetElement.appendChild(safeDiv);
            return;
        }

        warnings.forEach(warning => {
            const warningDiv = document.createElement('div');
            warningDiv.className = 'food-warning-badge';
            warningDiv.innerHTML = `
                <strong>${warning.condition}:</strong> ${warning.message}
            `;
            targetElement.appendChild(warningDiv);
        });
    }

    /**
     * Get condition modifications for meal planning
     */
    getMealModifications() {
        const modifications = {
            increase: new Set(),
            decrease: new Set()
        };

        for (let conditionId of this.selectedConditions) {
            const condition = Object.values(HEALTH_CONDITIONS).find(c => c.id === conditionId);
            if (!condition) continue;

            condition.mealModifications.increase.forEach(item => modifications.increase.add(item));
            condition.mealModifications.decrease.forEach(item => modifications.decrease.add(item));
        }

        return {
            increase: Array.from(modifications.increase),
            decrease: Array.from(modifications.decrease)
        };
    }
}

// Initialize globally when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.healthConditionsManager = new HealthConditionsManager();
    });
} else {
    window.healthConditionsManager = new HealthConditionsManager();
}
