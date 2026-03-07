/*
 * FitFuel - Workout Generator Module
 * Produces non-repetitive weekly workout plans based on level, BMI and user goal
 * Uses LocalStorage to track used exercises per user and avoid repetition
 */

class WorkoutGenerator {
    constructor() {
        this.storageKey = 'fitfuel_workout_history';
        this.loadHistory();
        this.initLibrary();
    }

    loadHistory() {
        const stored = localStorage.getItem(this.storageKey);
        this.history = stored ? JSON.parse(stored) : {};
    }

    saveHistory() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.history));
    }

    initLibrary() {
        // A compact but varied exercise library
        this.EXERCISES = [
            { id: 'w01', name: 'Bodyweight Squat', levels: ['beginner','intermediate','advanced'], goals: ['gain','maintain','loss'], sets: '3', reps: '12-15', desc: 'Stand feet shoulder-width; squat keeping chest up.' },
            { id: 'w02', name: 'Push-ups', levels: ['beginner','intermediate','advanced'], goals: ['gain','maintain'], sets: '3', reps: '8-15', desc: 'Hands shoulder-width; keep body straight; lower to chest.' },
            { id: 'w03', name: 'Dumbbell Row', levels: ['intermediate','advanced'], goals: ['gain','maintain'], sets: '3', reps: '8-12', desc: 'Pull dumbbell to hip keeping back flat.' },
            { id: 'w04', name: 'Plank', levels: ['beginner','intermediate','advanced'], goals: ['loss','maintain'], sets: '3', reps: '30-60s', desc: 'Keep a straight line from head to heels.' },
            { id: 'w05', name: 'Lunges', levels: ['beginner','intermediate','advanced'], goals: ['gain','loss','maintain'], sets: '3', reps: '10-12', desc: 'Step forward and bend knees to 90°.' },
            { id: 'w06', name: 'Jump Rope', levels: ['beginner','intermediate','advanced'], goals: ['loss','maintain'], sets: '5', reps: '1-2 min', desc: 'Continuous jump at moderate pace.' },
            { id: 'w07', name: 'Deadlift (light)', levels: ['intermediate','advanced'], goals: ['gain','maintain'], sets: '4', reps: '6-8', desc: 'Hinge at hips keeping back neutral.' },
            { id: 'w08', name: 'Cycling (intervals)', levels: ['beginner','intermediate','advanced'], goals: ['loss','maintain'], sets: '5', reps: '30-60s', desc: 'High intensity intervals followed by recovery.' },
            { id: 'w09', name: 'Shoulder Press', levels: ['intermediate','advanced'], goals: ['gain','maintain'], sets: '3', reps: '8-12', desc: 'Press overhead with control.' },
            { id: 'w10', name: 'Glute Bridge', levels: ['beginner','intermediate','advanced'], goals: ['gain','loss','maintain'], sets: '3', reps: '12-20', desc: 'Squeeze glutes at top.' },
            { id: 'w11', name: 'Mountain Climbers', levels: ['beginner','intermediate','advanced'], goals: ['loss','maintain'], sets: '4', reps: '30-45s', desc: 'Drive knees towards chest rapidly.' },
            { id: 'w12', name: 'Bicep Curl', levels: ['beginner','intermediate','advanced'], goals: ['gain','maintain'], sets: '3', reps: '8-12', desc: 'Control tempo and squeeze peak contraction.' }
        ];
    }

    normalizeUser(userId = 'default') {
        return String(userId || 'default');
    }

    selectExercisePool(level, bmi, goal) {
        const g = String(goal || 'maintain').toLowerCase();
        const lvl = String(level || 'beginner').toLowerCase();
        return this.EXERCISES.filter(e => e.levels.includes(lvl) && e.goals.includes(g));
    }

    selectExercise(pool, dayIndex, userId = 'default') {
        if (!pool || pool.length === 0) return null;
        const uid = this.normalizeUser(userId);
        if (!this.history[uid]) this.history[uid] = [];

        // filter unused
        let unused = pool.filter(e => !this.history[uid].includes(e.id));
        if (unused.length === 0) {
            // reset history if exhausted
            this.history[uid] = [];
            unused = pool.slice();
        }

        const selected = unused[Math.floor(Math.random() * unused.length)];
        this.history[uid].push(selected.id);
        if (this.history[uid].length > 40) this.history[uid].shift();
        this.saveHistory();
        return selected;
    }

    /**
     * Clear history for a specific user
     */
    clearHistory(userId = 'default') {
        const uid = this.normalizeUser(userId);
        if (this.history[uid]) {
            delete this.history[uid];
            this.saveHistory();
        }
    }

    generateWeeklyWorkouts(level = 'beginner', bmi = 22, goal = 'maintain', userId = 'default') {
        const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
        const plan = {};
        const pool = this.selectExercisePool(level, bmi, goal);

        for (let i = 0; i < days.length; i++) {
            const day = days[i];
            plan[day] = [];
            // Choose 3 exercises per day (or less if pool small)
            const picks = Math.min(3, pool.length);
            const dayPool = pool.slice();
            for (let p = 0; p < picks; p++) {
                const ex = this.selectExercise(dayPool, i, userId);
                if (ex) {
                    plan[day].push({ id: ex.id, name: ex.name, sets: ex.sets, reps: ex.reps, desc: ex.desc });
                    // remove selected from local dayPool to avoid duplicate in same day
                    const idx = dayPool.findIndex(x => x.id === ex.id);
                    if (idx >= 0) dayPool.splice(idx, 1);
                }
            }
        }

        return { plan, level, goal, generatedAt: new Date().toISOString() };
    }
}

// global instance
const workoutGenerator = new WorkoutGenerator();

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { WorkoutGenerator };
}
