import os
from dotenv import load_dotenv

load_dotenv()

BASE_DIR = os.path.abspath(os.path.dirname(__file__))

class Config:
    # Flask
    SECRET_KEY = os.getenv('FLASK_SECRET_KEY', 'dev-secret-key-stroke-detect')
    DEBUG = os.getenv('FLASK_ENV', 'development') == 'development'

    # Database: MAMP MySQL (menggunakan unix socket untuk koneksi instan & stabil)
    DB_USER = os.getenv('DB_USER', 'root')
    DB_PASSWORD = os.getenv('DB_PASSWORD', 'root')
    DB_NAME = os.getenv('DB_NAME', 'deteksistroke')
    DB_SOCKET = os.getenv('DB_SOCKET', '/Applications/MAMP/tmp/mysql/mysql.sock')

    if os.path.exists(DB_SOCKET):
        SQLALCHEMY_DATABASE_URI = (
            f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}@/{DB_NAME}"
            f"?unix_socket={DB_SOCKET}&charset=utf8mb4"
        )
        print(f"[*] Database: Terhubung ke MAMP MySQL via socket ({DB_SOCKET})")
    else:
        DB_HOST = os.getenv('DB_HOST', '127.0.0.1')
        DB_PORT = os.getenv('DB_PORT', '3310')
        SQLALCHEMY_DATABASE_URI = (
            f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}?charset=utf8mb4"
        )
        print(f"[*] Database: Terhubung ke MAMP MySQL via TCP ({DB_HOST}:{DB_PORT})")

    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # Google OAuth
    GOOGLE_CLIENT_ID = os.getenv('GOOGLE_CLIENT_ID')

    # JWT
    JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'dev-jwt-secret-key')
    JWT_EXPIRY_HOURS = int(os.getenv('JWT_EXPIRY_HOURS', 24))

    # CORS
    FRONTEND_URL = os.getenv('FRONTEND_URL', 'http://localhost:3000')

    # Thresholds risiko
    RISK_LOW_THRESHOLD    = 0.30   # < 30% -> rendah
    RISK_MEDIUM_THRESHOLD = 0.60   # 30-60% -> sedang; > 60% -> tinggi
