"""
Route profil pengguna.
"""
from flask import Blueprint, request, jsonify
from database import db
from models.user import User
from routes.predict import _get_current_user

user_bp = Blueprint('user', __name__)


@user_bp.route('/user/profile', methods=['PUT'])
def update_profile():
    """Update nama dan no WhatsApp (wajib diisi pengguna baru)."""
    user, err = _get_current_user()
    if err:
        return jsonify({'error': err}), 401

    data = request.get_json(silent=True) or {}
    nama        = data.get('nama', '').strip()
    no_whatsapp = data.get('no_whatsapp', '').strip()

    if not nama:
        return jsonify({'error': 'Nama tidak boleh kosong'}), 400
    if not no_whatsapp:
        return jsonify({'error': 'No. WhatsApp tidak boleh kosong'}), 400

    user.nama              = nama
    user.no_whatsapp       = no_whatsapp
    user.profile_completed = 1
    db.session.commit()

    return jsonify({'message': 'Profil berhasil disimpan', 'user': user.to_dict()}), 200
