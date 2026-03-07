from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime, timedelta
import json

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    age = db.Column(db.Integer)
    height = db.Column(db.Float)  # in cm
    weight = db.Column(db.Float)  # in kg
    gender = db.Column(db.String(20))
    health_conditions = db.Column(db.Text)  # comma-separated or JSON
    fitness_level = db.Column(db.String(20), default='beginner')  # beginner, intermediate, advanced

    # habit tracking fields
    habit_goal = db.Column(db.String(50))  # lose weight, gain muscle, maintain fitness
    last_habit_date = db.Column(db.Date)    # date of last check-in
    current_streak = db.Column(db.Integer, default=0)
    habit_badges = db.Column(db.JSON, default=list)  # list of badge names

    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    diet_plans = db.relationship('DietPlan', backref='user', lazy=True, cascade='all, delete-orphan')
    workout_plans = db.relationship('WorkoutPlan', backref='user', lazy=True, cascade='all, delete-orphan')
    plan_progress = db.relationship('PlanProgress', backref='user', lazy=True, cascade='all, delete-orphan')
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)
    
    def get_bmi(self):
        if self.height and self.weight:
            height_m = self.height / 100
            return round(self.weight / (height_m ** 2), 2)
        return None

    # habit helper methods
    def update_badges(self):
        badges = self.habit_badges or []
        if self.current_streak >= 7 and '7-day streak' not in badges:
            badges.append('7-day streak')
        if self.current_streak >= 30 and '30-day streak' not in badges:
            badges.append('30-day streak')
        if self.current_streak >= 100 and '100-day streak' not in badges:
            badges.append('100-day streak')
        self.habit_badges = badges

    def check_in(self):
        today = datetime.utcnow().date()
        if self.last_habit_date == today:
            return False
        yesterday = today - timedelta(days=1)
        if self.last_habit_date == yesterday:
            self.current_streak = (self.current_streak or 0) + 1
        else:
            self.current_streak = 1
        self.last_habit_date = today
        self.update_badges()
        return True
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'age': self.age,
            'height': self.height,
            'weight': self.weight,
            'gender': self.gender,
            'fitness_level': self.fitness_level,
            'bmi': self.get_bmi()
        }


class DietPlan(db.Model):
    __tablename__ = 'diet_plans'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    fitness_level = db.Column(db.String(20))  # beginner, intermediate, advanced
    dietary_preference = db.Column(db.String(50), default='balanced')  # balanced, vegetarian, vegan, keto
    daily_calories = db.Column(db.Integer)
    plan_data = db.Column(db.JSON)  # Stores the 7-day meal plan as JSON
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'fitness_level': self.fitness_level,
            'dietary_preference': self.dietary_preference,
            'daily_calories': self.daily_calories,
            'plan_data': self.plan_data,
            'created_at': self.created_at.isoformat()
        }


class WorkoutPlan(db.Model):
    __tablename__ = 'workout_plans'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    fitness_level = db.Column(db.String(20))  # beginner, intermediate, advanced
    location = db.Column(db.String(20), default='home')  # home, gym
    duration_weeks = db.Column(db.Integer, default=4)
    plan_data = db.Column(db.JSON)  # Stores the 7-day workout plan as JSON
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'fitness_level': self.fitness_level,
            'location': self.location,
            'duration_weeks': self.duration_weeks,
            'plan_data': self.plan_data,
            'created_at': self.created_at.isoformat()
        }


class PlanProgress(db.Model):
    __tablename__ = 'plan_progress'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    plan_type = db.Column(db.String(20), nullable=False)  # diet, workout
    plan_id = db.Column(db.Integer)  # Foreign key to diet or workout plan
    day = db.Column(db.Integer, default=1)  # Day number in plan
    completed = db.Column(db.Boolean, default=False)
    notes = db.Column(db.Text)
    date_marked = db.Column(db.DateTime, default=datetime.utcnow)  # When the progress was marked
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class Contact(db.Model):
    __tablename__ = 'contacts'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    subject = db.Column(db.String(200), nullable=False)
    message = db.Column(db.Text, nullable=False)
    status = db.Column(db.String(20), default='new')  # new, read, resolved
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'subject': self.subject,
            'message': self.message,
            'status': self.status,
            'created_at': self.created_at.isoformat()
        }


class Admin(db.Model):
    __tablename__ = 'admins'
    
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)
