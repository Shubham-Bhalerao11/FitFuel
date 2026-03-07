# FitFuel Diet System Implementation

## Overview
This document describes the complete implementation of the FitFuel diet system using the provided 16-food dataset with BMI-based categorization and 10-variant user distribution.

## Implementation Details

### 1. **Diet Data Constants** (`static/js/diet-data-constants.js`)

#### Structure
- **DIET_DATA**: Master database containing all 16 foods with complete specifications
- **DIET_VARIANTS**: 10 unique variant combinations distributing foods differently

#### The 16 Foods

**UNDERWEIGHT – HIGH CALORIE (VEG)**
1. Peanut Butter Banana Smoothie (450 cal)
2. Paneer Paratha (400 cal)
3. Vegetable Khichdi with Ghee (350 cal)

**UNDERWEIGHT – HIGH CALORIE (NON-VEG)**
4. Chicken Egg Omelette (420 cal)
5. Chicken Rice Bowl (500 cal)

**NORMAL BMI – BALANCED (VEG)**
6. Vegetable Poha (280 cal)
7. Dal Tadka with Roti (320 cal)

**NORMAL BMI – BALANCED (NON-VEG)**
8. Grilled Chicken Salad (300 cal)
9. Fish Curry with Rice (350 cal)

**OVERWEIGHT – LOW CALORIE (VEG)**
10. Sprouts Salad (180 cal)
11. Vegetable Soup (150 cal)

**OVERWEIGHT – LOW CALORIE (NON-VEG)**
12. Boiled Egg Whites (120 cal)
13. Grilled Fish (220 cal)

**OBESE / HIGH RISK (VEG)**
14. Steamed Vegetables (130 cal)
15. Oats Porridge (170 cal)

**OBESE / HIGH RISK (NON-VEG)**
16. Clear Chicken Soup (160 cal)

### 2. **Food Properties**
Each food includes:
- **id**: Unique identifier
- **name**: Food name
- **category**: 'Veg' or 'Non-Veg'
- **calories**: Numeric calorie count
- **mealType**: breakfast, lunch, snack, or dinner
- **bmiCategory**: UNDERWEIGHT, NORMAL, OVERWEIGHT, or OBESE
- **calories**: Nutritional value
- **macros**: { protein, carbs, fats } in grams
- **healthTags**: Array of descriptive tags
- **recipe**: Array of step-by-step instructions
- **ingredients**: Array of required ingredients
- **prepTime**: Preparation time

### 3. **Variant Logic** (10 Unique Variants)

Each variant selects a different combination of the 16 foods:

- **Variant 0**: Mixed vegetables with high protein non-veg
- **Variant 1**: Vegetarian focus with lighter meals
- **Variant 2**: High protein emphasis
- **Variant 3**: Balanced mix with underweight focus
- **Variant 4**: Weight management focus
- **Variant 5**: Mixed categories evenly
- **Variant 6**: Protein-rich vegetarian
- **Variant 7**: Light meals emphasis
- **Variant 8**: All categories with variety
- **Variant 9**: Comprehensive with all food types

### 4. **User Variant Assignment**

```javascript
userIndex = hash(userId) % 10
```

- Different users are assigned different variants based on their email/ID
- Users maintain the same variant throughout their session
- After 10 users, variant assignments repeat (by design)

### 5. **BMI-Based Filtering**

**BMI Categories:**
- **Underweight**: BMI < 18.5 → High-calorie foods recommended
- **Normal**: BMI 18.5-24.9 → Balanced foods recommended
- **Overweight**: BMI 25-29.9 → Low-calorie foods recommended
- **Obese**: BMI ≥ 30 → Very low-calorie foods recommended

**Visual Styling:**
- Underweight: Red text (#ef4444)
- Normal: Green text (#22c55e)
- Overweight: Orange text (#f97316)
- Obese: Red text + ⚠️ warning icon

### 6. **Integration Files**

#### `static/js/diet-integration.js`
- Bridges DIET_DATA with diet plan generation
- Function: `generateDietPlanFromDietData(bmiValue, userId)`
- Generates 7-day personalized plans using the dataset

#### `templates/diet_plan.html`
- Updated to load all necessary scripts in correct order:
  1. diet-data-constants.js
  2. diet-integration.js
  3. Other supporting scripts
- Updated recipe modal to display full recipes
- Updated renderMealCard to use recipe modal instead of external links

### 7. **Recipe Display**

Complete recipes are shown in a modal including:
- ✓ Food name
- ✓ Veg/Non-Veg category
- ✓ Step-by-step instructions (text-based)
- ✓ Full ingredients list
- ✓ Macronutrient breakdown
- ✓ Calorie information
- ✓ Health tags

### 8. **Daily Plan Generation**

When a user logs in:
1. System calculates user variant: `userIndex = hash(userId) % 10`
2. System fetches user's BMI from profile
3. System selects variant-specific foods
4. System applies BMI category filtering
5. System generates 7-day meal plan with 4 meals per day
6. System displays immediately (no blank UI)

### 9. **Food Distribution Across Days**

- Each day shows 4 meals (breakfast, lunch, snack, dinner)
- Foods are rotated based on variant and day
- Same food is avoided on consecutive days
- Veg and Non-Veg meals are displayed in separate tabs

### 10. **Calorie Targets**

Based on BMI category:
- **Underweight**: 2400 cal/day
- **Normal**: 2000 cal/day
- **Overweight**: 1800 cal/day
- **Obese**: 1600 cal/day

## Flow Diagram

```
User Login
    ↓
Load Profile (BMI, Weight)
    ↓
Calculate User Variant (userId % 10)
    ↓
Determine BMI Category
    ↓
Load DIET_DATA variant foods
    ↓
Filter by BMI category
    ↓
Generate 7-day meal plan
    ↓
Display in UI with recipe modals
    ↓
User clicks "View Recipe" → Recipe modal opens
    ↓
Full recipe with steps displayed
```

## Key Features

✓ **No External APIs**: Uses only provided dataset
✓ **No Placeholder Text**: Real recipes from provided data
✓ **Complete Recipes**: Full step-by-step instructions for all 16 foods
✓ **Different Combinations**: Each of 10 users sees different foods
✓ **BMI-Based Filtering**: Foods match user's health category
✓ **Immediate Visibility**: Diet always visible on login (no blank UI)
✓ **Universal Display**: Works for all BMI categories
✓ **Recipe Details**: Full ingredients, instructions, nutrition info

## File Locations

- **Data**: `static/js/diet-data-constants.js`
- **Integration**: `static/js/diet-integration.js`
- **Display**: `templates/diet_plan.html`
- **Styling**: `static/css/style.css` (existing styles used)

## Testing Checklist

- [ ] All 16 foods display correctly
- [ ] Different users see different combinations
- [ ] Recipe modal shows full instructions
- [ ] BMI colors display correctly
- [ ] Food categories (Veg/Non-Veg) filter properly
- [ ] No console errors
- [ ] Responsive on mobile devices
- [ ] Recipes are readable and complete

## Notes

- Recipes are embedded directly in JavaScript as arrays
- No database queries required
- Frontend-only implementation
- Uses localStorage for user persistence
- All recipes include specific measurements and instructions
- Variant system ensures variety across different users
