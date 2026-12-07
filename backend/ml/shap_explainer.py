"""
Modul SHAP: hitung dan format nilai SHAP untuk satu prediksi.
"""
import os
import joblib
import numpy as np
from ml.preprocessing import FEATURE_LABELS

ML_DIR = os.path.dirname(os.path.abspath(__file__))
_explainer     = None
_feature_names = None


def _load_explainer():
    global _explainer, _feature_names
    if _explainer is None:
        exp_path   = os.path.join(ML_DIR, 'shap_explainer.joblib')
        fname_path = os.path.join(ML_DIR, 'feature_names.joblib')
        _explainer     = joblib.load(exp_path)
        _feature_names = joblib.load(fname_path)
    return _explainer, _feature_names


def compute_shap(X_processed: np.ndarray, top_n: int = 5) -> list:
    """
    Hitung SHAP values untuk satu instance.
    Kembalikan top_n fitur paling berpengaruh.

    Returns:
        list of dict: [{'feature': str, 'label': str, 'shap_value': float, 'direction': str}]
    """
    explainer, feature_names = _load_explainer()

    shap_values = explainer.shap_values(X_processed)

    # shap_values untuk binary classification pada TreeExplainer bisa berupa:
    # 1. list of 2 arrays, masing-masing (n_samples, n_features)
    # 2. ndarray dengan shape (n_samples, n_features, n_classes)
    # 3. ndarray dengan shape (n_samples, n_features)
    if isinstance(shap_values, list):
        # Ambil kelas 1 (stroke)
        sv = shap_values[1][0]
    elif isinstance(shap_values, np.ndarray):
        if shap_values.ndim == 3:
            # shape: (1, n_features, 2) -> ambil sampel 0, kelas 1
            sv = shap_values[0, :, 1]
        elif shap_values.ndim == 2:
            sv = shap_values[0]
        else:
            sv = shap_values
    else:
        sv = np.array(shap_values)

    # Pastikan sv adalah 1D array of floats
    sv = np.array(sv, dtype=float).flatten()

    # Pasangkan nama fitur dengan nilai SHAP
    pairs = list(zip(feature_names, sv))

    # Kelompokkan fitur OHE ke induk aslinya
    aggregated = {}
    for feat, val in pairs:
        parent = None
        for orig in FEATURE_LABELS.keys():
            if feat == orig or feat.startswith(orig + '_'):
                parent = orig
                break
        key = parent if parent else feat
        aggregated[key] = aggregated.get(key, 0.0) + float(val)

    # Urutkan berdasarkan nilai absolut
    sorted_feats = sorted(aggregated.items(),
                          key=lambda x: abs(x[1]), reverse=True)[:top_n]

    result = []
    for feat, val in sorted_feats:
        result.append({
            'feature':    feat,
            'label':      FEATURE_LABELS.get(feat, feat),
            'shap_value': round(float(val), 4),
            'direction':  'meningkatkan risiko' if val > 0 else 'menurunkan risiko',
        })

    return result
