/**
 * ======================================================
 * FITFUEL REPORTS & PDF EXPORT SYSTEM
 * Generate weekly reports with PDF export (no external APIs)
 * ======================================================
 */

class ReportsGenerator {
    constructor() {
        this.weeklyData = this.loadWeeklyData();
    }

    /**
     * Load weekly report data from localStorage
     */
    loadWeeklyData() {
        try {
            const data = localStorage.getItem('fitfuel_weekly_report');
            return data ? JSON.parse(data) : this.createEmptyWeekReport();
        } catch (e) {
            console.warn('Failed to load weekly data:', e);
            return this.createEmptyWeekReport();
        }
    }

    /**
     * Create empty week report structure
     */
    createEmptyWeekReport() {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        const report = {
            weekNumber: this.getCurrentWeekNumber(),
            startDate: this.getWeekStartDate(),
            days: {}
        };

        days.forEach(day => {
            report.days[day] = {
                dietFollowed: 0,
                mealsLogged: 0,
                workoutsCompleted: 0,
                caloriesConsumed: 0,
                targetCalories: 2000,
                exercises: [],
                meals: [],
                notes: ''
            };
        });

        return report;
    }

    /**
     * Get current week number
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
     * Log workout for a day
     */
    logWorkout(day, exerciseName, reps, sets) {
        const dayData = this.weeklyData.days[day];
        if (!dayData) return;

        dayData.exercises.push({
            name: exerciseName,
            reps: reps,
            sets: sets,
            timestamp: new Date().toLocaleTimeString()
        });

        dayData.workoutsCompleted += 1;
        this.saveWeeklyData();
    }

    /**
     * Log meal for a day
     */
    logMeal(day, mealName, calories, category) {
        const dayData = this.weeklyData.days[day];
        if (!dayData) return;

        dayData.meals.push({
            name: mealName,
            calories: calories,
            category: category,
            timestamp: new Date().toLocaleTimeString()
        });

        dayData.mealsLogged += 1;
        dayData.caloriesConsumed += calories;
        this.saveWeeklyData();
    }

    /**
     * Add day notes
     */
    addDayNotes(day, notes) {
        const dayData = this.weeklyData.days[day];
        if (dayData) {
            dayData.notes = notes;
            this.saveWeeklyData();
        }
    }

    /**
     * Save weekly data
     */
    saveWeeklyData() {
        try {
            localStorage.setItem('fitfuel_weekly_report', JSON.stringify(this.weeklyData));
        } catch (e) {
            console.warn('Failed to save weekly data:', e);
        }
    }

    /**
     * Get weekly summary stats
     */
    getWeeklySummary() {
        const summary = {
            weekNumber: this.weeklyData.weekNumber,
            startDate: this.weeklyData.startDate,
            totalWorkouts: 0,
            totalMealsLogged: 0,
            avgCaloriesPerDay: 0,
            dietComplianceRate: 0,
            totalCalories: 0,
            BMIBefore: 0,
            BMIAfter: 0,
            BMIChange: 0,
            Goal: 'maintain'
        };

        let totalCalories = 0;
        let dietsFollowedCount = 0;

        Object.values(this.weeklyData.days).forEach(day => {
            summary.totalWorkouts += day.workoutsCompleted;
            summary.totalMealsLogged += day.mealsLogged;
            summary.totalCalories += day.caloriesConsumed;
            if (day.dietFollowed > 0) dietsFollowedCount += 1;
        });

        summary.avgCaloriesPerDay = summary.totalCalories / 7;
        summary.dietComplianceRate = (dietsFollowedCount / 7) * 100;

        // Get BMI and goal from user data
        try {
            const user = JSON.parse(localStorage.getItem('fitfuel_user') || '{}');
            summary.Goal = user.goal || 'maintain';
            if (user.weight && user.height) {
                summary.BMIBefore = (user.weight / ((user.height / 100) ** 2)).toFixed(1);
            }
        } catch (e) {}

        return summary;
    }

    /**
     * Generate HTML report
     */
    generateHTMLReport() {
        const summary = this.getWeeklySummary();
        const user = JSON.parse(localStorage.getItem('fitfuel_user') || '{}');

        let reportHTML = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <title>FitFuel Weekly Report - Week ${summary.weekNumber}</title>
                <style>
                    * { margin: 0; padding: 0; box-sizing: border-box; }
                    body {
                        font-family: 'Poppins', sans-serif;
                        background: #f8f9fa;
                        padding: 20px;
                        color: #333;
                    }
                    .report-container {
                        max-width: 900px;
                        margin: 0 auto;
                        background: white;
                        padding: 40px;
                        border-radius: 12px;
                        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                    }
                    .report-header {
                        border-bottom: 3px solid #10b981;
                        padding-bottom: 20px;
                        margin-bottom: 30px;
                    }
                    .report-header h1 {
                        font-size: 2rem;
                        color: #10b981;
                        margin-bottom: 10px;
                    }
                    .report-header p {
                        color: #666;
                        font-size: 0.95rem;
                    }
                    .user-info {
                        background: #f0fdf4;
                        padding: 15px;
                        border-radius: 8px;
                        margin-bottom: 30px;
                        border-left: 4px solid #10b981;
                    }
                    .user-info h3 {
                        color: #10b981;
                        margin-bottom: 10px;
                    }
                    .info-grid {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                        gap: 15px;
                        margin-top: 15px;
                    }
                    .info-item {
                        background: white;
                        padding: 12px;
                        border-radius: 6px;
                        border: 1px solid #e5e7eb;
                    }
                    .info-label {
                        font-size: 0.85rem;
                        color: #666;
                        text-transform: uppercase;
                        font-weight: 600;
                    }
                    .info-value {
                        font-size: 1.4rem;
                        color: #10b981;
                        font-weight: 700;
                        margin-top: 5px;
                    }
                    .summary-section {
                        margin-bottom: 40px;
                    }
                    .summary-section h2 {
                        color: #10b981;
                        font-size: 1.4rem;
                        margin-bottom: 20px;
                        border-bottom: 2px solid #10b981;
                        padding-bottom: 10px;
                    }
                    .summary-grid {
                        display: grid;
                        grid-template-columns: repeat(2, 1fr);
                        gap: 20px;
                    }
                    .summary-card {
                        background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
                        padding: 20px;
                        border-radius: 8px;
                        border-left: 4px solid #10b981;
                    }
                    .summary-card.warning {
                        background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
                        border-left-color: #ff9500;
                    }
                    .summary-card.success {
                        background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
                        border-left-color: #3b82f6;
                    }
                    .card-label {
                        font-size: 0.9rem;
                        color: #666;
                        font-weight: 600;
                    }
                    .card-value {
                        font-size: 2rem;
                        font-weight: 700;
                        color: #10b981;
                        margin-top: 10px;
                    }
                    .summary-card.warning .card-value {
                        color: #ff9500;
                    }
                    .summary-card.success .card-value {
                        color: #3b82f6;
                    }
                    .daily-breakdown {
                        margin-bottom: 30px;
                    }
                    .day-row {
                        display: grid;
                        grid-template-columns: 120px 1fr 1fr 1fr;
                        gap: 15px;
                        padding: 15px;
                        border-bottom: 1px solid #e5e7eb;
                        align-items: center;
                    }
                    .day-row:nth-child(even) {
                        background: #f9fafb;
                    }
                    .day-name {
                        font-weight: 700;
                        color: #10b981;
                    }
                    .day-stat {
                        font-size: 0.9rem;
                        color: #666;
                    }
                    .print-button {
                        background: #10b981;
                        color: white;
                        padding: 12px 24px;
                        border: none;
                        border-radius: 8px;
                        font-weight: 600;
                        cursor: pointer;
                        margin-top: 30px;
                        margin-right: 10px;
                    }
                    .print-button:hover {
                        background: #059669;
                    }
                    @media print {
                        body {
                            background: white;
                            padding: 0;
                        }
                        .print-button {
                            display: none;
                        }
                    }
                </style>
            </head>
            <body>
                <div class="report-container">
                    <div class="report-header">
                        <h1>🏋️ FitFuel Weekly Report</h1>
                        <p>Week ${summary.weekNumber} • ${summary.startDate}</p>
                    </div>

                    <div class="user-info">
                        <h3>👤 User Information</h3>
                        <div class="info-grid">
                            <div class="info-item">
                                <div class="info-label">Name</div>
                                <div class="info-value">${user.name || 'Not Set'}</div>
                            </div>
                            <div class="info-item">
                                <div class="info-label">Goal</div>
                                <div class="info-value">${summary.Goal.replace('-', ' ').toUpperCase()}</div>
                            </div>
                            <div class="info-item">
                                <div class="info-label">Current BMI</div>
                                <div class="info-value">${summary.BMIBefore || 'N/A'}</div>
                            </div>
                            <div class="info-item">
                                <div class="info-label">Avg Daily Calories</div>
                                <div class="info-value">${summary.avgCaloriesPerDay.toFixed(0)}</div>
                            </div>
                        </div>
                    </div>

                    <div class="summary-section">
                        <h2>📊 Weekly Summary</h2>
                        <div class="summary-grid">
                            <div class="summary-card">
                                <div class="card-label">💪 Workouts Completed</div>
                                <div class="card-value">${summary.totalWorkouts}/7</div>
                            </div>
                            <div class="summary-card success">
                                <div class="card-label">🥗 Meals Logged</div>
                                <div class="card-value">${summary.totalMealsLogged}</div>
                            </div>
                            <div class="summary-card">
                                <div class="card-label">📈 Diet Compliance</div>
                                <div class="card-value">${summary.dietComplianceRate.toFixed(0)}%</div>
                            </div>
                            <div class="summary-card warning">
                                <div class="card-label">🔥 Total Calories</div>
                                <div class="card-value">${summary.totalCalories}</div>
                            </div>
                        </div>
                    </div>

                    <div class="daily-breakdown">
                        <h2 style="color: #10b981; font-size: 1.4rem; margin-bottom: 20px; border-bottom: 2px solid #10b981; padding-bottom: 10px;">📅 Daily Breakdown</h2>
                        ${Object.entries(this.weeklyData.days).map(([day, data]) => `
                            <div class="day-row">
                                <div class="day-name">${day}</div>
                                <div class="day-stat">💪 ${data.workoutsCompleted} workouts • 🥗 ${data.mealsLogged} meals</div>
                                <div class="day-stat">🔥 ${data.caloriesConsumed} cal</div>
                                <div class="day-stat">${data.notes || '—'}</div>
                            </div>
                        `).join('')}
                    </div>

                    <button class="print-button" onclick="window.print()">🖨️ Print / Save as PDF</button>
                    <button class="print-button" onclick="this.parentElement.parentElement.remove()">✕ Close</button>
                </div>
            </body>
            </html>
        `;

        return reportHTML;
    }

    /**
     * Display report in new window
     */
    displayReport() {
        const reportHTML = this.generateHTMLReport();
        const newWindow = window.open('', 'FitFuelReport', 'width=1000,height=800');
        newWindow.document.write(reportHTML);
        newWindow.document.close();
    }

    /**
     * Download report as HTML file
     */
    downloadReportAsHTML() {
        const reportHTML = this.generateHTMLReport();
        const blob = new Blob([reportHTML], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `FitFuel-Report-Week${this.weeklyData.weekNumber}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    /**
     * Create report HTML card for display on dashboard
     */
    createReportCard() {
        const summary = this.getWeeklySummary();
        const card = document.createElement('div');
        card.className = 'report-summary-card card-premium';
        card.innerHTML = `
            <div class="report-card-header">
                <h3>📊 Weekly Report</h3>
                <span class="week-badge">Week ${summary.weekNumber}</span>
            </div>
            <div class="report-card-stats">
                <div class="stat-line">
                    <span>💪 Workouts:</span>
                    <strong>${summary.totalWorkouts}/7 completed</strong>
                </div>
                <div class="stat-line">
                    <span>🥗 Meals Logged:</span>
                    <strong>${summary.totalMealsLogged} meals</strong>
                </div>
                <div class="stat-line">
                    <span>🔥 Avg Daily Calories:</span>
                    <strong>${summary.avgCaloriesPerDay.toFixed(0)} cal</strong>
                </div>
                <div class="stat-line">
                    <span>📈 Diet Compliance:</span>
                    <strong>${summary.dietComplianceRate.toFixed(0)}%</strong>
                </div>
            </div>
            <div class="report-card-actions">
                <button class="btn-modern btn-primary-modern" onclick="window.reportsGenerator.displayReport()">
                    👁️ View Full Report
                </button>
                <button class="btn-modern btn-secondary-modern" onclick="window.reportsGenerator.downloadReportAsHTML()">
                    ⬇️ Download Report
                </button>
            </div>
        `;
        return card;
    }
}

// Initialize globally when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.reportsGenerator = new ReportsGenerator();
    });
} else {
    window.reportsGenerator = new ReportsGenerator();
}
