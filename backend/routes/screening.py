"""
Route riwayat skrining.
"""
from flask import Blueprint, jsonify
from models.screening import Screening
from routes.predict import _get_current_user

screening_bp = Blueprint('screening', __name__)


@screening_bp.route('/screenings', methods=['GET'])
def list_screenings():
    """Daftar skrining milik user, terbaru lebih dulu."""
    user, err = _get_current_user()
    if err:
        return jsonify({'error': err}), 401

    screenings = (Screening.query
                  .filter_by(user_id=user.id)
                  .order_by(Screening.created_at.desc())
                  .all())
    return jsonify({'screenings': [s.to_dict() for s in screenings]}), 200


@screening_bp.route('/screenings/<int:sid>', methods=['GET'])
def get_screening(sid):
    """Detail satu skrining."""
    user, err = _get_current_user()
    if err:
        return jsonify({'error': err}), 401

    s = Screening.query.filter_by(id=sid, user_id=user.id).first()
    if not s:
        return jsonify({'error': 'Skrining tidak ditemukan'}), 404
    return jsonify({'screening': s.to_dict()}), 200
