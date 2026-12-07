"""
Route prediksi risiko stroke.
POST /api/predict
"""
import os
import joblib
import numpy as np
from functools import wraps
from flask import Blueprint, request, jsonify, current_app
import jwt
from database import db
from models.user import User
from models.screening import Screening

predict_bp = Blueprint('predict', __name__)

ML_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'ml')
_model        = None
_preprocessor = None


def _load_model():
    global _model, _preprocessor
    if _model is None:
        model_path = os.path.join(ML_DIR, 'model.joblib')
        prep_path  = os.path.join(ML_DIR, 'preprocessor.joblib')
        if not os.path.exists(model_path):
            raise FileNotFoundError(
                "model.joblib tidak ditemukan. "
                "Jalankan: cd backend/ml && python3 train_model.py"
            )
        _model        = joblib.load(model_path)
        _preprocessor = joblib.load(prep_path)
    return _model, _preprocessor


def _get_current_user():
    """Ekstrak dan verifikasi JWT dari header Authorization."""
    auth_header = request.headers.get('Authorization', '')
    if not auth_header.startswith('Bearer '):
        return None, 'Token tidak ditemukan'
    token = auth_header.split(' ', 1)[1]
    try:
        payload = jwt.decode(token,
                             current_app.config['JWT_SECRET_KEY'],
                             algorithms=['HS256'])
        user_id = int(payload['sub'])
        user = User.query.get(user_id)
        if not user:
            return None, 'Pengguna tidak ditemukan'
        return user, None
    except jwt.ExpiredSignatureError:
        return None, 'Token kadaluarsa, silakan login kembali'
    except jwt.InvalidTokenError:
        return None, 'Token tidak valid'


REQUIRED_FIELDS = [
    'gender', 'age', 'systolic_bp', 'diastolic_bp',
    'heart_disease', 'ever_married', 'work_type',
    'residence_type', 'avg_glucose_level',
    'height_cm', 'weight_kg', 'smoking_status',
]


@predict_bp.route('/predict', methods=['POST'])
def predict():
    """
    Endpoint prediksi risiko stroke.

    Request JSON:
        gender, age, systolic_bp, diastolic_bp,
        heart_disease, ever_married, work_type, residence_type,
        avg_glucose_level, height_cm, weight_kg, smoking_status,
        [is_family_mode, patient_name]

    Response JSON:
        risk_probability, risk_level, shap_top, recommendations,
        derived (hypertension, bmi, bp_label, bmi_category),
        screening_id
    """
    user, err = _get_current_user()
    if err:
        return jsonify({'error': err}), 401

    data = request.get_json(silent=True) or {}

    # Validasi field wajib
    missing = [f for f in REQUIRED_FIELDS if f not in data or data[f] == '']
    if missing:
        return jsonify({'error': f'Field wajib belum diisi: {", ".join(missing)}'}), 400

    # ─── Hitung derived fields ───────────────────────────────────────────────
    systolic  = int(data['systolic_bp'])
    diastolic = int(data['diastolic_bp'])
    hypertension = 1 if (systolic >= 140 or diastolic >= 90) else 0

    height_cm = float(data['height_cm'])
    weight_kg = float(data['weight_kg'])
    bmi = round(weight_kg / ((height_cm / 100) ** 2), 2)

    # ─── Build input DataFrame ───────────────────────────────────────────────
    from ml.preprocessing import build_dataframe
    df_input, derived = build_dataframe(data)

    # ─── Inferensi model ─────────────────────────────────────────────────────
    try:
        model, preprocessor = _load_model()
    except FileNotFoundError as e:
        return jsonify({'error': str(e)}), 503

    X_proc = preprocessor.transform(df_input)
    prob   = float(model.predict_proba(X_proc)[0, 1])
    prob_pct = round(prob * 100, 1)

    # ─── Stratifikasi risiko ─────────────────────────────────────────────────
    from utils.helpers import classify_risk, bmi_category, bp_label, build_recommendations
    risk_level = classify_risk(prob)

    # ─── SHAP ────────────────────────────────────────────────────────────────
    try:
        from ml.shap_explainer import compute_shap
        shap_top = compute_shap(X_proc, top_n=5)
    except Exception as e:
        shap_top = []

    # ─── Rekomendasi ─────────────────────────────────────────────────────────
    input_for_recs = dict(data)
    input_for_recs['hypertension'] = hypertension
    input_for_recs['bmi']          = bmi
    recommendations = build_recommendations(risk_level, shap_top, input_for_recs)

    # ─── Simpan ke database ──────────────────────────────────────────────────
    # Map label Indonesia → nilai dataset untuk disimpan
    from ml.preprocessing import build_dataframe as _bd
    _, _ = _bd(data)   # pastikan mapping sudah dijalankan

    smoking_map = {
        'Tidak Pernah': 'never smoked',
        'Dulu Pernah':  'formerly smoked',
        'Masih Merokok': 'smokes',
        'Tidak Tahu':   'Unknown',
    }
    gender_map = {'Laki-laki': 'Male', 'Perempuan': 'Female'}
    married_map = {'Sudah': 'Yes', 'Belum': 'No'}
    work_map = {
        'Swasta': 'Private', 'PNS': 'Govt_job',
        'Wiraswasta': 'Self-employed', 'Tidak Bekerja': 'Never_worked',
    }
    res_map = {'Kota': 'Urban', 'Desa': 'Rural'}

    screening = Screening(
        user_id           = user.id,
        gender            = gender_map.get(data['gender'], data['gender']),
        age               = float(data['age']),
        systolic_bp       = systolic,
        diastolic_bp      = diastolic,
        hypertension      = hypertension,
        heart_disease     = int(data['heart_disease']),
        ever_married      = married_map.get(data['ever_married'], data['ever_married']),
        work_type         = work_map.get(data['work_type'], data['work_type']),
        residence_type    = res_map.get(data['residence_type'], data['residence_type']),
        avg_glucose_level = float(data['avg_glucose_level']),
        height_cm         = height_cm,
        weight_kg         = weight_kg,
        bmi               = bmi,
        smoking_status    = smoking_map.get(data['smoking_status'], data['smoking_status']),
        is_family_mode    = int(data.get('is_family_mode', 0)),
        patient_name      = data.get('patient_name', None),
        risk_probability  = prob,
        risk_level        = risk_level,
        shap_values       = shap_top,
        recommendations   = recommendations,
    )
    db.session.add(screening)
    db.session.commit()

    return jsonify({
        'screening_id':    screening.id,
        'risk_probability': prob_pct,
        'risk_level':       risk_level,
        'shap_top':         shap_top,
        'recommendations':  recommendations,
        'derived': {
            'hypertension':  bool(hypertension),
            'bmi':           bmi,
            'bmi_category':  bmi_category(bmi),
            'bp_label':      bp_label(systolic, diastolic),
        },
    }), 200
