"""
Script pelatihan model Random Forest untuk prediksi stroke.

Jalankan sekali:
    cd backend/ml
    python3 train_model.py

Membutuhkan: data/healthcare-dataset-stroke-data.csv (unduh dari Kaggle)
Menghasilkan: model.joblib, preprocessor.joblib, shap_explainer.joblib
"""

import os
import sys
import pandas as pd
import numpy as np
import joblib

from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split, StratifiedKFold, cross_val_score
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.metrics import (classification_report, roc_auc_score,
                              confusion_matrix, f1_score)
import shap

# ─── Konfigurasi ─────────────────────────────────────────────────────────────
DATA_PATH = os.path.join(os.path.dirname(__file__), 'data',
                         'healthcare-dataset-stroke-data.csv')
MODEL_OUT        = os.path.join(os.path.dirname(__file__), 'model.joblib')
PREPROCESSOR_OUT = os.path.join(os.path.dirname(__file__), 'preprocessor.joblib')
EXPLAINER_OUT    = os.path.join(os.path.dirname(__file__), 'shap_explainer.joblib')

NUMERIC_FEATURES    = ['age', 'avg_glucose_level', 'bmi']
CATEGORICAL_FEATURES = ['gender', 'ever_married', 'work_type',
                        'Residence_type', 'smoking_status']
BINARY_FEATURES     = ['hypertension', 'heart_disease']
TARGET              = 'stroke'

RANDOM_STATE = 42


def load_and_clean(path: str) -> pd.DataFrame:
    df = pd.read_csv(path)
    print(f"✅ Dataset dimuat: {df.shape[0]} baris, {df.shape[1]} kolom")

    # Hapus 'id' dan baris dengan gender 'Other'
    df = df.drop(columns=['id'], errors='ignore')
    df = df[df['gender'] != 'Other'].reset_index(drop=True)

    print(f"   Distribusi stroke: {df[TARGET].value_counts().to_dict()}")
    return df


def build_preprocessor():
    numeric_transformer = Pipeline([
        ('imputer', SimpleImputer(strategy='median')),
        ('scaler',  StandardScaler()),
    ])
    categorical_transformer = Pipeline([
        ('imputer', SimpleImputer(strategy='most_frequent')),
        ('onehot',  OneHotEncoder(handle_unknown='ignore', sparse_output=False)),
    ])
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', numeric_transformer,    NUMERIC_FEATURES),
            ('cat', categorical_transformer, CATEGORICAL_FEATURES),
            ('bin', 'passthrough',          BINARY_FEATURES),
        ],
        remainder='drop'
    )
    return preprocessor


def train():
    # 1. Load & clean
    if not os.path.exists(DATA_PATH):
        print(f"❌ Dataset tidak ditemukan di: {DATA_PATH}")
        print("   Unduh dari: https://www.kaggle.com/datasets/fedesoriano/stroke-prediction-dataset")
        sys.exit(1)

    df = load_and_clean(DATA_PATH)
    X = df.drop(columns=[TARGET])
    y = df[TARGET]

    # 2. Train/test split (stratified)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=RANDOM_STATE, stratify=y
    )
    print(f"\n📊 Split: {len(X_train)} train, {len(X_test)} test")

    # 3. Preprocessing
    preprocessor = build_preprocessor()
    X_train_proc = preprocessor.fit_transform(X_train)
    X_test_proc  = preprocessor.transform(X_test)

    # 4. SMOTE untuk menangani class imbalance
    try:
        from imblearn.over_sampling import SMOTE
        smote = SMOTE(random_state=RANDOM_STATE)
        X_train_res, y_train_res = smote.fit_resample(X_train_proc, y_train)
        print(f"   Setelah SMOTE: {pd.Series(y_train_res).value_counts().to_dict()}")
    except ImportError:
        print("⚠️  imbalanced-learn tidak terinstall, lanjut tanpa SMOTE")
        X_train_res, y_train_res = X_train_proc, y_train

    # 5. Train Random Forest
    print("\n🌳 Melatih Random Forest...")
    rf = RandomForestClassifier(
        n_estimators=200,
        max_depth=10,
        min_samples_split=5,
        min_samples_leaf=2,
        class_weight='balanced',
        random_state=RANDOM_STATE,
        n_jobs=-1,
    )
    rf.fit(X_train_res, y_train_res)

    # 6. Evaluasi
    y_pred  = rf.predict(X_test_proc)
    y_proba = rf.predict_proba(X_test_proc)[:, 1]
    roc_auc = roc_auc_score(y_test, y_proba)
    print(f"\n📈 Evaluasi pada data uji:")
    print(classification_report(y_test, y_pred, target_names=['Tidak Stroke', 'Stroke']))
    print(f"   ROC-AUC: {roc_auc:.4f}")
    print(f"   Confusion Matrix:\n{confusion_matrix(y_test, y_pred)}")

    # 7. Cross-validation
    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=RANDOM_STATE)
    cv_scores = cross_val_score(rf, X_train_res, y_train_res,
                                cv=cv, scoring='roc_auc', n_jobs=-1)
    print(f"\n   CV ROC-AUC: {cv_scores.mean():.4f} ± {cv_scores.std():.4f}")

    # 8. Simpan model & preprocessor
    joblib.dump(rf,           MODEL_OUT)
    joblib.dump(preprocessor, PREPROCESSOR_OUT)
    print(f"\n💾 Model disimpan:        {MODEL_OUT}")
    print(f"   Preprocessor disimpan: {PREPROCESSOR_OUT}")

    # 9. SHAP Explainer
    print("\n🔍 Membuat SHAP explainer (mungkin butuh beberapa detik)...")
    explainer = shap.TreeExplainer(rf)
    joblib.dump(explainer, EXPLAINER_OUT)
    print(f"   SHAP explainer disimpan: {EXPLAINER_OUT}")

    # 10. Feature names setelah OneHotEncoding
    cat_names = list(preprocessor.named_transformers_['cat']
                     .named_steps['onehot']
                     .get_feature_names_out(CATEGORICAL_FEATURES))
    all_feature_names = NUMERIC_FEATURES + cat_names + BINARY_FEATURES
    joblib.dump(all_feature_names,
                os.path.join(os.path.dirname(__file__), 'feature_names.joblib'))
    print(f"   Feature names disimpan.")

    print("\n✅ Pelatihan selesai!")


if __name__ == '__main__':
    train()
