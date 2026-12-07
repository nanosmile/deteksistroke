'use client';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Button from '@/components/Button';

const MATERI_UMUM = [
  {
    id: 'stroke',
    icon: '🧠',
    judul: 'Apa Itu Stroke?',
    isi: 'Stroke adalah kondisi ketika pasokan darah ke otak terhenti secara tiba-tiba. Tanpa darah, sel-sel otak mulai mati dalam hitungan menit. Ada dua jenis utama: stroke iskemik (tersumbat) dan stroke hemoragik (pendarahan).',
    tags: ['semua'],
  },
  {
    id: 'tekanan',
    icon: '💊',
    judul: 'Kendalikan Tekanan Darah',
    isi: 'Tekanan darah tinggi adalah faktor risiko utama stroke. Target tekanan darah ideal adalah di bawah 130/80 mmHg. Caranya: batasi garam, olahraga rutin, hindari stres, dan minum obat sesuai anjuran dokter.',
    tags: ['tinggi', 'sedang', 'hypertension'],
  },
  {
    id: 'gula',
    icon: '🍬',
    judul: 'Kendalikan Gula Darah',
    isi: 'Kadar gula darah tinggi merusak pembuluh darah dan meningkatkan risiko stroke. Batasi makanan manis, perbanyak sayur dan serat, dan periksa gula darah secara rutin.',
    tags: ['tinggi', 'sedang', 'glucose'],
  },
  {
    id: 'merokok',
    icon: '🚭',
    judul: 'Berhenti Merokok',
    isi: 'Merokok merusak dinding pembuluh darah dan meningkatkan risiko stroke dua kali lipat. Berhenti merokok adalah salah satu langkah terbaik yang bisa Anda lakukan untuk kesehatan otak.',
    tags: ['tinggi', 'sedang', 'smoking'],
  },
  {
    id: 'bmi',
    icon: '🥗',
    judul: 'Jaga Berat Badan Ideal',
    isi: 'Kelebihan berat badan meningkatkan tekanan darah dan kadar gula. Targetkan IMT 18.5–24.9. Konsumsi sayur, buah, ikan, dan kacang-kacangan. Kurangi gorengan dan makanan berlemak.',
    tags: ['tinggi', 'sedang', 'bmi'],
  },
  {
    id: 'olahraga',
    icon: '🚶',
    judul: 'Aktif Bergerak Setiap Hari',
    isi: 'Olahraga ringan 30 menit per hari, 5 kali seminggu, terbukti mengurangi risiko stroke. Jalan kaki pagi hari, senam lansia, atau bersepeda santai adalah pilihan yang baik.',
    tags: ['semua'],
  },
  {
    id: 'gejala',
    icon: '🚨',
    judul: 'Kenali Gejala Stroke — FAST',
    isi: 'Ingat FAST: F (Face — wajah mencong), A (Arms — lengan lemah sebelah), S (Speech — bicara pelo atau tidak jelas), T (Time — segera ke RS!). Setiap menit sangat berharga!',
    tags: ['semua'],
  },
  {
    id: 'jantung',
    icon: '❤️',
    judul: 'Jaga Kesehatan Jantung',
    isi: 'Penyakit jantung meningkatkan risiko stroke. Periksa detak jantung Anda secara rutin. Hindari merokok, batasi alkohol, dan konsumsi obat jantung sesuai resep dokter.',
    tags: ['tinggi', 'sedang', 'heart'],
  },
];

export default function EdukasiPage() {
  const { status } = useSession();
  const router = useRouter();
  const [hasilRisiko, setHasilRisiko] = useState(null);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    if (status === 'unauthenticated') router.replace('/login');
    const saved = sessionStorage.getItem('hasilSkrining');
    if (saved) setHasilRisiko(JSON.parse(saved));
  }, [status, router]);

  // Filter materi berdasarkan risiko & faktor SHAP
  const getMateri = () => {
    if (!hasilRisiko) return MATERI_UMUM;
    const level = hasilRisiko.risk_level;
    const shapFeatures = (hasilRisiko.shap_top || []).map((s) => s.feature);

    return MATERI_UMUM.filter((m) => {
      if (m.tags.includes('semua')) return true;
      if (m.tags.includes(level)) return true;
      if (shapFeatures.some((f) => m.tags.some((t) => f.includes(t)))) return true;
      return false;
    });
  };

  const materi = getMateri();

  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 pt-6 pb-32 flex flex-col gap-6 min-h-screen">
        <div>
          <h1 className="text-title font-bold text-primary">📚 Edukasi Kesehatan</h1>
          {hasilRisiko && (
            <p className="text-body text-muted mt-1">
              Konten dipersonalisasi berdasarkan hasil skrining Anda
            </p>
          )}
        </div>

        <div className="flex flex-col gap-4">
          {materi.map((m) => (
            <div key={m.id} className="card">
              <button
                className="w-full flex items-center justify-between gap-4 text-left focus:outline-none focus:ring-2 focus:ring-primary/30 rounded-lg"
                onClick={() => setExpanded(expanded === m.id ? null : m.id)}
                aria-expanded={expanded === m.id}
              >
                <div className="flex items-center gap-4">
                  <span className="text-4xl" aria-hidden="true">{m.icon}</span>
                  <span className="font-semibold text-body text-text">{m.judul}</span>
                </div>
                <span className="text-2xl text-muted flex-shrink-0" aria-hidden="true">
                  {expanded === m.id ? '▲' : '▼'}
                </span>
              </button>

              {expanded === m.id && (
                <div className="mt-4 pl-14 text-body text-muted leading-relaxed border-t border-border pt-4">
                  {m.isi}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="card bg-blue-50 border-primary/30">
          <div className="flex items-start gap-4">
            <span className="text-3xl" aria-hidden="true">📞</span>
            <div>
              <p className="font-semibold text-body text-primary">Butuh Bantuan?</p>
              <p className="text-small text-muted mt-1">
                Hubungi Hotline Kesehatan: <strong>1500-567</strong><br/>
                Layanan Darurat: <strong>119</strong>
              </p>
            </div>
          </div>
        </div>

        <Button onClick={() => router.push('/')} variant="secondary" icon="🏠">
          Kembali ke Beranda
        </Button>
      </main>
    </>
  );
}
