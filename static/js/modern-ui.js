/**
 * FitFuel Modern UI Interactions
 * Advanced animations, effects, and user experience enhancements
 */

// ========== TOAST NOTIFICATION SYSTEM ==========
class ToastManager {
    constructor() {
        this.toasts = [];
        this.container = this.createContainer();
    }

    createContainer() {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            container.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                z-index: 10000;
                display: flex;
                flex-direction: column;
                gap: 12px;
            `;
            document.body.appendChild(container);
        }
        return container;
    }

    show(message, type = 'success', duration = 4000) {
        const toast = document.createElement('div');
        toast.className = `toast-notification ${type}`;
        
        const icons = {
            success: '✓',
            error: '✕',
            warning: '⚠️',
            info: 'ℹ️'
        };
        
        toast.innerHTML = `
            <span class="toast-icon">${icons[type]}</span>
            <span class="toast-message">${message}</span>
            <button class="toast-close">×</button>
        `;
        
        this.container.appendChild(toast);
        
        toast.querySelector('.toast-close').addEventListener('click', () => {
            this.remove(toast);
        });
        
        setTimeout(() => {
            this.remove(toast);
        }, duration);
        
        this.toasts.push(toast);
    }

    remove(toast) {
        toast.classList.add('exit');
        setTimeout(() => {
            toast.remove();
            this.toasts = this.toasts.filter(t => t !== toast);
        }, 400);
    }
}

// ========== SCROLL ANIMATION OBSERVER ==========
class ScrollAnimator {
    constructor() {
        this.observer = null;
        this.init();
    }

    init() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('section-appear');
                    this.observer.unobserve(entry.target);
                }
            });
        }, options);

        // Observe all cards on page load
        setTimeout(() => {
            document.querySelectorAll('.card-premium, .food-card-modern, .section-animate').forEach(el => {
                this.observer.observe(el);
            });
        }, 100);
    }

    observe(element) {
        if (this.observer && element) {
            this.observer.observe(element);
        }
    }
}

// ========== BMI CIRCULAR PROGRESS ANIMATOR ==========
class BMIRingAnimator {
    constructor(containerId, bmiValue) {
        this.container = document.getElementById(containerId);
        this.bmiValue = bmiValue;
        this.render();
        this.animate();
    }

    getColor(bmi) {
        if (bmi < 18.5) return '#ef4444'; // Red - Underweight
        if (bmi < 25) return '#10b981'; // Green - Normal
        if (bmi < 30) return '#f97316'; // Orange - Overweight
        return '#ef4444'; // Red - Obese
    }

    getLabel(bmi) {
        if (bmi < 18.5) return 'Underweight';
        if (bmi < 25) return 'Normal';
        if (bmi < 30) return 'Overweight';
        return 'Obese';
    }

    render() {
        if (!this.container) return;

        const percentage = Math.min((this.bmiValue / 50) * 100, 100);
        const color = this.getColor(this.bmiValue);
        const label = this.getLabel(this.bmiValue);

        this.container.innerHTML = `
            <div class="bmi-ring-container">
                <svg class="bmi-ring-svg" viewBox="0 0 200 200">
                    <circle class="bmi-ring-background" cx="100" cy="100" r="90"></circle>
                    <circle 
                        class="bmi-ring-progress" 
                        cx="100" 
                        cy="100" 
                        r="90"
                        style="stroke: ${color}; stroke-dashoffset: ${1000 - (percentage * 10)}"
                    ></circle>
                </svg>
                <div class="bmi-ring-center">
                    <div class="bmi-value">${this.bmiValue.toFixed(1)}</div>
                    <div class="bmi-label">${label}</div>
                </div>
            </div>
        `;
    }

    animate() {
        const circles = this.container.querySelectorAll('.bmi-ring-progress');
        circles.forEach(circle => {
            circle.style.animation = 'strokeAnimation 2s ease-out forwards';
        });
    }
}

// ========== RECIPE EXPANSION TOGGLE ==========
class RecipeToggler {
    constructor() {
        this.init();
    }

    init() {
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('.recipe-toggle-btn');
            if (!btn) return;

            const recipeContent = btn.nextElementSibling;
            if (recipeContent && recipeContent.classList.contains('recipe-content')) {
                recipeContent.classList.toggle('expanded');
                btn.textContent = recipeContent.classList.contains('expanded') 
                    ? '👆 Hide Recipe' 
                    : '👇 View Recipe';
            }
        });
    }
}

// ========== RIPPLE EFFECT ON BUTTONS ==========
class RippleEffect {
    static attach(element) {
        element.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.cssText = `
                position: absolute;
                width: 20px;
                height: 20px;
                background: rgba(255,255,255,0.5);
                border-radius: 50%;
                pointer-events: none;
                left: ${e.clientX - rect.left - 10}px;
                top: ${e.clientY - rect.top - 10}px;
            `;

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    }

    static init() {
        document.querySelectorAll('.btn-modern, .btn-primary-modern, .btn-secondary-modern, .btn-accent').forEach(btn => {
            this.attach(btn);
        });
    }
}

// ========== LOADING SKELETON GENERATOR ==========
class SkeletonLoader {
    static createCardSkeleton() {
        return `
            <div class="food-card-modern" style="animation: loadingPulse 1.5s ease-in-out infinite;">
                <div class="food-card-header" style="background: #e0e0e0; height: 60px;"></div>
                <div class="food-card-body">
                    <div class="skeleton skeleton-text" style="height: 20px; margin-bottom: 16px;"></div>
                    <div class="skeleton skeleton-text" style="height: 16px; width: 80%;"></div>
                </div>
            </div>
        `;
    }

    static showLoading(containerId, count = 3) {
        const container = document.getElementById(containerId);
        if (!container) return;

        let html = '';
        for (let i = 0; i < count; i++) {
            html += this.createCardSkeleton();
        }
        container.innerHTML = html;
    }

    static hideLoading(containerId) {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = '';
        }
    }
}

// ========== MOTIVATION BANNER ==========
class MotivationBanner {
    constructor() {
        this.quotes = [
            { text: 'Your body is your temple. Keep it strong. 💪', emoji: '🏋️' },
            { text: 'A healthy lifestyle is the best investment! 💰', emoji: '🌟' },
            { text: 'Consistency is the key to success! 🔑', emoji: '⏰' },
            { text: 'Every meal is a choice. Choose wisely! 🥗', emoji: '🍽️' },
            { text: 'Progress over perfection! 🚀', emoji: '📈' },
            { text: 'You are one workout away from a good mood! 😊', emoji: '🎯' },
            { text: 'Believe in yourself and you\'re halfway there! 🙌', emoji: '✨' },
            { text: 'Your health is your wealth! 💎', emoji: '👑' }
        ];
    }

    getRandomQuote() {
        return this.quotes[Math.floor(Math.random() * this.quotes.length)];
    }

    createBanner() {
        const quote = this.getRandomQuote();
        return `
            <div style="
                background: linear-gradient(135deg, #10b981 0%, #059669 100%);
                color: white;
                padding: 20px;
                border-radius: 12px;
                margin-bottom: 20px;
                text-align: center;
                box-shadow: 0 8px 25px rgba(16, 185, 129, 0.25);
                animation: slideInScale 0.6s ease-out;
            ">
                <span style="font-size: 2rem; margin-right: 10px;">${quote.emoji}</span>
                <span style="font-size: 1.1rem; font-weight: 600;">${quote.text}</span>
            </div>
        `;
    }

    insertInto(elementId) {
        const parent = document.getElementById(elementId);
        if (parent) {
            parent.insertAdjacentHTML('afterbegin', this.createBanner());
        }
    }
}

// ========== SUCCESS POPUP ==========
class SuccessPopup {
    static show(title, message, emoji = '🎉') {
        return new Promise((resolve) => {
            const popup = document.createElement('div');
            popup.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%) scale(0);
                background: white;
                padding: 40px;
                border-radius: 20px;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                z-index: 10001;
                text-align: center;
                animation: popIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
                max-width: 400px;
            `;

            popup.innerHTML = `
                <div style="font-size: 3rem; margin-bottom: 20px;">${emoji}</div>
                <h2 style="color: #10b981; margin-bottom: 10px; font-size: 1.8rem;">${title}</h2>
                <p style="color: #666; margin-bottom: 20px; font-size: 1rem;">${message}</p>
                <button class="btn-primary-modern" onclick="this.parentElement.parentElement.remove()">
                    Got it! 👌
                </button>
            `;

            document.body.appendChild(popup);

            setTimeout(() => {
                popup.style.animation = 'popIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) reverse';
                setTimeout(() => popup.remove(), 600);
                resolve();
            }, 3000);
        });
    }
}

// ========== FADE IN ON SCROLL ==========
class FadeInOnScroll {
    constructor() {
        this.init();
    }

    init() {
        const elements = document.querySelectorAll('[data-animate="fade-in"]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
                }
            });
        }, { threshold: 0.1 });

        elements.forEach(el => observer.observe(el));
    }
}

// ========== PROGRESS TRACKER ==========
class ProgressTracker {
    constructor(weekDaysArray) {
        this.weekDays = weekDaysArray;
        this.currentDay = new Date().getDay();
    }

    render(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        let html = '<div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">';
        
        this.weekDays.forEach((day, index) => {
            const isToday = index === this.currentDay;
            const isPassed = index < this.currentDay;
            
            let bgColor = '#e5e7eb';
            let textColor = '#6b7280';
            let borderColor = '#d1d5db';
            
            if (isPassed) {
                bgColor = '#10b981';
                textColor = '#ffffff';
                borderColor = '#10b981';
            } else if (isToday) {
                bgColor = '#3b82f6';
                textColor = '#ffffff';
                borderColor = '#3b82f6';
            }

            html += `
                <div style="
                    width: 45px;
                    height: 45px;
                    border-radius: 50%;
                    background: ${bgColor};
                    border: 2px solid ${borderColor};
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: ${textColor};
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    animation: slideInScale 0.5s ease-out ${index * 0.1}s both;
                ">
                    ${isPassed ? '✓' : day.substring(0, 1)}
                </div>
            `;
        });

        html += '</div>';
        container.innerHTML = html;
    }
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all systems
    window.toastManager = new ToastManager();
    window.scrollAnimator = new ScrollAnimator();
    window.recipeToggler = new RecipeToggler();
    
    // Attach ripple effects
    RippleEffect.init();
    
    // Initialize animations
    new FadeInOnScroll();

    console.log('🚀 FitFuel Modern UI initialized successfully!');
});

// ========== UTILITIES ==========

/**
 * Animate a number counter
 */
function animateCounter(element, start, end, duration = 2000) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.round(current);
    }, 16);
}

/**
 * Delay function for async operations
 */
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Show confetti effect (simple version)
 */
function celebrateSuccess() {
    const confetti = document.createElement('div');
    confetti.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
    `;

    for (let i = 0; i < 30; i++) {
        const emoji = ['🎉', '🎊', '🥳', '✨', '🌟'][Math.floor(Math.random() * 5)];
        const span = document.createElement('span');
        span.textContent = emoji;
        span.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}%;
            top: -10px;
            font-size: 1.5rem;
            animation: fall ${2 + Math.random() * 1}s linear forwards;
        `;
        confetti.appendChild(span);
    }

    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 3000);
}

// Add fall animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
