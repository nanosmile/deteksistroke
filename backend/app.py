"""
Backend utama: Platform Deteksi Dini Stroke
Flask REST API
"""
from flask import Flask
from flask_cors import CORS
from config import Config
from database import db

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # CORS: izinkan frontend Next.js
    CORS(app,
         origins=[app.config['FRONTEND_URL'], 'http://localhost:3000'],
         supports_credentials=True)

    # Inisialisasi DB dengan app
    db.init_app(app)

    with app.app_context():
        from models.user import User          # noqa: F401
        from models.screening import Screening  # noqa: F401
        db.create_all()

    from routes.auth import auth_bp
    from routes.predict import predict_bp
    from routes.screening import screening_bp
    from routes.user import user_bp

    app.register_blueprint(auth_bp,      url_prefix='/api/auth')
    app.register_blueprint(predict_bp,   url_prefix='/api')
    app.register_blueprint(screening_bp, url_prefix='/api')
    app.register_blueprint(user_bp,      url_prefix='/api')

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(host='0.0.0.0', port=5001, debug=True)
