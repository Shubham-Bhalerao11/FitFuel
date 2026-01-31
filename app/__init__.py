from flask import Flask, render_template, request, jsonify, session, redirect, url_for, flash
from functools import wraps
from datetime import datetime, timedelta
import os
from app.models import db, User, DietPlan, WorkoutPlan, PlanProgress, Contact, Admin
from app.utils import generate_diet_plan, generate_workout_plan

def create_app():
    # Get the parent directory (project root)
    basedir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    
    app = Flask(__name__, 
                template_folder=os.path.join(basedir, 'templates'),
                static_folder=os.path.join(basedir, 'static'))
    
    # Configuration
    app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{os.path.join(basedir, "fitfuel.db")}'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['SECRET_KEY'] = 'fitfuel-secret-key-2026'
    
    # Initialize database
    db.init_app(app)
    
    with app.app_context():
        db.create_all()
        init_sample_data()
    
    # ==================== DECORATORS ====================
    
    def login_required(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            if 'user_id' not in session:
                flash('Please log in first', 'warning')
                return redirect(url_for('login'))
            user = User.query.get(session['user_id'])
            if not user:
                session.clear()
                flash('Please log in first', 'warning')
                return redirect(url_for('login'))
            return f(*args, **kwargs)
        return decorated_function
    
    def admin_login_required(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            if 'admin_id' not in session:
                flash('Admin login required', 'warning')
                return redirect(url_for('admin_login'))
            return f(*args, **kwargs)
        return decorated_function
    
    # ==================== PUBLIC ROUTES ====================
    
    @app.route('/')
    def landing():
        return render_template('landing.html')
    
    # ==================== AUTHENTICATION ROUTES ====================
    
    @app.route('/signup', methods=['GET', 'POST'])
    def signup():
        if request.method == 'POST':
            data = request.get_json() if request.is_json else request.form
            
            if User.query.filter_by(email=data.get('email')).first():
                return jsonify({'success': False, 'message': 'Email already exists'}), 400
            
            user = User(
                name=data.get('name'),
                email=data.get('email')
            )
            user.set_password(data.get('password'))
            
            db.session.add(user)
            db.session.commit()
            
            session['user_id'] = user.id
            
            if request.is_json:
                return jsonify({'success': True, 'redirect': url_for('setup_profile')})
            
            flash('Account created successfully!', 'success')
            return redirect(url_for('setup_profile'))
        
        return render_template('signup.html')
    
    @app.route('/login', methods=['GET', 'POST'])
    def login():
        if request.method == 'POST':
            data = request.get_json() if request.is_json else request.form
            
            user = User.query.filter_by(email=data.get('email')).first()
            
            if user and user.check_password(data.get('password')):
                session['user_id'] = user.id
                
                if request.is_json:
                    return jsonify({'success': True, 'redirect': url_for('dashboard')})
                
                flash('Logged in successfully!', 'success')
                return redirect(url_for('dashboard'))
            
            message = 'Invalid email or password'
            if request.is_json:
                return jsonify({'success': False, 'message': message}), 401
            
            flash(message, 'danger')
        
        return render_template('login.html')
    
    @app.route('/logout')
    def logout():
        session.clear()
        flash('Logged out successfully!', 'success')
        return redirect(url_for('landing'))
    
    @app.route('/setup-profile', methods=['GET', 'POST'])
    @login_required
    def setup_profile():
        user = User.query.get(session['user_id'])
        
        if request.method == 'POST':
            data = request.get_json() if request.is_json else request.form
            
            user.age = int(data.get('age', user.age or 0)) if data.get('age') else None
            user.height = float(data.get('height', user.height or 0)) if data.get('height') else None
            user.weight = float(data.get('weight', user.weight or 0)) if data.get('weight') else None
            user.gender = data.get('gender', user.gender)
            user.fitness_level = data.get('fitness_level', 'beginner')
            user.health_conditions = data.get('health_conditions', '')
            
            db.session.commit()
            
            if request.is_json:
                return jsonify({'success': True, 'redirect': url_for('dashboard')})
            
            flash('Profile updated successfully!', 'success')
            return redirect(url_for('dashboard'))
        
        return render_template('setup_profile.html', user=user)
    
    @app.route('/forgot-password', methods=['GET', 'POST'])
    def forgot_password():
        if request.method == 'POST':
            data = request.get_json() if request.is_json else request.form
            email = data.get('email')
            
            user = User.query.filter_by(email=email).first()
            
            if not user:
                if request.is_json:
                    return jsonify({'success': False, 'message': 'Email not found'}), 404
                flash('Email not found', 'danger')
            else:
                # Simulate password reset - in production use actual email service
                reset_token = f"reset_{user.id}_{datetime.utcnow().timestamp()}"
                session['reset_email'] = email
                session['reset_token'] = reset_token
                
                if request.is_json:
                    return jsonify({'success': True, 'message': 'Check your email for reset instructions'})
                
                flash('Password reset instructions sent to your email!', 'success')
                return redirect(url_for('reset_password'))
        
        return render_template('forgot_password.html')
    
    @app.route('/reset-password', methods=['GET', 'POST'])
    def reset_password():
        if 'reset_email' not in session:
            flash('Invalid reset request', 'danger')
            return redirect(url_for('login'))
        
        if request.method == 'POST':
            data = request.get_json() if request.is_json else request.form
            email = session.get('reset_email')
            new_password = data.get('password')
            
            user = User.query.filter_by(email=email).first()
            if user:
                user.set_password(new_password)
                db.session.commit()
                
                session.clear()
                
                if request.is_json:
                    return jsonify({'success': True, 'redirect': url_for('login')})
                
                flash('Password reset successfully! Please log in.', 'success')
                return redirect(url_for('login'))
        
        return render_template('reset_password.html')
    
    # ==================== USER ROUTES ====================
    
    @app.route('/dashboard')
    @login_required
    def dashboard():
        user = User.query.get(session['user_id'])
        active_diet = DietPlan.query.filter_by(user_id=user.id, is_active=True).first()
        active_workout = WorkoutPlan.query.filter_by(user_id=user.id, is_active=True).first()
        
        return render_template('dashboard.html', 
                             user=user,
                             active_diet=active_diet,
                             active_workout=active_workout)
    
    @app.route('/profile', methods=['GET', 'POST'])
    @login_required
    def profile():
        user = User.query.get(session['user_id'])
        
        if request.method == 'POST':
            data = request.get_json() if request.is_json else request.form
            
            if 'name' in data:
                user.name = data.get('name')
            if 'email' in data:
                existing = User.query.filter_by(email=data.get('email')).first()
                if existing and existing.id != user.id:
                    return jsonify({'success': False, 'message': 'Email already in use'}), 400
                user.email = data.get('email')
            
            if 'age' in data:
                user.age = int(data.get('age')) if data.get('age') else None
            if 'height' in data:
                user.height = float(data.get('height')) if data.get('height') else None
            if 'weight' in data:
                user.weight = float(data.get('weight')) if data.get('weight') else None
            if 'gender' in data:
                user.gender = data.get('gender')
            if 'fitness_level' in data:
                user.fitness_level = data.get('fitness_level')
            if 'health_conditions' in data:
                user.health_conditions = data.get('health_conditions')
            
            db.session.commit()
            
            if request.is_json:
                return jsonify({'success': True, 'user': user.to_dict()})
            
            flash('Profile updated successfully!', 'success')
            return redirect(url_for('profile'))
        
        return render_template('profile.html', user=user)
    
    @app.route('/change-password', methods=['POST'])
    @login_required
    def change_password():
        user = User.query.get(session['user_id'])
        data = request.get_json()
        
        if not user.check_password(data.get('current_password')):
            return jsonify({'success': False, 'message': 'Current password is incorrect'}), 401
        
        user.set_password(data.get('new_password'))
        db.session.commit()
        
        return jsonify({'success': True, 'message': 'Password changed successfully'})
    
    # ==================== DIET PLAN ROUTES ====================
    
    @app.route('/diet-plan')
    @login_required
    def diet_plan():
        user = User.query.get(session['user_id'])
        active_plan = DietPlan.query.filter_by(user_id=user.id, is_active=True).first()
        all_plans = DietPlan.query.filter_by(user_id=user.id).all()
        
        return render_template('diet_plan.html', 
                             user=user,
                             active_plan=active_plan,
                             all_plans=all_plans)
    
    @app.route('/api/generate-diet-plan', methods=['POST'])
    @login_required
    def api_generate_diet_plan():
        user = User.query.get(session['user_id'])
        data = request.get_json()
        
        # Deactivate previous plans
        DietPlan.query.filter_by(user_id=user.id, is_active=True).update({'is_active': False})
        
        plan_data = generate_diet_plan(user, data.get('dietary_preference', 'balanced'))
        
        diet_plan = DietPlan(
            user_id=user.id,
            title=f"Weekly Diet Plan - {user.fitness_level.capitalize()}",
            description=f"Personalized {data.get('dietary_preference', 'balanced')} meal plan",
            fitness_level=user.fitness_level,
            dietary_preference=data.get('dietary_preference', 'balanced'),
            daily_calories=plan_data['daily_calories'],
            plan_data=plan_data['days'],
            is_active=True
        )
        
        db.session.add(diet_plan)
        db.session.commit()
        
        return jsonify({'success': True, 'plan': diet_plan.to_dict()})
    
    # ==================== WORKOUT PLAN ROUTES ====================
    
    @app.route('/workout-plan')
    @login_required
    def workout_plan():
        user = User.query.get(session['user_id'])
        active_plan = WorkoutPlan.query.filter_by(user_id=user.id, is_active=True).first()
        all_plans = WorkoutPlan.query.filter_by(user_id=user.id).all()
        
        return render_template('workout_plan.html',
                             user=user,
                             active_plan=active_plan,
                             all_plans=all_plans)
    
    @app.route('/api/generate-workout-plan', methods=['POST'])
    @login_required
    def api_generate_workout_plan():
        user = User.query.get(session['user_id'])
        data = request.get_json()
        
        # Deactivate previous plans
        WorkoutPlan.query.filter_by(user_id=user.id, is_active=True).update({'is_active': False})
        
        plan_data = generate_workout_plan(user, data.get('location', 'home'))
        
        workout_plan = WorkoutPlan(
            user_id=user.id,
            title=f"Weekly Workout Plan - {user.fitness_level.capitalize()}",
            description=f"Personalized {data.get('location', 'home')} workout routine",
            fitness_level=user.fitness_level,
            location=data.get('location', 'home'),
            plan_data=plan_data['days'],
            is_active=True
        )
        
        db.session.add(workout_plan)
        db.session.commit()
        
        return jsonify({'success': True, 'plan': workout_plan.to_dict()})
    
    # ==================== PROGRESS TRACKING ROUTES ====================
    
    @app.route('/progress')
    @login_required
    def progress():
        user = User.query.get(session['user_id'])
        all_diet_plans = DietPlan.query.filter_by(user_id=user.id).all()
        all_workout_plans = WorkoutPlan.query.filter_by(user_id=user.id).all()
        
        return render_template('progress.html',
                             user=user,
                             diet_plans=all_diet_plans,
                             workout_plans=all_workout_plans)
    
    @app.route('/analytics')
    @login_required
    def analytics():
        user = User.query.get(session['user_id'])
        diet_plan = DietPlan.query.filter_by(user_id=user.id).first()
        workout_plan = WorkoutPlan.query.filter_by(user_id=user.id).first()
        
        return render_template('analytics.html',
                             user=user,
                             diet_plan=diet_plan,
                             workout_plan=workout_plan)
    
    @app.route('/api/mark-progress', methods=['POST'])
    @login_required
    def mark_progress():
        user = User.query.get(session['user_id'])
        data = request.get_json()
        
        progress = PlanProgress.query.filter_by(
            user_id=user.id,
            plan_type=data.get('plan_type'),
            plan_id=data.get('plan_id'),
            day=data.get('day')
        ).first()
        
        if not progress:
            progress = PlanProgress(
                user_id=user.id,
                plan_type=data.get('plan_type'),
                plan_id=data.get('plan_id'),
                day=data.get('day')
            )
            db.session.add(progress)
        
        progress.completed = data.get('completed', False)
        progress.notes = data.get('notes', '')
        
        db.session.commit()
        
        return jsonify({'success': True, 'message': 'Progress updated'})
    
    @app.route('/api/analytics-data')
    @login_required
    def analytics_data():
        user = User.query.get(session['user_id'])
        
        # Get all progress for this user
        all_progress = PlanProgress.query.filter_by(user_id=user.id).all()
        
        # Calculate stats
        total_completed = len([p for p in all_progress if p.completed])
        total_workouts = len([p for p in all_progress if p.plan_type == 'workout' and p.completed])
        total_diets = len([p for p in all_progress if p.plan_type == 'diet' and p.completed])
        
        # Calculate streak (consecutive days)
        from datetime import datetime, timedelta
        completed_dates = set()
        for p in all_progress:
            if p.completed and p.date_marked:
                completed_dates.add(p.date_marked.date())
        
        streak = 0
        current_date = datetime.now().date()
        while current_date in completed_dates:
            streak += 1
            current_date -= timedelta(days=1)
        
        # Weekly data (last 7 days)
        weekly_data = [0] * 7
        days_labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        
        for i in range(7):
            check_date = (datetime.now() - timedelta(days=6-i)).date()
            count = len([p for p in all_progress if p.completed and p.date_marked and p.date_marked.date() == check_date])
            weekly_data[i] = count
        
        return jsonify({
            'total_workouts': total_workouts,
            'total_diets': total_diets,
            'total_completed': total_completed,
            'streak': streak,
            'weekly_data': weekly_data,
            'days_labels': days_labels
        })
    
    # ==================== CONTACT/SUPPORT ROUTES ====================
    
    @app.route('/contact', methods=['GET', 'POST'])
    def contact():
        if request.method == 'POST':
            data = request.get_json() if request.is_json else request.form
            
            contact = Contact(
                name=data.get('name'),
                email=data.get('email'),
                subject=data.get('subject'),
                message=data.get('message')
            )
            
            db.session.add(contact)
            db.session.commit()
            
            if request.is_json:
                return jsonify({'success': True, 'message': 'Message sent successfully'})
            
            flash('Your message has been sent successfully!', 'success')
            return redirect(url_for('contact'))
        
        return render_template('contact.html')
    
    @app.route('/faq')
    def faq():
        return render_template('faq.html')
    
    # ==================== ADMIN ROUTES ====================
    
    @app.route('/admin/login', methods=['GET', 'POST'])
    def admin_login():
        if request.method == 'POST':
            data = request.get_json() if request.is_json else request.form
            
            admin = Admin.query.filter_by(username=data.get('username')).first()
            
            if admin and admin.check_password(data.get('password')):
                session['admin_id'] = admin.id
                
                if request.is_json:
                    return jsonify({'success': True, 'redirect': url_for('admin_dashboard')})
                
                flash('Admin logged in successfully!', 'success')
                return redirect(url_for('admin_dashboard'))
            
            message = 'Invalid username or password'
            if request.is_json:
                return jsonify({'success': False, 'message': message}), 401
            
            flash(message, 'danger')
        
        return render_template('admin_login.html')
    
    @app.route('/admin/logout')
    def admin_logout():
        session.clear()
        flash('Admin logged out successfully!', 'success')
        return redirect(url_for('admin_login'))
    
    @app.route('/admin/dashboard')
    @admin_login_required
    def admin_dashboard():
        users = User.query.all()
        diet_plans = DietPlan.query.all()
        workout_plans = WorkoutPlan.query.all()
        contacts = Contact.query.all()
        
        stats = {
            'total_users': len(users),
            'total_diet_plans': len(diet_plans),
            'total_workout_plans': len(workout_plans),
            'total_messages': len(contacts),
            'unread_messages': len([c for c in contacts if c.status == 'new'])
        }
        
        return render_template('admin_dashboard.html',
                             users=users,
                             diet_plans=diet_plans,
                             workout_plans=workout_plans,
                             contacts=contacts,
                             stats=stats)
    
    @app.route('/admin/users')
    @admin_login_required
    def admin_users():
        users = User.query.all()
        return render_template('admin_users.html', users=users)
    
    @app.route('/admin/users/<int:user_id>')
    @admin_login_required
    def admin_user_details(user_id):
        user = User.query.get_or_404(user_id)
        diet_plans = DietPlan.query.filter_by(user_id=user_id).all()
        workout_plans = WorkoutPlan.query.filter_by(user_id=user_id).all()
        
        return render_template('admin_user_details.html',
                             user=user,
                             diet_plans=diet_plans,
                             workout_plans=workout_plans)
    
    @app.route('/admin/diet-plans', methods=['GET', 'POST'])
    @admin_login_required
    def admin_diet_plans():
        if request.method == 'POST':
            data = request.get_json()
            
            if data.get('action') == 'delete':
                plan = DietPlan.query.get(data.get('plan_id'))
                if plan:
                    db.session.delete(plan)
                    db.session.commit()
                    return jsonify({'success': True})
            
            elif data.get('action') == 'toggle':
                plan = DietPlan.query.get(data.get('plan_id'))
                if plan:
                    plan.is_active = data.get('is_active', True)
                    db.session.commit()
                    return jsonify({'success': True})
        
        plans = DietPlan.query.all()
        return render_template('admin_diet_plans.html', plans=plans)
    
    @app.route('/admin/workout-plans', methods=['GET', 'POST'])
    @admin_login_required
    def admin_workout_plans():
        if request.method == 'POST':
            data = request.get_json()
            
            if data.get('action') == 'delete':
                plan = WorkoutPlan.query.get(data.get('plan_id'))
                if plan:
                    db.session.delete(plan)
                    db.session.commit()
                    return jsonify({'success': True})
            
            elif data.get('action') == 'toggle':
                plan = WorkoutPlan.query.get(data.get('plan_id'))
                if plan:
                    plan.is_active = data.get('is_active', True)
                    db.session.commit()
                    return jsonify({'success': True})
        
        plans = WorkoutPlan.query.all()
        return render_template('admin_workout_plans.html', plans=plans)
    
    @app.route('/admin/messages', methods=['GET', 'POST'])
    @admin_login_required
    def admin_messages():
        if request.method == 'POST':
            data = request.get_json()
            
            if data.get('action') == 'mark_read':
                contact = Contact.query.get(data.get('message_id'))
                if contact:
                    contact.status = 'read'
                    db.session.commit()
                    return jsonify({'success': True})
            
            elif data.get('action') == 'delete':
                contact = Contact.query.get(data.get('message_id'))
                if contact:
                    db.session.delete(contact)
                    db.session.commit()
                    return jsonify({'success': True})
        
        messages = Contact.query.order_by(Contact.created_at.desc()).all()
        return render_template('admin_messages.html', messages=messages)
    
    # ==================== ERROR HANDLERS ====================
    
    @app.errorhandler(404)
    def not_found(error):
        return render_template('404.html'), 404
    
    @app.errorhandler(500)
    def server_error(error):
        return render_template('500.html'), 500
    
    return app


def init_sample_data():
    """Initialize sample admin user if none exists"""
    if Admin.query.first() is None:
        admin = Admin(
            username='admin',
            email='admin@fitfuel.com'
        )
        admin.set_password('admin123')
        db.session.add(admin)
        db.session.commit()
