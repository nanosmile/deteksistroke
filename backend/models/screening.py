import json
from database import db


class Screening(db.Model):
    __tablename__ = 'screenings'

    id                = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id           = db.Column(db.Integer, db.ForeignKey('users.id', ondelete='CASCADE'), nullable=False)

    # Input klinis
    gender            = db.Column(db.String(10), nullable=False)
    age               = db.Column(db.Float, nullable=False)
    systolic_bp       = db.Column(db.Integer, nullable=False)
    diastolic_bp      = db.Column(db.Integer, nullable=False)
    hypertension      = db.Column(db.SmallInteger, nullable=False)
    heart_disease     = db.Column(db.SmallInteger, nullable=False)
    ever_married      = db.Column(db.String(5), nullable=False)
    work_type         = db.Column(db.String(20), nullable=False)
    residence_type    = db.Column(db.String(10), nullable=False)
    avg_glucose_level = db.Column(db.Float, nullable=False)
    height_cm         = db.Column(db.Float, nullable=False)
    weight_kg         = db.Column(db.Float, nullable=False)
    bmi               = db.Column(db.Float, nullable=False)
    smoking_status    = db.Column(db.String(20), nullable=False)

    # Mode keluarga
    is_family_mode    = db.Column(db.SmallInteger, default=0)
    patient_name      = db.Column(db.String(255), default=None)

    # Hasil prediksi
    risk_probability  = db.Column(db.Float, nullable=False)
    risk_level        = db.Column(db.Enum('rendah', 'sedang', 'tinggi'), nullable=False)
    shap_values       = db.Column(db.JSON, default=None)
    recommendations   = db.Column(db.JSON, default=None)

    created_at        = db.Column(db.TIMESTAMP, server_default=db.func.now())

    def to_dict(self):
        return {
            'id':                self.id,
            'user_id':           self.user_id,
            'gender':            self.gender,
            'age':               self.age,
            'systolic_bp':       self.systolic_bp,
            'diastolic_bp':      self.diastolic_bp,
            'hypertension':      bool(self.hypertension),
            'heart_disease':     bool(self.heart_disease),
            'ever_married':      self.ever_married,
            'work_type':         self.work_type,
            'residence_type':    self.residence_type,
            'avg_glucose_level': self.avg_glucose_level,
            'height_cm':         self.height_cm,
            'weight_kg':         self.weight_kg,
            'bmi':               self.bmi,
            'smoking_status':    self.smoking_status,
            'is_family_mode':    bool(self.is_family_mode),
            'patient_name':      self.patient_name,
            'risk_probability':  self.risk_probability,
            'risk_level':        self.risk_level,
            'shap_values':       self.shap_values,
            'recommendations':   self.recommendations,
            'created_at':        self.created_at.isoformat() if self.created_at else None,
        }
