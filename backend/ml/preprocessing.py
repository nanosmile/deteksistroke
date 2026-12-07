"""
Preprocessing utilities untuk inferensi (bukan training).
Menerima dict input dari API, mengembalikan DataFrame siap diproses.
"""
import pandas as pd
import numpy as np


# Kolom yang diharapkan model (urutan harus sama dengan saat training)
FEATURE_COLUMNS = [
    'gender', 'age', 'hypertension', 'heart_disease',
    'ever_married', 'work_type', 'Residence_type',
    'avg_glucose_level', 'bmi', 'smoking_status'
]

# Label tampil (Bahasa Indonesia) untuk SHAP explanation
FEATURE_LABELS = {
    'gender':            'Jenis Kelamin',
    'age':               'Usia',
    'hypertension':      'Tekanan Darah Tinggi',
    'heart_disease':     'Penyakit Jantung',
    'ever_married':      'Status Menikah',
    'work_type':         'Jenis Pekerjaan',
    'Residence_type':    'Tempat Tinggal',
    'avg_glucose_level': 'Gula Darah',
    'bmi':               'Indeks Massa Tubuh',
    'smoking_status':    'Kebiasaan Merokok',
}


def build_dataframe(input_data: dict) -> pd.DataFrame:
    """
    Membangun DataFrame satu baris dari dict input API.

    Konversi khusus:
      - bmi dihitung dari height_cm & weight_kg jika tidak disediakan
      - hypertension diturunkan dari systolic_bp & diastolic_bp
      - Residence_type dari residence_type (huruf besar pertama)
    """
    systolic  = int(input_data.get('systolic_bp', 0))
    diastolic = int(input_data.get('diastolic_bp', 0))
    hypertension = 1 if (systolic >= 140 or diastolic >= 90) else 0

    height_cm = float(input_data.get('height_cm', 0))
    weight_kg = float(input_data.get('weight_kg', 0))
    if height_cm > 0:
        bmi = round(weight_kg / ((height_cm / 100) ** 2), 2)
    else:
        bmi = float(input_data.get('bmi', 0))

    # Map work_type dari label Indonesia ke nilai dataset
    work_type_map = {
        'Swasta':         'Private',
        'PNS':            'Govt_job',
        'Wiraswasta':     'Self-employed',
        'Tidak Bekerja':  'Never_worked',
        # Sudah dalam format dataset
        'Private':        'Private',
        'Govt_job':       'Govt_job',
        'Self-employed':  'Self-employed',
        'Never_worked':   'Never_worked',
        'children':       'children',
    }
    work_type_raw = input_data.get('work_type', 'Private')
    work_type = work_type_map.get(work_type_raw, work_type_raw)

    # Map smoking_status dari label Indonesia ke nilai dataset
    smoking_map = {
        'Tidak Pernah':   'never smoked',
        'Dulu Pernah':    'formerly smoked',
        'Masih Merokok':  'smokes',
        'Tidak Tahu':     'Unknown',
        # Sudah dalam format dataset
        'never smoked':   'never smoked',
        'formerly smoked':'formerly smoked',
        'smokes':         'smokes',
        'Unknown':        'Unknown',
    }
    smoking_raw = input_data.get('smoking_status', 'Unknown')
    smoking_status = smoking_map.get(smoking_raw, smoking_raw)

    # Map residence
    residence_map = {
        'Kota':  'Urban',
        'Desa':  'Rural',
        'Urban': 'Urban',
        'Rural': 'Rural',
    }
    residence_raw = input_data.get('residence_type', 'Urban')
    residence_type = residence_map.get(residence_raw, residence_raw)

    # Map gender
    gender_map = {
        'Laki-laki': 'Male',
        'Perempuan': 'Female',
        'Male':      'Male',
        'Female':    'Female',
    }
    gender_raw = input_data.get('gender', 'Male')
    gender = gender_map.get(gender_raw, gender_raw)

    # Map ever_married
    married_map = {
        'Sudah': 'Yes',
        'Belum': 'No',
        'Yes':   'Yes',
        'No':    'No',
    }
    married_raw = input_data.get('ever_married', 'No')
    ever_married = married_map.get(married_raw, married_raw)

    row = {
        'gender':            gender,
        'age':               float(input_data.get('age', 0)),
        'hypertension':      hypertension,
        'heart_disease':     int(input_data.get('heart_disease', 0)),
        'ever_married':      ever_married,
        'work_type':         work_type,
        'Residence_type':    residence_type,
        'avg_glucose_level': float(input_data.get('avg_glucose_level', 0)),
        'bmi':               bmi,
        'smoking_status':    smoking_status,
    }

    return pd.DataFrame([row]), {
        'hypertension': hypertension,
        'bmi': bmi,
        'systolic_bp': systolic,
        'diastolic_bp': diastolic,
    }
