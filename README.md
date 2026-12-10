# DeteksiStroke — Platform Deteksi Dini Risiko Stroke untuk Lansia

> **Riset & Pengembangan oleh Program Studi Teknologi Informasi, Universitas 'Aisyiyah (UNISA) Yogyakarta**

![UNISA Yogyakarta](https://img.shields.io/badge/Institusi-Prodi%20TI%20UNISA%20Yogyakarta-003366?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Frontend-Next.js%2014-000000?style=for-the-badge&logo=next.js)
![Flask](https://img.shields.io/badge/Backend-Python%20Flask-000000?style=for-the-badge&logo=flask)
![Random Forest](https://img.shields.io/badge/ML-Random%20Forest%20%2B%20SHAP-28A745?style=for-the-badge&logo=scikit-learn)
![WCAG AAA](https://img.shields.io/badge/Aksesibilitas-WCAG%20AAA%20(12.5%3A1)-003366?style=for-the-badge)

**DeteksiStroke** adalah platform web deteksi dini risiko stroke berbasis kecerdasan buatan (*Machine Learning* **Random Forest** dan *Explainable AI* **SHAP**) yang dirancang khusus mengacu pada prinsip **ergonomi kognitif lansia** serta mendukung kegiatan skrining lapangan oleh **Kader 'Aisyiyah**.

Proyek ini merupakan hasil penelitian **Program Studi Teknologi Informasi, Universitas 'Aisyiyah (UNISA) Yogyakarta** yang melalui tiga iterasi perancangan UI/UX dan validasi *expert reviewer* (dosen Prodi Teknologi Informasi UNISA Yogyakarta dan praktisi kesehatan).

---

## 🎓 Konteks Penelitian & Institusi

- **Institusi**: Program Studi Teknologi Informasi, Fakultas Sains dan Teknologi, **Universitas 'Aisyiyah (UNISA) Yogyakarta**
- **Fokus Riset**: Ergonomi Kognitif Lansia, *Explainable Artificial Intelligence* (XAI) pada Layanan Kesehatan Preventif, dan Sistem Pendukung Keputusan Skrining Stroke
- **Sasaran Pengguna**: Lansia, anggota keluarga pendamping (*Mode Keluarga*), dan Kader 'Aisyiyah pada kunjungan lapangan (tablet & smartphone)
- **Dataset Rujukan**: [Kaggle Stroke Prediction Dataset (fedesoriano)](https://www.kaggle.com/datasets/fedesoriano/stroke-prediction-dataset) — 5.110 data observasi dengan 10 fitur klinis & demografis

---

## 🌟 Karakteristik Desain Ergonomi Kognitif (WCAG AAA)

- **Kontras Visual Tinggi**: Teks hitam (`#1A1A1A`) pada latar putih (`#FFFFFF`) dengan aksen biru tua (`#003366`), rasio kontras terukur **12.5:1** (melampaui standar WCAG AAA 7:1).
- **Tipografi Besar dan Jelas**: Font sans-serif **Inter** (*x-height* tinggi) dengan ukuran minimal **18pt** teks utama, **24pt** heading, dan **32pt** judul halaman.
- **Navigasi Linear**: Satu aksi utama (satu tombol CTA) per halaman dengan alur maju-mundur tanpa menu dropdown bertingkat untuk meminimalkan beban kognitif.
- **Target Sentuh Besar**: Seluruh tombol, input field, dan pilihan radio berukuran minimal **56×56px** (melampaui standar minimum WCAG 48×48dp).
- **Ikon dengan Label Teks**: Setiap ikon dilengkapi label teks deskriptif agar tidak menimbulkan ambiguitas interpretasi.
- **Validasi Real-Time & Bahasa Sederhana**: Validasi langsung saat berpindah field dengan pesan error berwarna merah kontras pada latar kuning pucat (`#FFF9E6`).
- **Stratifikasi Risiko Intuitif**:
  - 🟢 **Hijau (Risiko Rendah, < 30%)** + Ikon 😊 *Smiley*
  - 🟡 **Kuning (Risiko Sedang, 30% – 60%)** + Ikon 😐 *Netral*
  - 🔴 **Merah (Risiko Tinggi, > 60%)** + Ikon 😟 *Worried* + 🚨 **Tombol Darurat Hubungi 119**
- **Rekomendasi Expert Reviewer yang Diakomodasi**:
  - **Mode Keluarga**: Anggota keluarga atau kader dapat mengisi data skrining atas nama lansia.
  - **Penyederhanaan Istilah Medis**: Menggunakan istilah sehari-hari seperti *"Gula Darah"* alih-alih *"Glukosa"*.
  - **Kalkulasi Otomatis**: Tekanan darah tinggi (*hypertension*) diinterpretasi otomatis dari **Sistolik & Diastolik**; **IMT (BMI)** dihitung otomatis dari **Tinggi Badan (cm)** dan **Berat Badan (kg)**.

---

## 📱 Lima Halaman Utama

1. **Halaman Beranda** — Judul aplikasi, ringkasan 3 langkah, toggle *Mode Keluarga*, dan tombol *"Mulai Skrining"*.
2. **Halaman Input Data (3 Langkah Linear)** — 10 parameter klinis & demografis dikelompokkan dalam: *Data Diri*, *Riwayat Kesehatan*, dan *Gaya Hidup*.
3. **Halaman Hasil Prediksi** — Visualisasi level risiko, persentase probabilitas, grafik faktor risiko dominan (**SHAP**), rekomendasi tindak lanjut, dan tombol darurat **119** (khusus risiko tinggi).
4. **Halaman Edukasi** — Konten edukasi pencegahan stroke yang dipersonalisasi berdasarkan profil risiko dan faktor SHAP pengguna.
5. **Halaman Riwayat** — Daftar hasil skrining sebelumnya (termasuk filter *Mode Keluarga*) untuk pemantauan kesehatan berkala.

*Dilengkapi autentikasi **Google OAuth 2.0** dengan kewajiban melengkapi **Nama Lengkap** dan **Nomor WhatsApp** bagi pengguna baru.*

---

## 📸 Tampilan Antarmuka (Screenshots)

| Halaman Login & Depan | Halaman Beranda | Input Data Diri & Kesehatan |
| :---: | :---: | :---: |
| ![Halaman Depan](screenshot/1.hal%20depan.png) | ![Halaman Awal](screenshot/2.halaman%20awal.png) | ![Isian Data](screenshot/3.isian%20data.png) |

| Gaya Hidup | Hasil Skrining & SHAP | Edukasi & Riwayat |
| :---: | :---: | :---: |
| ![Gaya Hidup](screenshot/5.gaya%20hidup.png) | ![Hasil Screening](screenshot/6.hasil%20screening.png) | ![Edukasi](screenshot/7.edukasi.png) |

Seluruh tangkapan layar lengkap tersedia di folder [`screenshot/`](screenshot/).

---

## 🛠️ Arsitektur & Teknologi

| Lapisan | Teknologi | Peran |
| :--- | :--- | :--- |
| **Frontend** | **Next.js 14** (App Router), React 18, Tailwind CSS, Recharts, NextAuth.js | Antarmuka ergonomi kognitif, validasi client-side, visualisasi SHAP |
| **Backend REST API** | **Python 3.12**, **Flask**, Flask-SQLAlchemy, PyMySQL, PyJWT | Logika bisnis, autentikasi JWT, orkestrasi inferensi AI |
| **Machine Learning** | **Scikit-Learn** (Random Forest Classifier), **SMOTE**, **SHAP** (`TreeExplainer`) | Prediksi probabilitas stroke & interpretabilitas fitur |
| **Database** | **MySQL** (MAMP) dengan fallback **SQLite** | Penyimpanan profil pengguna dan riwayat skrining |
| **Autentikasi** | **Google OAuth 2.0** (`google-auth` & `next-auth`) | Login aman dan verifikasi identitas pengguna |

---

## 🚀 Cara Menjalankan Aplikasi

### 1. Persiapan Database (MySQL)
Impor skema database pada [`database/schema.sql`](database/schema.sql):
```bash
mysql -u root -p < database/schema.sql
```

### 2. Backend (Flask REST API)
```bash
cd backend
cp .env.example .env
# Sesuaikan konfigurasi DB dan Google OAuth pada .env

pip3 install -r requirements.txt

# (Opsional) Latih ulang model Random Forest & SHAP Explainer:
cd ml && python3 train_model.py && cd ..

# Jalankan server API (port 5001)
python3 app.py
```

### 3. Frontend (Next.js)
```bash
cd frontend
cp .env.local.example .env.local
# Sesuaikan GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, dan NEXTAUTH_SECRET

npm install
npm run dev
```

Buka aplikasi melalui peramban di: **`http://localhost:3000`**

---

## 📋 Endpoint REST API

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `POST` | `/api/auth/google` | Verifikasi Google ID Token & penerbitan JWT sesi |
| `GET` | `/api/auth/me` | Mengambil profil pengguna yang sedang login |
| `PUT` | `/api/user/profile` | Melengkapi nama lengkap & nomor WhatsApp |
| `POST` | `/api/predict` | Preprocessing, inferensi Random Forest, kalkulasi SHAP, & rekomendasi |
| `GET` | `/api/screenings` | Daftar riwayat skrining pengguna |
| `GET` | `/api/screenings/<id>` | Detail hasil satu skrining |

---

## 🏷️ Topik & Kata Kunci

`deteksi-stroke` · `stroke-prediction` · `random-forest` · `shap` · `explainable-ai` · `ergonomi-kognitif` · `lansia` · `wcag-aaa` · `unisa-yogyakarta` · `teknologi-informasi` · `kader-aisyiyah` · `nextjs` · `flask` · `kesehatan-digital`

---

<p align="center">
  Dikembangkan oleh <strong>Program Studi Teknologi Informasi — Universitas 'Aisyiyah (UNISA) Yogyakarta</strong><br/>
  <sub>⚕️ Catatan: Hasil skrining merupakan alat bantu deteksi dini dan bukan pengganti diagnosis tenaga medis profesional.</sub>
</p>
