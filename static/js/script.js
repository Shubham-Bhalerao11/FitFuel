// ==================== NAVBAR TOGGLE ==================== 

document.addEventListener('DOMContentLoaded', function() {
    const navbarToggle = document.getElementById('navbarToggle');
    const navbarMenu = document.getElementById('navbarMenu');
    
    if (navbarToggle) {
        navbarToggle.addEventListener('click', function() {
            navbarMenu.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    if (navbarMenu) {
        const navLinks = navbarMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navbarMenu.classList.remove('active');
            });
        });
    }

    // Fade in elements on page load
    observeElements();

    // display daily motivation quote if section exists
    displayDailyMotivation();
});

// ==================== INTERSECTION OBSERVER FOR ANIMATIONS ==================== 

function observeElements() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    // Observe cards and sections
    document.querySelectorAll('.card, .section, .hero, .container').forEach(el => {
        observer.observe(el);
    });
}

// ==================== FORM VALIDATION ==================== 

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

// ==================== SMOOTH SCROLL ==================== 

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ==================== NOTIFICATION SYSTEM ==================== 

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} slide-in-right`;
    notification.textContent = message;
    // force black text regardless of theme/style
    notification.style.setProperty('color', '#000', 'important');
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '9999';
    notification.style.maxWidth = '400px';
    notification.style.minWidth = '300px';
    notification.style.animation = 'slideInRight 0.4s ease-out';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.4s ease-out reverse forwards';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

// ==================== UTILITY FUNCTIONS ==================== 

function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function formatTime(date) {
    return new Date(date).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// ==================== RESPONSIVE ADJUSTMENTS ==================== 

function handleResponsive() {
    const width = window.innerWidth;
    
    // Mobile menu handling
    const navbarMenu = document.getElementById('navbarMenu');
    if (width > 768 && navbarMenu) {
        navbarMenu.style.display = 'flex';
    }
}

window.addEventListener('resize', handleResponsive);
handleResponsive();

// ==================== DAILY MOTIVATION ==================== 
// Array of motivational quotes for dashboard
const DAILY_QUOTES = [
    "Success starts with self-discipline.",
    "Push yourself because no one else will do it for you.",
    "Your only limit is your mind.",
    "Small daily improvements lead to big results.",
    "Consistency is what transforms average into excellence.",
    "Don't stop when you're tired, stop when you're done.",
    "The body achieves what the mind believes.",
    "Wake up with determination. Go to bed with satisfaction.",
    "Your future self will thank you for today's effort.",
    "Every workout counts, no matter how small.",
    "Discipline is choosing what you want most over what you want now.",
    "Dream big. Start small. Act now.",
    "The pain you feel today will be the strength you feel tomorrow.",
    "Take care of your body. It's the only place you have to live.",
    "Hard work beats talent when talent doesn't work hard.",
    "Strength comes from overcoming what you thought you couldn't.",
    "Believe in yourself and your journey.",
    "Your health is your real wealth.",
    "Fitness is not a destination, it's a lifestyle.",
    "Consistency builds champions."
];

function displayDailyMotivation() {
    const container = document.getElementById('motivationText');
    if (!container) return;
    const quote = DAILY_QUOTES[Math.floor(Math.random() * DAILY_QUOTES.length)];
    container.textContent = quote;
}

// ==================== ANIMATION UTILITIES ==================== 

// Add animation class to element
function addAnimation(element, animationName, duration = 0.6) {
    element.classList.add(animationName);
    element.style.animationDuration = duration + 's';
}

// Pulse effect on element
function pulseElement(element, duration = 1) {
    element.classList.add('pulse');
    element.style.animationDuration = duration + 's';
}

// Glow effect on element
function glowElement(element, duration = 2) {
    element.classList.add('glow');
    element.style.animationDuration = duration + 's';
}

// Shake effect (for errors)
function shakeElement(element) {
    element.classList.add('shake');
    setTimeout(() => element.classList.remove('shake'), 500);
}

// Remove animation class after completion
function removeAnimationAfter(element, animationName, duration = 600) {
    setTimeout(() => {
        element.classList.remove(animationName);
    }, duration);
}

// Animate number counter
function animateCounter(element, target, duration = 1000) {
    const start = parseInt(element.textContent) || 0;
    const increment = (target - start) / (duration / 16);
    let current = start;

    const interval = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= target) || (increment < 0 && current <= target)) {
            element.textContent = target;
            clearInterval(interval);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Stagger animation for multiple elements
function staggerAnimateElements(elements, animationName, delay = 100) {
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add(animationName);
        }, index * delay);
    });
}

// Hover animation trigger
document.addEventListener('DOMContentLoaded', function() {
    // Add float animation to badges and special elements
    document.querySelectorAll('.badge, .icon-box, .feature-icon').forEach(el => {
        el.addEventListener('mouseenter', function() {
            this.classList.add('float');
        });
        el.addEventListener('mouseleave', function() {
            this.classList.remove('float');
        });
    });

    // Add bounce on button hover
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.animation = 'bounce 0.6s ease-in-out';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.animation = 'none';
        });
    });
});

// ==================== ANIMATIONS ==================== 

// Intersection Observer for lazy animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideIn 0.5s ease-out';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards on page load
document.querySelectorAll('.card').forEach(card => {
    observer.observe(card);
});
