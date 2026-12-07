'use client';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Button from '@/components/Button';
import { apiGet } from '@/lib/api';

const RISK_BADGES = {
  rendah: { bg: 'bg-green-100 text-green-800 border-green-300', emoji: '😊', label: 'Rendah' },
  sedang: { bg: 'bg-yellow-100 text-yellow-800 border-yellow-300', emoji: '😐', label: 'Sedang' },
  tinggi: { bg: 'bg-red-100 text-red-800 border-red-300', emoji: '😟', label: 'Tinggi' },
};

function formatDate(isoStr) {
  if (!isoStr) return '-';
  const d = new Date(isoStr);
  return d.toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export default function RiwayatPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [screenings, setScreenings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterFamily, setFilterFamily] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') router.replace('/login');
    if (status === 'authenticated' && session?.backendToken) {
      loadScreenings();
    }
  }, [status, session, router]);

  const loadScreenings = async () => {
    setLoading(true);
    try {
      const data = await apiGet('/api/screenings', session?.backendToken);
      setScreenings(data.screenings || []);
    } catch (err) {
      setError(err.message || 'Gagal memuat riwayat.');
    } finally {
      setLoading(false);
    }
  };

  const filtered = filterFamily
    ? screenings.filter((s) => s.is_family_mode)
    : screenings;

  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 pt-6 pb-32 flex flex-col gap-6 min-h-screen">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-title font-bold text-primary">📋 Riwayat Skrining</h1>
            <p className="text-body text-muted mt-1">Daftar pemeriksaan sebelumnya</p>
          </div>
          <Button
            variant="secondary"
            onClick={() => router.push('/skrining')}
            fullWidth={false}
            className="text-small px-4 min-h-[44px]"
            icon="+"
          >
            Baru
          </Button>
        </div>

        {/* Filter mode keluarga */}
        {screenings.some((s) => s.is_family_mode) && (
          <div className="flex gap-2">
            <button
              onClick={() => setFilterFamily(false)}
              className={`px-4 py-2 rounded-xl text-small font-semibold border-2 transition-colors ${
                !filterFamily ? 'bg-primary text-white border-primary' : 'bg-white text-muted border-border'
              }`}
            >
              Semua ({screenings.length})
            </button>
            <button
              onClick={() => setFilterFamily(true)}
              className={`px-4 py-2 rounded-xl text-small font-semibold border-2 transition-colors ${
                filterFamily ? 'bg-primary text-white border-primary' : 'bg-white text-muted border-border'
              }`}
            >
              👨‍👩‍👧 Keluarga ({screenings.filter((s) => s.is_family_mode).length})
            </button>
          </div>
        )}

        {loading && (
          <div className="text-center py-12">
            <p className="text-body text-muted animate-pulse">Memuat riwayat...</p>
          </div>
        )}

        {error && (
          <div role="alert" className="error-msg text-center">{error}</div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="card text-center py-12 flex flex-col items-center gap-4">
            <span className="text-6xl" aria-hidden="true">📋</span>
            <p className="text-heading font-semibold text-text">Belum Ada Riwayat</p>
            <p className="text-body text-muted max-w-xs">
              Anda belum pernah melakukan skrining stroke. Mulai skrining sekarang!
            </p>
            <Button onClick={() => router.push('/skrining')} icon="🔍">
              Mulai Skrining Pertama
            </Button>
          </div>
        )}

        {!loading && (
          <div className="flex flex-col gap-4">
            {filtered.map((s) => {
              const badge = RISK_BADGES[s.risk_level] || RISK_BADGES.rendah;
              const probPct = Math.round(s.risk_probability * 100);

              return (
                <div key={s.id} className="card flex flex-col gap-3">
                  {/* Header card */}
                  <div className="flex items-center justify-between">
                    <span className="text-small text-muted">{formatDate(s.created_at)}</span>
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-small font-bold border ${badge.bg}`}>
                      <span aria-hidden="true">{badge.emoji}</span>
                      <span>Risiko {badge.label} ({probPct}%)</span>
                    </span>
                  </div>

                  {/* Mode keluarga badge */}
                  {s.is_family_mode && (
                    <div className="inline-flex items-center gap-1.5 bg-blue-50 text-primary text-small px-3 py-1 rounded-lg w-fit">
                      <span>👨‍👩‍👧</span>
                      <span>Pasien: <strong>{s.patient_name || 'Anggota Keluarga'}</strong></span>
                    </div>
                  )}

                  {/* Ringkasan klinis */}
                  <div className="grid grid-cols-3 gap-2 text-center bg-surface rounded-xl p-3 text-small">
                    <div>
                      <p className="text-muted">Tekanan Darah</p>
                      <p className="font-bold">{s.systolic_bp}/{s.diastolic_bp}</p>
                    </div>
                    <div>
                      <p className="text-muted">Gula Darah</p>
                      <p className="font-bold">{s.avg_glucose_level} mg/dL</p>
                    </div>
                    <div>
                      <p className="text-muted">IMT</p>
                      <p className="font-bold">{s.bmi?.toFixed(1)}</p>
                    </div>
                  </div>

                  {/* Detail toggle */}
                  <Button
                    variant="ghost"
                    onClick={() => {
                      sessionStorage.setItem('hasilSkrining', JSON.stringify({
                        risk_probability: probPct,
                        risk_level:       s.risk_level,
                        shap_top:         s.shap_values || [],
                        recommendations:  s.recommendations || [],
                        derived: {
                          hypertension:  Boolean(s.hypertension),
                          bmi:           s.bmi,
                          bmi_category:  s.bmi < 18.5 ? 'Kurus' : s.bmi < 25 ? 'Normal' : s.bmi < 30 ? 'Kelebihan BB' : 'Obesitas',
                          bp_label:      s.systolic_bp >= 140 || s.diastolic_bp >= 90 ? 'Tinggi' : 'Normal',
                        },
                      }));
                      router.push('/hasil');
                    }}
                    className="text-small min-h-[44px] py-2"
                    icon="👁️"
                  >
                    Lihat Hasil Lengkap
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </>
  );
}
