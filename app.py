#!/usr/bin/env python
import os
import sys

# Add the current directory to the path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app import create_app

if __name__ == '__main__':
    app = create_app()
    print("=" * 60)
    print("FitFuel - Fitness Web Application")
    print("=" * 60)
    print("Starting Flask development server...")
    print("Open your browser and go to: http://localhost:5000")
    print("=" * 60)
    app.run(debug=True, host='0.0.0.0', port=5000)
