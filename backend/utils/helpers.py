"""
Utilitas: stratifikasi risiko & rekomendasi tindak lanjut
"""


def classify_risk(probability: float) -> str:
    """Kembalikan 'rendah', 'sedang', atau 'tinggi'."""
    if probability < 0.30:
        return 'rendah'
    elif probability < 0.60:
        return 'sedang'
    return 'tinggi'


def bmi_category(bmi: float) -> str:
    if bmi < 18.5:
        return 'Kurus'
    elif bmi < 25.0:
        return 'Normal'
    elif bmi < 30.0:
        return 'Kelebihan Berat Badan'
    return 'Obesitas'


def bp_label(systolic: int, diastolic: int) -> str:
    if systolic >= 140 or diastolic >= 90:
        return 'Tinggi'
    elif systolic >= 130 or diastolic >= 80:
        return 'Sedikit Tinggi'
    return 'Normal'


def build_recommendations(risk_level: str, shap_top: list, input_data: dict) -> list:
    """
    Membangun daftar rekomendasi tindak lanjut berdasarkan:
    - Level risiko
    - Faktor risiko dominan (dari SHAP)
    - Nilai input klinis
    """
    recs = []

    if risk_level == 'tinggi':
        recs.append({
            'icon': '🚨',
            'judul': 'Segera Periksa ke Dokter',
            'detail': 'Risiko stroke Anda tinggi. Segera hubungi tenaga kesehatan atau datang ke fasilitas kesehatan terdekat.'
        })
        recs.append({
            'icon': '📞',
            'judul': 'Hubungi Layanan Darurat',
            'detail': 'Jika merasakan gejala stroke (wajah mencong, lengan lemah, bicara pelo), segera hubungi 119.'
        })
    elif risk_level == 'sedang':
        recs.append({
            'icon': '🏥',
            'judul': 'Konsultasi ke Dokter',
            'detail': 'Disarankan segera konsultasikan kondisi kesehatan Anda ke dokter atau puskesmas terdekat.'
        })

    # Rekomendasi berdasarkan faktor risiko dominan
    for feat in shap_top:
        name = feat.get('feature', '')
        if 'glucose' in name or 'gula' in name.lower():
            try:
                glucose_val = float(input_data.get('avg_glucose_level', 0))
            except (ValueError, TypeError):
                glucose_val = 0
            if glucose_val > 140:
                recs.append({
                    'icon': '🍬',
                    'judul': 'Kendalikan Gula Darah',
                    'detail': 'Kurangi konsumsi makanan manis dan karbohidrat sederhana. Lakukan pemeriksaan gula darah secara rutin.'
                })
        if 'hypertension' in name or 'bp' in name.lower():
            try:
                hyp_val = int(input_data.get('hypertension', 0))
            except (ValueError, TypeError):
                hyp_val = 0
            if hyp_val == 1:
                recs.append({
                    'icon': '💊',
                    'judul': 'Kontrol Tekanan Darah',
                    'detail': 'Minum obat tekanan darah sesuai anjuran dokter. Kurangi konsumsi garam dan hindari stres berlebihan.'
                })
        if 'bmi' in name.lower():
            try:
                bmi = float(input_data.get('bmi', 0))
            except (ValueError, TypeError):
                bmi = 0
            if bmi >= 25:
                recs.append({
                    'icon': '🥗',
                    'judul': 'Jaga Berat Badan Ideal',
                    'detail': f'IMT Anda {bmi:.1f} ({bmi_category(bmi)}). Perbanyak sayur, buah, dan olahraga ringan 30 menit per hari.'
                })
        if 'smoking' in name.lower():
            if str(input_data.get('smoking_status', '')).lower() in ['smokes', 'masih merokok']:
                recs.append({
                    'icon': '🚭',
                    'judul': 'Berhenti Merokok',
                    'detail': 'Merokok meningkatkan risiko stroke secara signifikan. Hubungi dokter untuk program berhenti merokok.'
                })
        if 'heart' in name.lower():
            try:
                hd_val = int(input_data.get('heart_disease', 0))
            except (ValueError, TypeError):
                hd_val = 0
            if hd_val == 1:
                recs.append({
                    'icon': '❤️',
                    'judul': 'Pantau Kondisi Jantung',
                    'detail': 'Lakukan pemeriksaan jantung secara rutin sesuai anjuran dokter dan konsumsi obat tepat waktu.'
                })

    # Rekomendasi umum
    recs.append({
        'icon': '🏃',
        'judul': 'Aktif Bergerak',
        'detail': 'Lakukan aktivitas fisik ringan seperti jalan kaki minimal 30 menit setiap hari.'
    })
    if risk_level == 'rendah':
        recs.append({
            'icon': '📅',
            'judul': 'Skrining Rutin',
            'detail': 'Meskipun risiko rendah, lakukan skrining ulang setiap 6 bulan untuk pemantauan berkala.'
        })

    # Deduplikasi judul
    seen = set()
    unique_recs = []
    for r in recs:
        if r['judul'] not in seen:
            seen.add(r['judul'])
            unique_recs.append(r)

    return unique_recs
