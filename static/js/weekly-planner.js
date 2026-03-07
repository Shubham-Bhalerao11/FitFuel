/**
 * ======================================================
 * FITFUEL WEEKLY PLANNER SYSTEM
 * Lock past/future days, track week number, sync with diet/workout
 * ======================================================
 */

class WeeklyPlannerManager {
    constructor() {
        this.currentWeek = this.loadCurrentWeek();
        this.weekHistory = this.loadWeekHistory();
    }

    /**
     * Load current week data from localStorage
     */
    loadCurrentWeek() {
        try {
            const data = localStorage.getItem('fitfuel_current_week');
            return data ? JSON.parse(data) : this.createNewWeek();
        } catch (e) {
            console.warn('Failed to load current week:', e);
            return this.createNewWeek();
        }
    }

    /**
     * Load week history
     */
    loadWeekHistory() {
        try {
            const data = localStorage.getItem('fitfuel_week_history');
            return data ? JSON.parse(data) : [];
        } catch (e) {
            return [];
        }
    }

    /**
     * Create new week structure
     */
    createNewWeek() {
        const weekNumber = this.getCurrentWeekNumber();
        const startDate = this.getWeekStartDate();
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        
        const week = {
            weekNumber: weekNumber,
            startDate: startDate,
            days: {},
            createdAt: new Date().toISOString()
        };

        days.forEach(day => {
            week.days[day] = {
                isToday: this.isTodayOfWeek(day),
                isPast: this.isPastDay(day),
                isFuture: this.isFutureDay(day),
                dietPlan: null,
                workoutPlan: null,
                completed: false
            };
        });

        return week;
    }

    /**
     * Get current week number in year
     */
    getCurrentWeekNumber() {
        const now = new Date();
        const start = new Date(now.getFullYear(), 0, 1);
        const diff = now - start;
        const oneDay = 1000 * 60 * 60 * 24;
        return Math.floor(diff / oneDay / 7) + 1;
    }

    /**
     * Get week start date
     */
    getWeekStartDate() {
        const now = new Date();
        const dayOfWeek = now.getDay();
        const diff = now.getDate() - dayOfWeek;
        return new Date(now.setDate(diff)).toLocaleDateString();
    }

    /**
     * Check if day is today
     */
    isTodayOfWeek(dayName) {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const todayIndex = new Date().getDay();
        return days[todayIndex] === dayName;
    }
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const todayIndex = new Date().getDay();
        const dayIndex = days.indexOf(dayName);
        return dayIndex < todayIndex;
    }

    /**
     * Check if day is future
     */
    isFutureDay(dayName) {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const todayIndex = new Date().getDay();
        const dayIndex = days.indexOf(dayName);
        return dayIndex > todayIndex;
    }

    /**
     * Generate new plan for the week
     */
    generateNewWeekPlan() {
        // Archive current week to history
        if (this.currentWeek.weekNumber) {
            this.weekHistory.push(this.currentWeek);
            this.saveWeekHistory();
        }

        // Create and save new week
        this.currentWeek = this.createNewWeek();
        this.saveCurrentWeek();
        
        return this.currentWeek;
    }

    /**
     * Link diet plan to specific day
     */
    linkDietToDay(dayName, dietPlan) {
        if (this.currentWeek.days[dayName] && !this.isPastDay(dayName)) {
            this.currentWeek.days[dayName].dietPlan = dietPlan;
            this.saveCurrentWeek();
        }
    }

    /**
     * Link workout to specific day
     */
    linkWorkoutToDay(dayName, workoutPlan) {
        if (this.currentWeek.days[dayName] && !this.isPastDay(dayName)) {
            this.currentWeek.days[dayName].workoutPlan = workoutPlan;
            this.saveCurrentWeek();
        }
    }

    /**
     * Mark day as complete
     */
    markDayComplete(dayName) {
        if (this.currentWeek.days[dayName] && !this.isFutureDay(dayName)) {
            this.currentWeek.days[dayName].completed = true;
            this.saveCurrentWeek();
        }
    }

    /**
     * Save current week
     */
    saveCurrentWeek() {
        try {
            localStorage.setItem('fitfuel_current_week', JSON.stringify(this.currentWeek));
        } catch (e) {
            console.warn('Failed to save current week:', e);
        }
    }

    /**
     * Save week history
     */
    saveWeekHistory() {
        try {
            localStorage.setItem('fitfuel_week_history', JSON.stringify(this.weekHistory));
        } catch (e) {
            console.warn('Failed to save week history:', e);
        }
    }

    /**
     * Get past weeks summary
     */
    getPastWeeksSummary(numberOfWeeks = 4) {
        return this.weekHistory.slice(-numberOfWeeks).map(week => ({
            weekNumber: week.weekNumber,
            startDate: week.startDate,
            completedDays: Object.values(week.days).filter(day => day.completed).length,
            totalDays: Object.keys(week.days).length
        }));
    }

    /**
     * Create visual planner HTML
     */
    createPlannerHTML() {
        const days = Object.entries(this.currentWeek.days);
        
        const html = document.createElement('div');
        html.className = 'weekly-planner section-appear';
        html.innerHTML = `
            <div class="planner-header">
                <h2>📅 Weekly Planner - Week ${this.currentWeek.weekNumber}</h2>
                <button class="btn-modern btn-primary-modern" onclick="window.weeklyPlannerManager.generateNewWeekPlan(); location.reload();">
                    🔄 Generate New Week
                </button>
            </div>
            <div class="days-grid">
                ${days.map(([dayName, dayData]) => {
                    const isToday = this.isTodayOfWeek(dayName);
                    const isPast = this.isPastDay(dayName);
                    const isFuture = this.isFutureDay(dayName);
                    
                    let statusClass = 'day-card';
                    let statusIcon = '⭕';
                    let statusText = 'Upcoming';
                    let disabled = false;

                    if (isToday) {
                        statusClass += ' day-today';
                        statusIcon = '✨';
                        statusText = 'TODAY';
                        disabled = false;
                    } else if (isPast) {
                        statusClass += ' day-past';
                        statusIcon = dayData.completed ? '✅' : '⏭️';
                        statusText = dayData.completed ? 'Completed' : 'Passed';
                        disabled = true;
                    } else if (isFuture) {
                        statusClass += ' day-future';
                        statusIcon = '🔒';
                        statusText = 'Locked';
                        disabled = true;
                    }

                    return `
                        <div class="${statusClass}" ${disabled ? 'data-disabled="true"' : ''}>
                            <div class="day-header">
                                <h3>${dayName}</h3>
                                <span class="day-status-badge">${statusIcon} ${statusText}</span>
                            </div>
                            <div class="day-content">
                                <div class="day-plan">
                                    <div class="plan-label">🥗 Diet Plan</div>
                                    <div class="plan-value">${dayData.dietPlan ? '✓ Linked' : 'Not Linked'}</div>
                                </div>
                                <div class="day-plan">
                                    <div class="plan-label">💪 Workout</div>
                                    <div class="plan-value">${dayData.workoutPlan ? '✓ Linked' : 'Not Linked'}</div>
                                </div>
                            </div>
                            ${!disabled ? `
                                <div class="day-actions">
                                    <button class="btn-small" onclick="window.weeklyPlannerManager.linkDietToDay('${dayName}', {}); alert('Diet linked!');")">
                                        Link Diet
                                    </button>
                                    <button class="btn-small" onclick="document.getElementById('markComplete_${dayName}').click();" style="display:none;">
                                        Mark Complete
                                    </button>
                                </div>
                            ` : `
                                <div class="day-locked">🔐 ${isPast ? 'Past Week' : 'Future Not Available'}</div>
                            `}
                        </div>
                    `;
                }).join('')}
            </div>
        `;

        return html;
    }
}

// Initialize globally when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.weeklyPlannerManager = new WeeklyPlannerManager();
    });
} else {
    window.weeklyPlannerManager = new WeeklyPlannerManager();
}
