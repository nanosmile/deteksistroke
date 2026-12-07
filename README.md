# DeteksiStroke — Platform Deteksi Dini Risiko Stroke untuk Lansia

Platform skrining dini risiko stroke berbasis kecerdasan buatan (Machine Learning) yang dirancang mengacu pada prinsip **ergonomi kognitif lansia** dan kebutuhan Kader Aisyiyah pada kunjungan lapangan.

---

## 🌟 Karakteristik Desain Ergonomi Kognitif (WCAG AAA)
- **Kontras Visual Tinggi**: Teks hitam (`#1A1A1A`) pada latar putih (`#FFFFFF`) berpadu dengan aksen biru tua (`#003366`), rasio kontras 12.5:1 (melampaui WCAG AAA 7:1).
- **Tipografi Besar & Jelas**: Menggunakan font sans-serif **Inter** dengan ukuran minimal 18pt untuk teks utama, 24pt heading, dan 32pt judul halaman.
- **Navigasi Linear**: Satu aksi utama per langkah (maju/mundur) tanpa menu dropdown kompleks.
- **Target Sentuh Besar**: Tombol dan elemen interaktif dirancang minimal **56×56px** (melampaui rekomendasi WCAG 48×48dp).
- **Ikon dengan Label Teks**: Seluruh ikon disertai teks penjelasan.
- **Validasi Real-Time**: Pesan error ramah pengguna dengan latar kuning pucat dan teks merah kontras.
- **Stratifikasi Risiko & Kode Warna**:
  - 🟢 **Hijau (Risiko Rendah)**: < 30% probabilitas + 😊 Smiley
  - 🟡 **Kuning (Risiko Sedang)**: 30% – 60% probabilitas + 😐 Netral
  - 🔴 **Merah (Risiko Tinggi)**: > 60% probabilitas + 😟 Cemas + 🚨 Tombol Cepat Darurat 119
- **Fitur Validasi Tim Ahli**:
  - **Mode Keluarga**: Memungkinkan pendamping/kader mengisi data lansia.
  - **Penyederhanaan Istilah**: Istilah medis disesuaikan (misal "Gula Darah" alih-alih "Glukosa").
  - **Kalkulasi Otomatis**: Tekanan darah tinggi diinterpretasi otomatis dari Sistolik & Diastolik; IMT dihitung otomatis dari Tinggi Badan dan Berat Badan.

---

## 🛠️ Arsitektur & Teknologi

- **Frontend**: Next.js 14 (App Router), React 18, Tailwind CSS, Recharts (visualisasi SHAP), Lucide Icons, NextAuth.js.
- **Backend**: Python Flask REST API, Flask-SQLAlchemy, PyMySQL.
- **Machine Learning**: Scikit-Learn (Random Forest Classifier), SMOTE (Imbalanced-Learn), SHAP (TreeExplainer).
- **Database**: MySQL (MAMP) dengan failover otomatis ke SQLite untuk fleksibilitas environment.
- **Autentikasi**: Google OAuth 2.0 + JWT Session.

---

## 🚀 Cara Menjalankan Aplikasi

### 1. Backend (Flask REST API)
```bash
cd backend

# Aktifkan virtual environment atau gunakan python3 sistem
pip3 install -r requirements.txt

# (Opsional) Latih ulang model jika dataset diperbarui:
cd ml && python3 train_model.py && cd ..

# Jalankan server API (port 5000)
python3 app.py
```

### 2. Frontend (Next.js)
```bash
cd frontend

# Install dependencies (jika belum)
npm install

# Jalankan server pengembangan (port 3000)
npm run dev
```

Buka peramban di: **`http://localhost:3000`**

---

## 📋 Endpoint REST API Utama
- `POST /api/auth/google`: Verifikasi Google OAuth token & penerbitan JWT sesi
- `GET /api/auth/me`: Informasi profil pengguna aktif
- `PUT /api/user/profile`: Melengkapi nama & WhatsApp pengguna
- `POST /api/predict`: Inferensi probabilitas stroke, perhitungan SHAP, dan pembuatan rekomendasi
- `GET /api/screenings`: Mengambil daftar riwayat skrining pengguna (termasuk riwayat Mode Keluarga)
- `GET /api/screenings/<id>`: Detail satu skrining
