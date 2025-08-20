from flask import render_template
from app import app

@app.route('/')
@app.route('/index')
def index():
    return render_template('index.html', title='Kaya Palm')

@app.route('/founder')
def founder():
    return render_template('founder.html', title='Founder')
