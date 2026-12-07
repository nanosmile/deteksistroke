"""
Route autentikasi Google OAuth.
Alur:
  1. Frontend mendapatkan ID token dari Google via NextAuth
  2. Frontend POST ke /api/auth/google dengan {id_token}
  3. Backend verifikasi token → buat/ambil user → kembalikan JWT
"""
import os
import datetime
import jwt
from flask import Blueprint, request, jsonify, current_app
from google.oauth2 import id_token
from google.auth.transport import requests as grequests
from database import db
from models.user import User

auth_bp = Blueprint('auth', __name__)


def _make_jwt(user_id: int) -> str:
    expiry = datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(
        hours=current_app.config['JWT_EXPIRY_HOURS']
    )
    payload = {'sub': str(user_id), 'exp': expiry}
    return jwt.encode(payload,
                      current_app.config['JWT_SECRET_KEY'],
                      algorithm='HS256')


@auth_bp.route('/google', methods=['POST'])
def google_login():
    """Verifikasi Google ID token dan return JWT sesi."""
    data = request.get_json(silent=True) or {}
    id_token_str = data.get('id_token')
    if not id_token_str:
        return jsonify({'error': 'id_token diperlukan'}), 400

    try:
        client_id = current_app.config['GOOGLE_CLIENT_ID']
        idinfo = id_token.verify_oauth2_token(
            id_token_str,
            grequests.Request(),
            client_id
        )
    except ValueError as e:
        return jsonify({'error': f'Token tidak valid: {str(e)}'}), 401

    google_id  = idinfo['sub']
    email      = idinfo.get('email', '')
    name       = idinfo.get('name', '')
    photo_url  = idinfo.get('picture', '')

    # Cari atau buat user
    user = User.query.filter_by(google_id=google_id).first()
    if not user:
        user = User(
            google_id=google_id,
            email=email,
            nama=name,
            photo_url=photo_url,
            profile_completed=0,
        )
        db.session.add(user)
        db.session.commit()

    token = _make_jwt(user.id)
    return jsonify({
        'token':             token,
        'user':              user.to_dict(),
        'profile_completed': bool(user.profile_completed),
    }), 200


@auth_bp.route('/me', methods=['GET'])
def me():
    """Ambil profil user dari JWT."""
    from routes.predict import _get_current_user
    user, err = _get_current_user()
    if err:
        return jsonify({'error': err}), 401
    return jsonify({'user': user.to_dict()}), 200
