'use client';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import RiskBadge from '@/components/RiskBadge';
import EmergencyButton from '@/components/EmergencyButton';
import ShapChart from '@/components/ShapChart';
import Navbar from '@/components/Navbar';

export default function HasilPage() {
  const { status } = useSession();
  const router = useRouter();
  const [hasil, setHasil] = useState(null);

  useEffect(() => {
    if (status === 'unauthenticated') router.replace('/login');
    const saved = sessionStorage.getItem('hasilSkrining');
    if (!saved) { router.replace('/skrining'); return; }
    setHasil(JSON.parse(saved));
  }, [status, router]);

  if (!hasil) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-body text-muted animate-pulse">Memuat hasil...</p>
      </div>
    );
  }

  const isHighRisk = hasil.risk_level === 'tinggi';

  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 pt-6 pb-32 flex flex-col gap-6 min-h-screen">
        <h1 className="text-title font-bold text-primary">Hasil Skrining</h1>

        {/* Badge risiko utama */}
        <RiskBadge
          riskLevel={hasil.risk_level}
          probability={hasil.risk_probability}
        />

        {/* Info turunan */}
        {hasil.derived && (
          <div className="card flex flex-col gap-3">
            <h2 className="text-heading font-semibold flex items-center gap-2">
              <span>🩺</span> Ringkasan Klinis
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div className={`rounded-xl p-4 text-center ${hasil.derived.hypertension ? 'bg-red-50' : 'bg-green-50'}`}>
                <p className="text-small text-muted">Tekanan Darah</p>
                <p className="font-bold text-body">{hasil.derived.bp_label}</p>
              </div>
              <div className="rounded-xl p-4 text-center bg-blue-50">
                <p className="text-small text-muted">Indeks Massa Tubuh</p>
                <p className="font-bold text-body">{hasil.derived.bmi_category}</p>
                <p className="text-small text-muted">({hasil.derived.bmi?.toFixed(1)})</p>
              </div>
            </div>
          </div>
        )}

        {/* SHAP chart */}
        {hasil.shap_top && hasil.shap_top.length > 0 && (
          <div className="card">
            <ShapChart shapTop={hasil.shap_top} />
          </div>
        )}

        {/* Rekomendasi */}
        {hasil.recommendations && hasil.recommendations.length > 0 && (
          <div className="card flex flex-col gap-4">
            <h2 className="text-heading font-semibold flex items-center gap-2">
              <span>💡</span> Rekomendasi Tindak Lanjut
            </h2>
            <div className="flex flex-col gap-3">
              {hasil.recommendations.map((rec, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-surface rounded-xl border border-border">
                  <span className="text-3xl flex-shrink-0 mt-0.5" aria-hidden="true">{rec.icon}</span>
                  <div>
                    <p className="font-semibold text-body text-text">{rec.judul}</p>
                    <p className="text-small text-muted mt-1 leading-relaxed">{rec.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tombol darurat (hanya risiko tinggi) */}
        {isHighRisk && (
          <div className="flex flex-col gap-3">
            <p className="text-body font-semibold text-red-600 text-center">
              ⚠️ Risiko tinggi terdeteksi. Segera hubungi layanan darurat!
            </p>
            <EmergencyButton />
          </div>
        )}

        {/* Navigasi */}
        <div className="flex flex-col gap-3">
          <Button onClick={() => router.push('/edukasi')} icon="📚">
            Lihat Materi Edukasi
          </Button>
          <Button variant="secondary" onClick={() => router.push('/skrining')} icon="🔄">
            Skrining Ulang
          </Button>
          <Button variant="ghost" onClick={() => router.push('/riwayat')} icon="📋">
            Lihat Riwayat Skrining
          </Button>
        </div>

        <p className="text-small text-muted text-center pb-2">
          ⚕️ Hasil bukan pengganti diagnosis dokter. Konsultasikan dengan tenaga kesehatan.
        </p>
      </main>
    </>
  );
}
