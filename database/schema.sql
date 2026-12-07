-- =====================================================
-- Platform Deteksi Dini Stroke
-- Database Schema
-- =====================================================

CREATE DATABASE IF NOT EXISTS deteksistroke
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE deteksistroke;

-- ===========================
-- Tabel Pengguna
-- ===========================
CREATE TABLE IF NOT EXISTS users (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    google_id       VARCHAR(255) UNIQUE NOT NULL,
    email           VARCHAR(255) NOT NULL,
    nama            VARCHAR(255) DEFAULT NULL,
    no_whatsapp     VARCHAR(20)  DEFAULT NULL,
    photo_url       TEXT         DEFAULT NULL,
    profile_completed TINYINT(1) DEFAULT 0,
    created_at      TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ===========================
-- Tabel Riwayat Skrining
-- ===========================
CREATE TABLE IF NOT EXISTS screenings (
    id                  INT AUTO_INCREMENT PRIMARY KEY,
    user_id             INT          NOT NULL,

    -- Input klinis (dari form)
    gender              VARCHAR(10)  NOT NULL COMMENT 'Male / Female',
    age                 FLOAT        NOT NULL,
    -- Tekanan darah (input mentah dari pengguna)
    systolic_bp         INT          NOT NULL COMMENT 'Tekanan darah sistolik (mmHg)',
    diastolic_bp        INT          NOT NULL COMMENT 'Tekanan darah diastolik (mmHg)',
    -- Diturunkan dari tekanan darah
    hypertension        TINYINT(1)   NOT NULL COMMENT '1 jika sistolik>=140 atau diastolik>=90',
    heart_disease       TINYINT(1)   NOT NULL,
    ever_married        VARCHAR(5)   NOT NULL COMMENT 'Yes / No',
    work_type           VARCHAR(20)  NOT NULL,
    residence_type      VARCHAR(10)  NOT NULL COMMENT 'Urban / Rural',
    avg_glucose_level   FLOAT        NOT NULL COMMENT 'Gula darah rata-rata (mg/dL)',
    -- Tinggi & berat (input mentah), BMI dihitung
    height_cm           FLOAT        NOT NULL,
    weight_kg           FLOAT        NOT NULL,
    bmi                 FLOAT        NOT NULL COMMENT 'Dihitung: BB/(TB/100)^2',
    smoking_status      VARCHAR(20)  NOT NULL,

    -- Mode keluarga
    is_family_mode      TINYINT(1)   DEFAULT 0,
    patient_name        VARCHAR(255) DEFAULT NULL,

    -- Hasil prediksi
    risk_probability    FLOAT        NOT NULL COMMENT '0.0 – 1.0',
    risk_level          ENUM('rendah','sedang','tinggi') NOT NULL,
    shap_values         JSON         DEFAULT NULL,
    recommendations     JSON         DEFAULT NULL,

    created_at          TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;
