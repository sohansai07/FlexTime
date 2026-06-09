from flask import Flask
from flask_cors import CORS
from models.database import db
from routes.auth import auth_bp
from routes.slots import slots_bp
from routes.reservations import reservations_bp
from routes.waitlist import waitlist_bp

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///flextime.db'
app.config['SECRET_KEY'] = 'your-secret-key-here'

CORS(app)
db.init_app(app)

# Register blueprints
app.register_blueprint(auth_bp, url_prefix='/auth')
app.register_blueprint(slots_bp, url_prefix='/slots')
app.register_blueprint(reservations_bp, url_prefix='/reservations')
app.register_blueprint(waitlist_bp, url_prefix='/waitlist')

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)
