def generate_diet_plan(user, dietary_preference='balanced'):
    """Generate a 7-day diet plan based on user data"""
    
    # Calculate daily calories based on fitness level and weight
    if user.weight:
        base_calories = user.weight * 25  # Basic calorie calculation
        if user.fitness_level == 'beginner':
            daily_calories = int(base_calories * 1.2)
        elif user.fitness_level == 'intermediate':
            daily_calories = int(base_calories * 1.5)
        else:
            daily_calories = int(base_calories * 1.8)
    else:
        daily_calories = 2000
    
    # Adjust for dietary preference
    if dietary_preference == 'keto':
        daily_calories = int(daily_calories * 0.95)
    elif dietary_preference == 'vegan':
        daily_calories = int(daily_calories * 1.05)
    
    days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    
    diet_plans = {
        'balanced': {
            'Monday': {
                'breakfast': {'meal': 'Oatmeal with berries and almonds', 'calories': 350},
                'lunch': {'meal': 'Grilled chicken breast with brown rice and steamed broccoli', 'calories': 600},
                'snacks': {'meal': 'Greek yogurt with honey and granola', 'calories': 200},
                'dinner': {'meal': 'Salmon with sweet potato and asparagus', 'calories': 550}
            },
            'Tuesday': {
                'breakfast': {'meal': 'Scrambled eggs with whole wheat toast and avocado', 'calories': 380},
                'lunch': {'meal': 'Turkey sandwich with vegetables and hummus', 'calories': 520},
                'snacks': {'meal': 'Apple with peanut butter', 'calories': 200},
                'dinner': {'meal': 'Lean beef with quinoa and mixed vegetables', 'calories': 620}
            },
            'Wednesday': {
                'breakfast': {'meal': 'Smoothie bowl with granola and coconut', 'calories': 400},
                'lunch': {'meal': 'Tuna salad with olive oil dressing', 'calories': 480},
                'snacks': {'meal': 'Mixed nuts and dried fruit', 'calories': 220},
                'dinner': {'meal': 'Baked cod with roasted vegetables and wild rice', 'calories': 580}
            },
            'Thursday': {
                'breakfast': {'meal': 'Pancakes with blueberries and Greek yogurt', 'calories': 420},
                'lunch': {'meal': 'Chicken stir-fry with brown rice and vegetables', 'calories': 610},
                'snacks': {'meal': 'Banana with almond butter', 'calories': 210},
                'dinner': {'meal': 'Turkey meatballs with whole wheat pasta', 'calories': 540}
            },
            'Friday': {
                'breakfast': {'meal': 'Chia seed pudding with fruit', 'calories': 380},
                'lunch': {'meal': 'Grilled chicken with falafel and tahini sauce', 'calories': 590},
                'snacks': {'meal': 'Cottage cheese with pineapple', 'calories': 180},
                'dinner': {'meal': 'Shrimp tacos with sweet potato', 'calories': 520}
            },
            'Saturday': {
                'breakfast': {'meal': 'French toast with berries and honey', 'calories': 440},
                'lunch': {'meal': 'BBQ chicken with corn and green beans', 'calories': 620},
                'snacks': {'meal': 'Protein bar and orange', 'calories': 250},
                'dinner': {'meal': 'Beef steak with baked potato and salad', 'calories': 650}
            },
            'Sunday': {
                'breakfast': {'meal': 'Veggie omelet with toast and tomato', 'calories': 360},
                'lunch': {'meal': 'Roasted vegetable and hummus wrap', 'calories': 480},
                'snacks': {'meal': 'Berries and almonds', 'calories': 200},
                'dinner': {'meal': 'Herb-roasted chicken with rice pilaf', 'calories': 580}
            }
        },
        'vegetarian': {
            'Monday': {
                'breakfast': {'meal': 'Veggie scrambled eggs with toast', 'calories': 340},
                'lunch': {'meal': 'Chickpea salad with feta cheese', 'calories': 520},
                'snacks': {'meal': 'Greek yogurt with granola', 'calories': 200},
                'dinner': {'meal': 'Vegetable curry with brown rice', 'calories': 580}
            },
            'Tuesday': {
                'breakfast': {'meal': 'Smoothie bowl with granola', 'calories': 380},
                'lunch': {'meal': 'Quinoa bowl with roasted vegetables', 'calories': 550},
                'snacks': {'meal': 'Hummus and veggies', 'calories': 180},
                'dinner': {'meal': 'Lentil pasta with tomato sauce', 'calories': 520}
            },
            'Wednesday': {
                'breakfast': {'meal': 'Oatmeal with berries', 'calories': 320},
                'lunch': {'meal': 'Caprese sandwich with avocado', 'calories': 480},
                'snacks': {'meal': 'Nuts and dried fruit', 'calories': 220},
                'dinner': {'meal': 'Bean and vegetable stew', 'calories': 540}
            },
            'Thursday': {
                'breakfast': {'meal': 'Chia seed pudding', 'calories': 360},
                'lunch': {'meal': 'Buddha bowl with tahini dressing', 'calories': 590},
                'snacks': {'meal': 'Apple and cheese', 'calories': 200},
                'dinner': {'meal': 'Stuffed bell peppers with rice', 'calories': 500}
            },
            'Friday': {
                'breakfast': {'meal': 'Veggie pancakes with berries', 'calories': 400},
                'lunch': {'meal': 'Falafel wrap with vegetables', 'calories': 560},
                'snacks': {'meal': 'Cottage cheese with fruit', 'calories': 190},
                'dinner': {'meal': 'Eggplant parmesan with salad', 'calories': 580}
            },
            'Saturday': {
                'breakfast': {'meal': 'French toast with maple syrup', 'calories': 420},
                'lunch': {'meal': 'Grilled veggie skewers with tzatziki', 'calories': 500},
                'snacks': {'meal': 'Protein bar', 'calories': 220},
                'dinner': {'meal': 'Vegetable stir-fry with tofu', 'calories': 560}
            },
            'Sunday': {
                'breakfast': {'meal': 'Veggie omelet with potatoes', 'calories': 380},
                'lunch': {'meal': 'Roasted vegetable salad', 'calories': 450},
                'snacks': {'meal': 'Berries and nuts', 'calories': 210},
                'dinner': {'meal': 'Mushroom risotto', 'calories': 550}
            }
        },
        'vegan': {
            'Monday': {
                'breakfast': {'meal': 'Tofu scramble with toast', 'calories': 360},
                'lunch': {'meal': 'Chickpea salad bowl', 'calories': 530},
                'snacks': {'meal': 'Fruit and nuts', 'calories': 210},
                'dinner': {'meal': 'Vegetable curry with rice', 'calories': 600}
            },
            'Tuesday': {
                'breakfast': {'meal': 'Oat smoothie bowl', 'calories': 400},
                'lunch': {'meal': 'Buddha bowl with tahini', 'calories': 560},
                'snacks': {'meal': 'Hummus and vegetables', 'calories': 190},
                'dinner': {'meal': 'Lentil soup with salad', 'calories': 520}
            },
            'Wednesday': {
                'breakfast': {'meal': 'Chia pudding with coconut', 'calories': 380},
                'lunch': {'meal': 'Falafel wrap with tahini sauce', 'calories': 580},
                'snacks': {'meal': 'Apple and almond butter', 'calories': 220},
                'dinner': {'meal': 'Bean and vegetable stir-fry', 'calories': 540}
            },
            'Thursday': {
                'breakfast': {'meal': 'Avocado toast with tomato', 'calories': 420},
                'lunch': {'meal': 'Quinoa salad with vegetables', 'calories': 550},
                'snacks': {'meal': 'Trail mix', 'calories': 230},
                'dinner': {'meal': 'Chickpea pasta with marinara', 'calories': 560}
            },
            'Friday': {
                'breakfast': {'meal': 'Pumpkin pancakes', 'calories': 400},
                'lunch': {'meal': 'Buddha bowl with peanut sauce', 'calories': 590},
                'snacks': {'meal': 'Banana and coconut', 'calories': 200},
                'dinner': {'meal': 'Tofu stir-fry with rice', 'calories': 580}
            },
            'Saturday': {
                'breakfast': {'meal': 'Smoothie bowl with granola', 'calories': 430},
                'lunch': {'meal': 'BBQ jackfruit sandwich', 'calories': 520},
                'snacks': {'meal': 'Dates and nuts', 'calories': 240},
                'dinner': {'meal': 'Vegetable and bean tacos', 'calories': 600}
            },
            'Sunday': {
                'breakfast': {'meal': 'French toast with fruit', 'calories': 400},
                'lunch': {'meal': 'Roasted vegetable bowl', 'calories': 480},
                'snacks': {'meal': 'Berries and nuts', 'calories': 220},
                'dinner': {'meal': 'Mushroom risotto (vegan)', 'calories': 570}
            }
        },
        'keto': {
            'Monday': {
                'breakfast': {'meal': 'Eggs, bacon, and spinach', 'calories': 380},
                'lunch': {'meal': 'Steak with garlic butter and cauliflower', 'calories': 620},
                'snacks': {'meal': 'Cheese and macadamia nuts', 'calories': 240},
                'dinner': {'meal': 'Salmon with avocado and lemon', 'calories': 650}
            },
            'Tuesday': {
                'breakfast': {'meal': 'Keto scramble with cheese', 'calories': 400},
                'lunch': {'meal': 'Pork chops with creamed spinach', 'calories': 600},
                'snacks': {'meal': 'Almonds and dark chocolate', 'calories': 220},
                'dinner': {'meal': 'Beef burger with cheese and bacon', 'calories': 640}
            },
            'Wednesday': {
                'breakfast': {'meal': 'Bacon and egg muffins', 'calories': 360},
                'lunch': {'meal': 'Tuna salad with mayo and olives', 'calories': 550},
                'snacks': {'meal': 'Avocado and walnuts', 'calories': 250},
                'dinner': {'meal': 'Grilled fish with butter sauce', 'calories': 600}
            },
            'Thursday': {
                'breakfast': {'meal': 'Eggs with sausage and cheese', 'calories': 420},
                'lunch': {'meal': 'Chicken with cream and mushrooms', 'calories': 610},
                'snacks': {'meal': 'Cheese crisps', 'calories': 200},
                'dinner': {'meal': 'Lamb chops with cauliflower mash', 'calories': 630}
            },
            'Friday': {
                'breakfast': {'meal': 'Omelet with bacon and avocado', 'calories': 440},
                'lunch': {'meal': 'Steak salad with ranch dressing', 'calories': 580},
                'snacks': {'meal': 'Pecans and cheese', 'calories': 260},
                'dinner': {'meal': 'Pork belly with Brussels sprouts', 'calories': 660}
            },
            'Saturday': {
                'breakfast': {'meal': 'Keto smoothie with MCT oil', 'calories': 380},
                'lunch': {'meal': 'Beef and broccoli with butter', 'calories': 620},
                'snacks': {'meal': 'Pork rinds with guacamole', 'calories': 240},
                'dinner': {'meal': 'Salmon with hollandaise sauce', 'calories': 680}
            },
            'Sunday': {
                'breakfast': {'meal': 'Cheesy eggs with ham', 'calories': 400},
                'lunch': {'meal': 'Chicken thighs with cream sauce', 'calories': 600},
                'snacks': {'meal': 'Mixed nuts', 'calories': 280},
                'dinner': {'meal': 'Steak with garlic butter', 'calories': 650}
            }
        }
    }
    
    selected_plan = diet_plans.get(dietary_preference, diet_plans['balanced'])
    
    plan_days = {}
    for day in days:
        plan_days[day] = selected_plan[day]
    
    return {
        'daily_calories': daily_calories,
        'days': plan_days
    }


def generate_workout_plan(user, location='home'):
    """Generate a 7-day workout plan based on user data and location"""
    
    days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    
    home_workouts = {
        'beginner': {
            'Monday': {
                'name': 'Cardio & Core',
                'exercises': [
                    {'name': 'Jumping Jacks', 'sets': 3, 'reps': '20', 'difficulty': 'Easy', 'youtube': 'i_UtFfB4ksE'},
                    {'name': 'Plank Hold', 'sets': 3, 'reps': '20s', 'difficulty': 'Easy', 'youtube': 'pSHjTRCQxIw'},
                    {'name': 'Bodyweight Squats', 'sets': 3, 'reps': '15', 'difficulty': 'Easy', 'youtube': 'xqvCmoLULNY'}
                ]
            },
            'Tuesday': {
                'name': 'Upper Body',
                'exercises': [
                    {'name': 'Push-ups', 'sets': 3, 'reps': '8-10', 'difficulty': 'Medium', 'youtube': 'IODxDxX7oi4'},
                    {'name': 'Tricep Dips', 'sets': 3, 'reps': '10', 'difficulty': 'Medium', 'youtube': 'O0sFlE0ztbY'},
                    {'name': 'Arm Circles', 'sets': 2, 'reps': '15 each direction', 'difficulty': 'Easy', 'youtube': 'mUjmVHAd7tU'}
                ]
            },
            'Wednesday': {
                'name': 'Rest & Stretch',
                'exercises': [
                    {'name': 'Yoga Flow', 'sets': 1, 'reps': '20min', 'difficulty': 'Easy', 'youtube': 'OMylT0R0ypE'},
                    {'name': 'Full Body Stretching', 'sets': 1, 'reps': '15min', 'difficulty': 'Easy', 'youtube': 'Xo2HULkkRZE'}
                ]
            },
            'Thursday': {
                'name': 'Lower Body',
                'exercises': [
                    {'name': 'Lunges', 'sets': 3, 'reps': '10 each leg', 'difficulty': 'Medium', 'youtube': 'Z2zUA3OQdKE'},
                    {'name': 'Calf Raises', 'sets': 3, 'reps': '15', 'difficulty': 'Easy', 'youtube': 'JCXUJErvJ9w'},
                    {'name': 'Wall Sits', 'sets': 3, 'reps': '20s', 'difficulty': 'Medium', 'youtube': 'Y-fvtnqtoIc'}
                ]
            },
            'Friday': {
                'name': 'Full Body',
                'exercises': [
                    {'name': 'Burpees', 'sets': 3, 'reps': '8', 'difficulty': 'Hard', 'youtube': '9LVYkh6ZyPA'},
                    {'name': 'Mountain Climbers', 'sets': 3, 'reps': '20', 'difficulty': 'Medium', 'youtube': 'nmwgiRHQgqg'},
                    {'name': 'High Knees', 'sets': 3, 'reps': '20', 'difficulty': 'Medium', 'youtube': 'otNW-d0KZSE'}
                ]
            },
            'Saturday': {
                'name': 'Light Cardio',
                'exercises': [
                    {'name': 'Jogging in Place', 'sets': 1, 'reps': '15min', 'difficulty': 'Easy', 'youtube': 'nQx-r0TpKy0'},
                    {'name': 'Skipping Rope', 'sets': 3, 'reps': '30s', 'difficulty': 'Medium', 'youtube': 'lnjC9GKXVPI'}
                ]
            },
            'Sunday': {
                'name': 'Rest Day',
                'exercises': [
                    {'name': 'Walk', 'sets': 1, 'reps': '30min', 'difficulty': 'Easy', 'youtube': 'Fq1bTU3YsJI'}
                ]
            }
        },
        'intermediate': {
            'Monday': {
                'name': 'Chest & Triceps',
                'exercises': [
                    {'name': 'Push-ups (Variations)', 'sets': 4, 'reps': '12-15', 'difficulty': 'Medium', 'youtube': 'LBZE79ZSLWY'},
                    {'name': 'Diamond Push-ups', 'sets': 3, 'reps': '10-12', 'difficulty': 'Hard', 'youtube': '1xK7grtXDe4'},
                    {'name': 'Tricep Dips', 'sets': 3, 'reps': '12', 'difficulty': 'Medium', 'youtube': 'O0sFlE0ztbY'}
                ]
            },
            'Tuesday': {
                'name': 'Back & Biceps',
                'exercises': [
                    {'name': 'Pull-up Progression', 'sets': 4, 'reps': '5-8', 'difficulty': 'Hard', 'youtube': 'eGo4IYlbE5g'},
                    {'name': 'Reverse Push-ups', 'sets': 3, 'reps': '12', 'difficulty': 'Medium', 'youtube': 'J7uVrQNG1ks'},
                    {'name': 'Plank Shoulder Taps', 'sets': 3, 'reps': '10 each side', 'difficulty': 'Medium', 'youtube': 'iFMx7wPGvkc'}
                ]
            },
            'Wednesday': {
                'name': 'Cardio & Core',
                'exercises': [
                    {'name': 'HIIT Training', 'sets': 1, 'reps': '20min', 'difficulty': 'Hard', 'youtube': '0vWKt0iFz3c'},
                    {'name': 'Russian Twists', 'sets': 3, 'reps': '20', 'difficulty': 'Medium', 'youtube': 'wkJBJVVeM18'}
                ]
            },
            'Thursday': {
                'name': 'Legs & Glutes',
                'exercises': [
                    {'name': 'Bulgarian Split Squats', 'sets': 4, 'reps': '12 each', 'difficulty': 'Hard', 'youtube': 'Jfx3U-kHC9w'},
                    {'name': 'Single Leg Deadlifts', 'sets': 3, 'reps': '10 each', 'difficulty': 'Hard', 'youtube': 'dLbILQYjN2M'},
                    {'name': 'Glute Bridges', 'sets': 3, 'reps': '15', 'difficulty': 'Medium', 'youtube': 'Kpjz18KRbuo'}
                ]
            },
            'Friday': {
                'name': 'Full Body Circuit',
                'exercises': [
                    {'name': 'Burpees', 'sets': 3, 'reps': '12', 'difficulty': 'Hard', 'youtube': '9LVYkh6ZyPA'},
                    {'name': 'Mountain Climbers', 'sets': 3, 'reps': '30', 'difficulty': 'Medium', 'youtube': 'nmwgiRHQgqg'},
                    {'name': 'Jump Squats', 'sets': 3, 'reps': '15', 'difficulty': 'Hard', 'youtube': 'b5JIVKxTVj8'}
                ]
            },
            'Saturday': {
                'name': 'Cardio',
                'exercises': [
                    {'name': 'Running', 'sets': 1, 'reps': '30min', 'difficulty': 'Medium', 'youtube': 'dHGTy2DH4is'}
                ]
            },
            'Sunday': {
                'name': 'Rest & Recovery',
                'exercises': [
                    {'name': 'Yoga & Stretching', 'sets': 1, 'reps': '30min', 'difficulty': 'Easy', 'youtube': 'OMylT0R0ypE'}
                ]
            }
        },
        'advanced': {
            'Monday': {
                'name': 'Chest & Triceps Power',
                'exercises': [
                    {'name': 'Explosive Push-ups', 'sets': 4, 'reps': '10-12', 'difficulty': 'Hard', 'youtube': 'LBZE79ZSLWY'},
                    {'name': 'Pseudo Planche Push-ups', 'sets': 4, 'reps': '5-8', 'difficulty': 'Hard', 'youtube': 'FMPy7SvLwQw'},
                    {'name': 'Archer Push-ups', 'sets': 3, 'reps': '8-10 each', 'difficulty': 'Hard', 'youtube': 'kLm_mCo2FLU'}
                ]
            },
            'Tuesday': {
                'name': 'Back & Strength',
                'exercises': [
                    {'name': 'Weighted Pull-ups', 'sets': 5, 'reps': '5-8', 'difficulty': 'Hard', 'youtube': 'eGo4IYlbE5g'},
                    {'name': 'Handstand Hold Training', 'sets': 4, 'reps': '20-30s', 'difficulty': 'Hard', 'youtube': 'KWEZBmJLXWA'},
                    {'name': 'Typewriter Pull-ups', 'sets': 3, 'reps': '8-10', 'difficulty': 'Hard', 'youtube': 'Y92Q5jJpN3M'}
                ]
            },
            'Wednesday': {
                'name': 'Cardio & Conditioning',
                'exercises': [
                    {'name': 'Intense HIIT', 'sets': 1, 'reps': '30min', 'difficulty': 'Hard', 'youtube': '0vWKt0iFz3c'},
                    {'name': 'Battle Ropes Simulation', 'sets': 3, 'reps': '45s', 'difficulty': 'Hard', 'youtube': 'vTf3e8gN5iI'}
                ]
            },
            'Thursday': {
                'name': 'Legs & Power',
                'exercises': [
                    {'name': 'Pistol Squats', 'sets': 4, 'reps': '8-10 each', 'difficulty': 'Hard', 'youtube': 'W_qRqVq_oj0'},
                    {'name': 'Single Leg Calf Raises', 'sets': 3, 'reps': '12 each', 'difficulty': 'Hard', 'youtube': 'KeV5bIhp_hQ'},
                    {'name': 'Box Jump Progressions', 'sets': 3, 'reps': '8', 'difficulty': 'Hard', 'youtube': 'b5JIVKxTVj8'}
                ]
            },
            'Friday': {
                'name': 'Advanced Circuit',
                'exercises': [
                    {'name': 'Muscle-up Progressions', 'sets': 4, 'reps': '5-8', 'difficulty': 'Hard', 'youtube': 'u_zCt3-1DDc'},
                    {'name': 'Plyometric Push-ups', 'sets': 3, 'reps': '12', 'difficulty': 'Hard', 'youtube': '9LVYkh6ZyPA'},
                    {'name': 'Front Lever Progressions', 'sets': 3, 'reps': '8-15s', 'difficulty': 'Hard', 'youtube': 'AyO8mGLeGMc'}
                ]
            },
            'Saturday': {
                'name': 'Cardio Endurance',
                'exercises': [
                    {'name': 'Long Distance Running', 'sets': 1, 'reps': '45-60min', 'difficulty': 'Hard', 'youtube': 'dHGTy2DH4is'}
                ]
            },
            'Sunday': {
                'name': 'Mobility & Recovery',
                'exercises': [
                    {'name': 'Advanced Yoga', 'sets': 1, 'reps': '45min', 'difficulty': 'Medium', 'youtube': 'OMylT0R0ypE'}
                ]
            }
        }
    }
    
    gym_workouts = {
        'beginner': {
            'Monday': {
                'name': 'Chest & Triceps',
                'exercises': [
                    {'name': 'Bench Press', 'sets': 3, 'reps': '8-10', 'difficulty': 'Medium', 'youtube': 'rT7DgCr-3pg'},
                    {'name': 'Incline Dumbbell Press', 'sets': 3, 'reps': '10', 'difficulty': 'Medium', 'youtube': 'Kc3gY9K55-4'},
                    {'name': 'Tricep Rope Pushdowns', 'sets': 3, 'reps': '12', 'difficulty': 'Easy', 'youtube': 'h7nMWjJ7G9Q'}
                ]
            },
            'Tuesday': {
                'name': 'Back & Biceps',
                'exercises': [
                    {'name': 'Barbell Rows', 'sets': 3, 'reps': '8-10', 'difficulty': 'Medium', 'youtube': 'p2OPysKmXmg'},
                    {'name': 'Lat Pulldowns', 'sets': 3, 'reps': '10-12', 'difficulty': 'Easy', 'youtube': 'Ce0tJTkqBKc'},
                    {'name': 'Dumbbell Curls', 'sets': 3, 'reps': '10-12', 'difficulty': 'Medium', 'youtube': 'ykJmroCEZH0'}
                ]
            },
            'Wednesday': {
                'name': 'Rest Day',
                'exercises': [
                    {'name': 'Light Stretching', 'sets': 1, 'reps': '20min', 'difficulty': 'Easy', 'youtube': 'Xo2HULkkRZE'}
                ]
            },
            'Thursday': {
                'name': 'Legs',
                'exercises': [
                    {'name': 'Barbell Squats', 'sets': 4, 'reps': '8-10', 'difficulty': 'Medium', 'youtube': '_Kgxlm12_Is'},
                    {'name': 'Leg Press', 'sets': 3, 'reps': '10-12', 'difficulty': 'Easy', 'youtube': 'jTLkNOCXHnw'},
                    {'name': 'Leg Curls', 'sets': 3, 'reps': '12', 'difficulty': 'Easy', 'youtube': '9ZvILSbhUe4'}
                ]
            },
            'Friday': {
                'name': 'Shoulders & Core',
                'exercises': [
                    {'name': 'Overhead Press', 'sets': 3, 'reps': '8-10', 'difficulty': 'Medium', 'youtube': 'A-8E7gTKJxc'},
                    {'name': 'Lateral Raises', 'sets': 3, 'reps': '12-15', 'difficulty': 'Easy', 'youtube': 'f3dDWFn1LLc'},
                    {'name': 'Weighted Sit-ups', 'sets': 3, 'reps': '15', 'difficulty': 'Medium', 'youtube': '7OMHvwkzJUU'}
                ]
            },
            'Saturday': {
                'name': 'Cardio',
                'exercises': [
                    {'name': 'Treadmill Running', 'sets': 1, 'reps': '20-30min', 'difficulty': 'Medium', 'youtube': 'dHGTy2DH4is'}
                ]
            },
            'Sunday': {
                'name': 'Rest',
                'exercises': [
                    {'name': 'Recovery Walk', 'sets': 1, 'reps': '30min', 'difficulty': 'Easy', 'youtube': 'Fq1bTU3YsJI'}
                ]
            }
        },
        'intermediate': {
            'Monday': {
                'name': 'Chest & Triceps',
                'exercises': [
                    {'name': 'Barbell Bench Press', 'sets': 4, 'reps': '6-8', 'difficulty': 'Hard', 'youtube': 'rT7DgCr-3pg'},
                    {'name': 'Dumbbell Flyes', 'sets': 3, 'reps': '10-12', 'difficulty': 'Medium', 'youtube': 'FOa6mqWcpaA'},
                    {'name': 'Close-Grip Bench Press', 'sets': 3, 'reps': '8-10', 'difficulty': 'Hard', 'youtube': 'V1g-iP0_uNE'}
                ]
            },
            'Tuesday': {
                'name': 'Back & Biceps',
                'exercises': [
                    {'name': 'Deadlifts', 'sets': 4, 'reps': '5-6', 'difficulty': 'Hard', 'youtube': 'r4MzxtBKyNE'},
                    {'name': 'Weighted Pull-ups', 'sets': 4, 'reps': '6-8', 'difficulty': 'Hard', 'youtube': 'eGo4IYlbE5g'},
                    {'name': 'Barbell Curls', 'sets': 3, 'reps': '8-10', 'difficulty': 'Medium', 'youtube': 'wFfp5lqGWAI'}
                ]
            },
            'Wednesday': {
                'name': 'Cardio & Core',
                'exercises': [
                    {'name': 'Incline Treadmill', 'sets': 1, 'reps': '30min', 'difficulty': 'Hard', 'youtube': 'dHGTy2DH4is'},
                    {'name': 'Weighted Ab Circuit', 'sets': 3, 'reps': '12-15', 'difficulty': 'Medium', 'youtube': 'PqcY0X3Dkcs'}
                ]
            },
            'Thursday': {
                'name': 'Legs',
                'exercises': [
                    {'name': 'Heavy Squats', 'sets': 4, 'reps': '5-6', 'difficulty': 'Hard', 'youtube': '_Kgxlm12_Is'},
                    {'name': 'Romanian Deadlifts', 'sets': 3, 'reps': '8-10', 'difficulty': 'Medium', 'youtube': '1kN1RQ5SMWA'},
                    {'name': 'Bulgarian Split Squats', 'sets': 3, 'reps': '8-10 each', 'difficulty': 'Medium', 'youtube': 'Jfx3U-kHC9w'}
                ]
            },
            'Friday': {
                'name': 'Shoulders',
                'exercises': [
                    {'name': 'Military Press', 'sets': 4, 'reps': '6-8', 'difficulty': 'Hard', 'youtube': 'A-8E7gTKJxc'},
                    {'name': 'Lateral Raises', 'sets': 3, 'reps': '12-15', 'difficulty': 'Medium', 'youtube': 'f3dDWFn1LLc'},
                    {'name': 'Reverse Pec Deck', 'sets': 3, 'reps': '12-15', 'difficulty': 'Easy', 'youtube': '4PGaYQRWxkI'}
                ]
            },
            'Saturday': {
                'name': 'Accessory Work',
                'exercises': [
                    {'name': 'Face Pulls', 'sets': 3, 'reps': '15-20', 'difficulty': 'Easy', 'youtube': 'eIq5CB9JfKE'},
                    {'name': 'Leg Extensions', 'sets': 3, 'reps': '12-15', 'difficulty': 'Easy', 'youtube': 'YD3Z-KJS2f8'}
                ]
            },
            'Sunday': {
                'name': 'Rest',
                'exercises': [
                    {'name': 'Light Stretching', 'sets': 1, 'reps': '30min', 'difficulty': 'Easy', 'youtube': 'Xo2HULkkRZE'}
                ]
            }
        },
        'advanced': {
            'Monday': {
                'name': 'Power Bench',
                'exercises': [
                    {'name': 'Competition Bench Press', 'sets': 5, 'reps': '3-5', 'difficulty': 'Hard', 'youtube': 'rT7DgCr-3pg'},
                    {'name': 'Pin Press', 'sets': 4, 'reps': '5-6', 'difficulty': 'Hard', 'youtube': 'zxDZC4Wekj4'},
                    {'name': 'Speed Work', 'sets': 8, 'reps': '3', 'difficulty': 'Hard', 'youtube': 'wFfp5lqGWAI'}
                ]
            },
            'Tuesday': {
                'name': 'Power Deadlift',
                'exercises': [
                    {'name': 'Competition Deadlift', 'sets': 5, 'reps': '3-5', 'difficulty': 'Hard', 'youtube': 'r4MzxtBKyNE'},
                    {'name': 'Speed Deadlifts', 'sets': 8, 'reps': '2', 'difficulty': 'Hard', 'youtube': 'eGo4IYlbE5g'},
                    {'name': 'Sumo Deadlifts', 'sets': 4, 'reps': '5-6', 'difficulty': 'Hard', 'youtube': '6Ew73lKfVCY'}
                ]
            },
            'Wednesday': {
                'name': 'Bench Assistance',
                'exercises': [
                    {'name': 'Incline Bench', 'sets': 4, 'reps': '6-8', 'difficulty': 'Hard', 'youtube': 'Kc3gY9K55-4'},
                    {'name': 'Heavy Dips', 'sets': 4, 'reps': '5-8', 'difficulty': 'Hard', 'youtube': 'zaVnhV4ZqNY'},
                    {'name': 'Board Press', 'sets': 4, 'reps': '3-5', 'difficulty': 'Hard', 'youtube': 'qY9wIGjxM8A'}
                ]
            },
            'Thursday': {
                'name': 'Squat Power',
                'exercises': [
                    {'name': 'Competition Squat', 'sets': 5, 'reps': '3-5', 'difficulty': 'Hard', 'youtube': '_Kgxlm12_Is'},
                    {'name': 'Box Squats', 'sets': 4, 'reps': '3-5', 'difficulty': 'Hard', 'youtube': 'E5PqcJ1u6Ng'},
                    {'name': 'Speed Squats', 'sets': 8, 'reps': '2', 'difficulty': 'Hard', 'youtube': 'y4wTk8-9bCc'}
                ]
            },
            'Friday': {
                'name': 'Deadlift Assistance',
                'exercises': [
                    {'name': 'Front Squats', 'sets': 4, 'reps': '5-8', 'difficulty': 'Hard', 'youtube': 'Kc3gY9K55-4'},
                    {'name': 'Good Mornings', 'sets': 4, 'reps': '6-8', 'difficulty': 'Hard', 'youtube': 'kEwS5p3OQoE'},
                    {'name': 'Pendulum Squats', 'sets': 3, 'reps': '8-10', 'difficulty': 'Medium', 'youtube': 'jTLkNOCXHnw'}
                ]
            },
            'Saturday': {
                'name': 'Accessory Work',
                'exercises': [
                    {'name': 'Heavy Rows', 'sets': 4, 'reps': '5-8', 'difficulty': 'Hard', 'youtube': 'p2OPysKmXmg'},
                    {'name': 'Weighted Pull-ups', 'sets': 4, 'reps': '5-8', 'difficulty': 'Hard', 'youtube': 'eGo4IYlbE5g'}
                ]
            },
            'Sunday': {
                'name': 'Recovery',
                'exercises': [
                    {'name': 'Light Cardio', 'sets': 1, 'reps': '30min', 'difficulty': 'Easy', 'youtube': 'dHGTy2DH4is'}
                ]
            }
        }
    }
    
    # override with user-provided routines (same for all levels)
    new_gym_plan = {
        'Monday': {
            'name': 'Bench & Speed Push',
            'exercises': [
                {'name': 'Bench Press', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'HmzhfGUGQRc'},
                {'name': 'Pin Press', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'Zx_jGBI34IE'},
                {'name': 'Speed Work (Bench)', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': '9SdwTIG6hJY'}
            ]
        },
        'Tuesday': {
            'name': 'Deadlift & Pull Speed',
            'exercises': [
                {'name': 'Deadlift', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'm__vJ_Fqsy4'},
                {'name': 'Speed Deadlift', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'McCDaAsSeRc'},
                {'name': 'Sumo Deadlift', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': '1ltxpKdXkG4'}
            ]
        },
        'Wednesday': {
            'name': 'Incline & Lockout Push',
            'exercises': [
                {'name': 'Incline Bench Press', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'bf93PZWLeF8'},
                {'name': 'Heavy Dips / Lower Chest', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 's5dEc154cCc'},
                {'name': 'Board Press', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': '9OGo5xPgEQA'}
            ]
        },
        'Thursday': {
            'name': 'Squat & Speed Legs',
            'exercises': [
                {'name': 'Squats', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': '5b1Lcwf-4Qo'},
                {'name': 'Box Squats', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': '5b1Lcwf-4Qo'},
                {'name': 'Speed Squats', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'RVUgfoMW-UI'}
            ]
        },
        'Friday': {
            'name': 'Front Squat & Hinge',
            'exercises': [
                {'name': 'Front Squats', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'g53oBdfEbsM'},
                {'name': 'Good Morning', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'ivfRflssBW0'},
                {'name': 'Pendulum Squats', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'QWpqw9-wdBE'}
            ]
        },
        'Saturday': {
            'name': 'Heavy Pull',
            'exercises': [
                {'name': 'Heavy Rows', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'gUHrUS471gI'},
                {'name': 'Weighted Pull-ups', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'isb931sXMkE'}
            ]
        },
        'Sunday': {
            'name': 'Active Recovery',
            'exercises': [
                {'name': 'Light Cardio', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'bDCeXbMJVNs'}
            ]
        }
    }
    gym_workouts = {lvl: new_gym_plan for lvl in gym_workouts.keys()}

    new_home_plan = {
        'Monday': {
            'name': 'Home Push (Bench Alternatives)',
            'exercises': [
                {'name': 'Floor Press (Bench Alt)', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'qtlTsNgweeQ'},
                {'name': 'Dead-Stop Floor Press (Pin Press Alt)', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': '2RZ6Vvvy6Ok'},
                {'name': 'Decline Push-ups (Speed / Upper Alt)', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 's5dEc154cCc'}
            ]
        },
        'Tuesday': {
            'name': 'Home Pull (Deadlift Alternatives)',
            'exercises': [
                {'name': 'Dumbbell Deadlift', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'NGmIqJnoGHQ'},
                {'name': 'Broad Jumps (Speed Deadlift Alt)', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'EzeNIOZxJSo'},
                {'name': 'Dumbbell Swings (Sumo Alt)', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': '9BeqToPdA_o'}
            ]
        },
        'Wednesday': {
            'name': 'Home Incline & Lockout',
            'exercises': [
                {'name': 'Elevated Decline Push-ups (Incline Alt)', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': '91W5bSvnqbo'},
                {'name': 'Floor Press for Triceps (Heavy Dips Alt)', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'BNmuEW3A-pQ'},
                {'name': 'Paused DB Floor Press (Board Press Alt)', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'bqFAV8Y-6K0'}
            ]
        },
        'Thursday': {
            'name': 'Home Squat & Speed',
            'exercises': [
                {'name': 'Bodyweight Squats to Bench / Couch', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'vIeB5oDW9P8'},
                {'name': 'High Box Squats', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': '1QKrjYLqEZw'},
                {'name': 'Jump Squats (Speed Alt)', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'IrJfIbx96hk'}
            ]
        },
        'Friday': {
            'name': 'Home Quad & Hinge',
            'exercises': [
                {'name': 'Bulgarian Split Squats (Front Squat Alt)', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': '3xHavuvHAxU'},
                {'name': 'Superman Exercise (Good Morning Alt)', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'LF7IIMTzSPk'},
                {'name': '2-Point Superman (Pendulum / Core Alt)', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': '2WBUezsYkk4'}
            ]
        },
        'Saturday': {
            'name': 'Home Heavy Pull',
            'exercises': [
                {'name': 'Underhand Rows (Heavy Row Alt)', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'YQtBGqN7-9c'},
                {'name': 'Underhand Flex Hang (Pull-up Alt)', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'rsKVjKQ6yVk'}
            ]
        },
        'Sunday': {
            'name': 'Home Active Recovery',
            'exercises': [
                {'name': 'Jacks into Broad Jumps (Light Cardio)', 'sets': 1, 'reps': '', 'difficulty': '', 'youtube': 'XR-CcQoDo_o'}
            ]
        }
    }
    home_workouts = {lvl: new_home_plan for lvl in home_workouts.keys()}

    # Select workout based on location and fitness level
    if location == 'gym':
        selected_workouts = gym_workouts
    else:
        selected_workouts = home_workouts
    
    fitness_level = user.fitness_level or 'beginner'
    level_workouts = selected_workouts.get(fitness_level, selected_workouts['beginner'])
    
    plan_days = {}
    for day in days:
        plan_days[day] = level_workouts[day]
    
    return {
        'days': plan_days
    }
