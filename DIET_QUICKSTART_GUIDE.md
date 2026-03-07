# FitFuel Enhanced Diet Module - Quick Start Guide

## 🎯 How to Use the New Diet Plan System

### Step 1: Generate Your First Diet Plan

1. Navigate to the Diet Plan page
2. Click the **"Generate New Plan"** button
3. Fill in the form:
   - **Your BMI**: Calculate using `Weight(kg) / Height(m)²`
   - **Your Weight**: Enter in kilograms
   - **Dietary Preference**: Choose:
     - Both Veg & Non-Veg (mixed meals for variety)
     - Vegetarian Only (no meat/poultry/fish)
     - Non-Vegetarian (includes all options)
   - **Health Conditions** (optional): Select any applicable:
     - Diabetes
     - Heart Disease
     - Lactose Intolerance
     - (More available in the advanced filters)

4. Click **"Generate 7-Day Plan"**
5. Your personalized plan will be created and saved automatically!

---

### Step 2: View Your Daily Meals

**Day Navigation**:
- Click on any day tab (Monday, Tuesday, etc.) at the top
- The plan automatically shows meals for that day
- Each day displays:
  - Daily calorie total
  - Target calorie goal
  - Calorie variance (how close to target)

**Meal Cards Display**:
- **Meal Type**: Breakfast, Lunch, Snack, Dinner
- **Food Name**: Complete meal description
- **Macronutrients**: 
  - Protein (g) - for muscle building
  - Carbs (g) - for energy
  - Fats (g) - for hormone production
- **Health Tags**: Quick indicators (e.g., "High-Protein", "Diabetic-Friendly")
- **Calories**: Total caloric content

---

### Step 3: View Detailed Recipes

**How to Access Recipes**:
1. Click **"View Recipe & Details"** on any meal card
2. A beautiful modal window opens with:

**Ingredients Section**:
- Complete list of all ingredients with quantities
- Checkmarks for easy reference

**Cooking Instructions**:
- Step-by-step numbered instructions
- Clear, easy-to-follow directions
- Preparation tips included

**Nutritional Information**:
- Complete macro breakdown
- Calorie information
- Vitamin/mineral highlights

**Health Tags**:
- Quick dietary attribute references
- Helps you understand the meal's benefits

**Close Recipe**:
- Click the X button
- Press Escape key
- Click outside the modal

---

### Step 4: Customize with Filters

**Real-Time Filtering**:
1. Adjust the filter panel at the top
2. Change BMI or Weight
3. Select/deselect dietary preferences
4. Toggle health conditions

**What Happens**:
- Plan instantly regenerates with your new criteria
- Smart algorithm prevents repetition even after filtering
- New meal combinations appear automatically
- Your previous plan is saved in LocalStorage

**Pro Tip**: Use filters to regenerate the plan if you don't like a meal!

---

### Step 5: Your Plan is Automatically Saved

**Data Persistence**:
- Plan saved automatically to your browser's LocalStorage
- When you refresh the page, your plan reappears
- Generate new plans whenever you want
- No server needed - everything works offline!

---

## 📊 Understanding Your Personalized Plan

### How Meals Are Chosen

1. **BMI-Based Selection**:
   - Meals are filtered by your BMI category
   - Overweight users get calorie-controlled options
   - Underweight users get calorie-dense meals
   - Normal weight users get balanced options

2. **Dietary Preference**:
   - System smartly alternates between vegetarian and non-vegetarian meals
   - Mixed plans prevent monotony
   - Pure veg/non-veg options available if preferred

3. **Health Conditions**:
   - Foods excluded if unsuitable for your conditions
   - Example: No dairy products if lactose intolerant
   - Automatic filtering saves time searching

4. **Non-Repetitive Algorithm**:
   - Each meal generated is tracked
   - Same food won't appear multiple times
   - Ensures variety across your week
   - History resets after sufficient cycles

---

## 🎨 Interface Guide

### Color Meanings

- **Green**: Primary brand color - represents health
- **Blue**: Information sections - calorie targets
- **Amber/Orange**: Calorie information - quick attention
- **Light Green Tags**: Health attributes - benefits

### Interactive Elements

**Buttons**:
- **Primary (Green)**: Action buttons - click to generate/view
- **Secondary**: Less important actions
- Hover effects show interactivity

**Cards**:
- Hover to see subtle lift effect
- Click "View Recipe" button to expand
- Smooth animations throughout

---

## 💡 Tips & Tricks

### Generating Variety
1. Keep regenerating the plan multiple times
2. Mix dietary preferences to get different meals
3. Change your BMI/weight slightly to see variations
4. The algorithm prevents repetition automatically

### Using Filters Effectively
1. Use health conditions to exclude problematic foods
2. Experiment with dietary preferences
3. Generate multiple plans and pick the best
4. Filters don't require regeneration - instant updates

### Mobile Usage
1. Swipe left/right on day tabs for easier navigation
2. Tap meal cards to see full content
3. Recipes display optimally on phones
4. All features work offline

---

## 📱 Responsive Design

### Desktop (1024px+)
- Full 4-column meal grid
- Side-by-side comparisons
- All animations visible

### Tablet (768px - 1023px)
- 2-3 column meal grid
- Larger touch targets
- Optimized spacing

### Mobile (< 768px)
- Single column layout
- Stacked meal cards
- Mobile-optimized modals
- Easy scrolling navigation

---

## 🔧 Troubleshooting

### Plan Not Showing
- **Solution**: Click "Generate New Plan" to create one
- Check if BMI and weight are filled in
- Ensure you have JavaScript enabled

### Recipes Not Opening
- **Solution**: Check browser console for errors
- Try refreshing the page
- Clear browser cache if issues persist

### Plan Not Saving
- **Solution**: Ensure LocalStorage is enabled
- Check browser settings aren't blocking storage
- Try generating plan again

### Wrong Meals for My Condition
- **Solution**: Check health conditions filter
- Ensure all applicable conditions are selected
- Regenerate plan after adjusting filters

---

## 🌟 Feature Highlights

### What Makes This Diet System Special

✅ **Personalized**: Uses YOUR BMI, weight, and preferences
✅ **Diverse**: 40+ foods with full recipes
✅ **Smart**: Prevents meal repetition automatically
✅ **Professional**: Beautiful UI with smooth animations
✅ **Private**: Everything stored locally, no server needed
✅ **Accessible**: Works on all devices, responsive design
✅ **Complete**: Full recipes, nutrition info, health tags

---

## 📈 Nutritional Information

### Understanding Macronutrients

**Protein** (g):
- Builds and repairs muscles
- Recommended: 1.6-2.2g per kg of body weight (if exercising)
- Found in: Meat, fish, eggs, legumes, dairy

**Carbohydrates** (g):
- Primary energy source
- Recommended: 45-65% of daily calories
- Found in: Grains, fruits, vegetables, legumes

**Fats** (g):
- Essential for hormones and nutrient absorption
- Recommended: 20-35% of daily calories
- Found in: Oils, nuts, avocados, fatty fish

### Calorie Information

- Based on your BMI and fitness goal
- Daily target shown in info bar
- Variance shows how close to target
- Adjust portions to meet exact needs

---

## 🚀 Next Steps

1. **Try generating a plan** with your actual BMI
2. **Explore different dietary preferences** to see variety
3. **View a few recipes** to see the detailed instructions
4. **Adjust filters** and regenerate for more options
5. **Check back regularly** for daily meal inspiration

---

## 📞 Need Help?

The enhanced diet module is designed to be intuitive, but here are resources:

- Check DIET_ENHANCEMENT_SUMMARY.md for technical details
- All food data is categorized and well-organized
- Recipes include prep times and difficulty levels
- Health tags help identify meal benefits

---

## 🎉 Enjoy Your Personalized Nutrition Plan!

The FitFuel diet module is ready to help you achieve your fitness goals with professional-grade meal planning, complete recipes, and personalized recommendations.

**Happy eating! 🥗🍽️💪**
