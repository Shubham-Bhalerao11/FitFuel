/**
 * ======================================================
 * FITFUEL MOTIVATIONAL MESSAGE SYSTEM
 * Emoji-based messages rotated per login, based on user progress
 * ======================================================
 */

const MOTIVATIONAL_MESSAGES = {
    login: [
        { emoji: '🌅', text: 'Rise and shine! Every healthy choice counts towards your transformation!' },
        { emoji: '💪', text: 'You\'re back! Ready to crush your fitness goals?' },
        { emoji: '🥗', text: 'Nutrition is the foundation of your fitness journey. You\'ve got this!' },
        { emoji: '🏃', text: 'Welcome back warrior! Let\'s build a healthier you today!' },
        { emoji: '⚡', text: 'Energy and ambition fuel greatness. Let\'s get to work!' },
        { emoji: '🎯', text: 'Another day, another opportunity to be better than yesterday!' },
        { emoji: '🌟', text: 'You chose to be here. That\'s the first step to success!' },
        { emoji: '💝', text: 'Love yourself enough to take care of your health!' },
        { emoji: '🚀', text: 'Time to level up your fitness game!' },
        { emoji: '🏆', text: 'Champions are made in the kitchen AND at the gym!' }
    ],
    
    weight_loss: [
        { emoji: '⬇️', text: 'You\'re losing weight! Every pound is a victory! 🎉' },
        { emoji: '👑', text: 'You\'re becoming the best version of yourself!' },
        { emoji: '✨', text: 'Your dedication is showing! Keep pushing!' },
        { emoji: '🔥', text: 'You\'re burning through those goals like a furnace!' },
        { emoji: '💎', text: 'You\'re polishing yourself into a gem. Stay committed!' },
        { emoji: '⭐', text: 'Every healthy meal choice brings you closer to your dream body!' },
        { emoji: '🎊', text: 'Progress looks good on you! Keep shining!' },
        { emoji: '🌈', text: 'Your transformation is inspiring! Stay the course!' },
        { emoji: '💪', text: 'Your willpower is stronger than your cravings!' },
        { emoji: '🏅', text: 'You\'re becoming unstoppable. Don\'t give up now!' }
    ],
    
    weight_gain: [
        { emoji: '⬆️', text: 'You\'re gaining strength! Building that muscle mass! 💪' },
        { emoji: '🍗', text: 'Fuel your body like the temple it is! Keep eating well!' },
        { emoji: '🦾', text: 'Every calorie is building you stronger! Consume confidently!' },
        { emoji: '🎯', text: 'Your mass-building journey is progressing beautifully!' },
        { emoji: '⚙️', text: 'You\'re building a stronger, more powerful you!' },
        { emoji: '🔨', text: 'You\'re sculpting your dream physique. Keep at it!' },
        { emoji: '🏗️', text: 'Every meal is a brick in your fortress of strength!' },
        { emoji: '💥', text: 'Your gains are speaking louder than words!' },
        { emoji: '🌟', text: 'Embrace the process. Your body is transforming!' },
        { emoji: '🚀', text: 'You\'re launching into your strongest self!' }
    ],
    
    maintain: [
        { emoji: '⚖️', text: 'Balance is key! You\'re maintaining your healthy lifestyle!' },
        { emoji: '😊', text: 'Keep up the consistency! You\'re doing great!' },
        { emoji: '🧘', text: 'Mindful eating keeps you in harmony with your body!' },
        { emoji: '🌱', text: 'Stability is success. You\'re thriving in balance!' },
        { emoji: '🎪', text: 'You\'ve found your rhythm. Keep the beat going!' },
        { emoji: '💚', text: 'Maintaining health is just as powerful as transformation!' },
        { emoji: '🎨', text: 'You\'re painting a portrait of wellness. Beautiful work!' },
        { emoji: '🌿', text: 'Growing roots in healthy habits. Excellent foundation!' },
        { emoji: '🎭', text: 'You\'re mastering the art of balanced living!' },
        { emoji: '✅', text: 'Consistency wins the race. You\'re a champion!' }
    ],
    
    workout_completed: [
        { emoji: '🏋️', text: 'Workout crushed! Your body will thank you!' },
        { emoji: '💦', text: 'You just earned that meal! Fantastic session!' },
        { emoji: '🔥', text: 'That sweat is liquid motivation! Great work!' },
        { emoji: '⛹️', text: 'You\'re a beast! One step closer to your goals!' },
        { emoji: '🏃', text: 'Amazing effort! Your lungs and muscles are thriving!' },
        { emoji: '💪', text: 'Strength building in real-time! Keep it up!' },
        { emoji: '🎉', text: 'Another workout, another level up!' },
        { emoji: '👊', text: 'You showed up and showed out. Respect! 🙌' },
        { emoji: '⭐', text: 'That\'s what consistency looks like. Proud of you!' },
        { emoji: '🏆', text: 'Champions never miss workouts. You\'re proving it!' }
    ],
    
    meal_logged: [
        { emoji: '🥗', text: 'Great choice! Nutrition logged and locked! 📝' },
        { emoji: '✅', text: 'Another healthy meal decision. You\'re on fire!' },
        { emoji: '🍎', text: 'Fueling your body with purpose. Love it!' },
        { emoji: '🌿', text: 'Clean eating = clean results. Keep going!' },
        { emoji: '💚', text: 'Your body is receiving the nutrition it deserves!' },
        { emoji: '🎯', text: 'Right on target with your nutrition goals!' },
        { emoji: '🏅', text: 'Every meal is a step towards your best self!' },
        { emoji: '⚡', text: 'Quality fuel for a quality life!' },
        { emoji: '🌟', text: 'You\'re making your future self proud!' },
        { emoji: '💪', text: 'This is how champions build their bodies!' }
    ],
    
    milestones: [
        { emoji: '🎊', text: 'MILESTONE ACHIEVED! You\'re unstoppable! 🚀' },
        { emoji: '👑', text: 'You did it! Another victory in your fitness journey!' },
        { emoji: '🏆', text: 'New milestone! You should be incredibly proud!' },
        { emoji: '⭐', text: 'Another goal conquered! You\'re a true warrior!' },
        { emoji: '🎯', text: 'Target hit! Your dedication is paying off big time!' },
        { emoji: '💎', text: 'You\'ve just leveled up! Keep this momentum going!' },
        { emoji: '🔥', text: 'EPIC! You\'re proving what\'s possible for you!' },
        { emoji: '🌈', text: 'Rainbow of success! You\'re living your best life!' },
        { emoji: '💥', text: 'Explosion of progress! Keep celebrating YOU!' },
        { emoji: '🌟', text: 'Shining brighter than ever! What a legend!' }
    ],
    
    encouragement: [
        { emoji: '😤', text: 'Struggling? Remember: every master was once a beginner!' },
        { emoji: '💭', text: 'Your body is listening. Your mind is leading. Believe!' },
        { emoji: '🎯', text: 'Difficult? Yes. Worth it? Absolutely! Keep going!' },
        { emoji: '💪', text: 'The pain of discipline or the pain of regret. Choose wisely!' },
        { emoji: '🌅', text: 'A setback is a setup for a comeback! Rise again!' },
        { emoji: '🔄', text: 'Progress isn\'t linear, but it\'s always forward!' },
        { emoji: '⚡', text: 'You\'re stronger than your doubts. Prove it to yourself!' },
        { emoji: '🎪', text: 'This is YOUR story. Write it with actions, not words!' },
        { emoji: '🏔️', text: 'Mountains are climbed one step at a time. Keep climbing!' },
        { emoji: '🌟', text: 'You\'re only one decision away from a better life!' }
    ]
};

class MotivationalMessageManager {
    constructor() {
        this.lastUsedMessages = this.loadLastUsedMessages();
        this.userProgress = this.loadUserProgress();
    }

    /**
     * Get random message without repetition
     */
    getRandomMessage(category) {
        const messages = MOTIVATIONAL_MESSAGES[category] || MOTIVATIONAL_MESSAGES.encouragement;
        const lastUsed = this.lastUsedMessages[category] || [];
        
        // Filter out recently used messages
        const available = messages.filter(msg => !lastUsed.includes(msg.text));
        
        // If all messages used, reset the list
        const messagePool = available.length > 0 ? available : messages;
        const randomMessage = messagePool[Math.floor(Math.random() * messagePool.length)];
        
        // Update last used
        if (!this.lastUsedMessages[category]) {
            this.lastUsedMessages[category] = [];
        }
        this.lastUsedMessages[category].push(randomMessage.text);
        
        // Keep only last 5 to allow message variety
        if (this.lastUsedMessages[category].length > 5) {
            this.lastUsedMessages[category].shift();
        }
        
        this.saveLastUsedMessages();
        return randomMessage;
    }

    /**
     * Get motivational message based on user goal
     */
    getGoalBasedMessage(goal) {
        let category = 'encouragement';
        if (goal === 'weight-loss') category = 'weight_loss';
        else if (goal === 'weight-gain') category = 'weight_gain';
        else if (goal === 'maintain') category = 'maintain';
        
        return this.getRandomMessage(category);
    }

    /**
     * Get message for specific achievement
     */
    getMilestoneMessage() {
        return this.getRandomMessage('milestones');
    }

    /**
     * Get message for workout completion
     */
    getWorkoutMessage() {
        return this.getRandomMessage('workout_completed');
    }

    /**
     * Get message for meal logging
     */
    getMealMessage() {
        return this.getRandomMessage('meal_logged');
    }

    /**
     * Get login message
     */
    getLoginMessage() {
        return this.getRandomMessage('login');
    }

    /**
     * Get encouragement message
     */
    getEncouragementMessage() {
        return this.getRandomMessage('encouragement');
    }

    /**
     * Load last used messages from localStorage
     */
    loadLastUsedMessages() {
        try {
            const data = localStorage.getItem('fitfuel_last_messages');
            return data ? JSON.parse(data) : {};
        } catch (e) {
            console.warn('Failed to load last messages:', e);
            return {};
        }
    }

    /**
     * Save last used messages to localStorage
     */
    saveLastUsedMessages() {
        try {
            localStorage.setItem('fitfuel_last_messages', JSON.stringify(this.lastUsedMessages));
        } catch (e) {
            console.warn('Failed to save last messages:', e);
        }
    }

    /**
     * Load user progress
     */
    loadUserProgress() {
        try {
            const data = localStorage.getItem('fitfuel_progress');
            return data ? JSON.parse(data) : {
                workoutsCompleted: 0,
                mealsLogged: 0,
                milestonesReached: 0,
                goal: 'maintain'
            };
        } catch (e) {
            return {
                workoutsCompleted: 0,
                mealsLogged: 0,
                milestonesReached: 0,
                goal: 'maintain'
            };
        }
    }

    /**
     * Update progress
     */
    updateProgress(updates) {
        this.userProgress = { ...this.userProgress, ...updates };
        try {
            localStorage.setItem('fitfuel_progress', JSON.stringify(this.userProgress));
        } catch (e) {
            console.warn('Failed to save progress:', e);
        }
    }

    /**
     * Create HTML banner for motivation
     */
    createMotivationalBanner(message) {
        const banner = document.createElement('div');
        banner.className = 'motivational-banner section-appear';
        banner.innerHTML = `
            <div class="motivational-banner-content">
                <span class="motivational-emoji">${message.emoji}</span>
                <div class="motivational-text">
                    <p>${message.text}</p>
                </div>
                <button class="motivational-close" onclick="this.parentElement.parentElement.remove()">✕</button>
            </div>
        `;
        return banner;
    }

    /**
     * Display motivational banner on page
     */
    displayBanner(message, targetSelector = 'body') {
        const target = document.querySelector(targetSelector);
        if (target) {
            const banner = this.createMotivationalBanner(message);
            target.insertBefore(banner, target.firstChild);
            
            // Auto-remove after 8 seconds
            setTimeout(() => {
                if (banner.parentElement) {
                    banner.style.animation = 'slideOutScale 0.3s ease-out';
                    setTimeout(() => banner.remove(), 300);
                }
            }, 8000);
        }
    }

    /**
     * Show login motivation
     */
    showLoginMotivation() {
        // Get user goal
        let userGoal = 'maintain';
        try {
            const user = JSON.parse(localStorage.getItem('fitfuel_user') || '{}');
            userGoal = user.goal || 'maintain';
        } catch (e) {}

        const message = this.getLoginMessage();
        setTimeout(() => this.displayBanner(message, '.diet-container, body'), 500);
    }
}

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.motivationalManager = new MotivationalMessageManager();
    });
} else {
    window.motivationalManager = new MotivationalMessageManager();
}
