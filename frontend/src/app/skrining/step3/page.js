'use client';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import RadioGroup from '@/components/RadioGroup';
import StepIndicator from '@/components/StepIndicator';
import Navbar from '@/components/Navbar';
import { apiPost } from '@/lib/api';

const STEPS = [
  { label: 'Data Diri' },
  { label: 'Kesehatan' },
  { label: 'Gaya Hidup' },
];

export default function SkriningStep3() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [form, setForm] = useState({
    work_type:      '',
    residence_type: '',
    smoking_status: '',
  });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  useEffect(() => {
    if (status === 'unauthenticated') router.replace('/login');
    if (!sessionStorage.getItem('skriningStep1')) router.replace('/skrining');
    const saved = sessionStorage.getItem('skriningStep3');
    if (saved) setForm(JSON.parse(saved));
  }, [status, router]);

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  const isValid = () => form.work_type && form.residence_type && form.smoking_status;

  const handleSubmit = async () => {
    if (!isValid()) return;
    setError('');
    setLoading(true);

    try {
      const step1 = JSON.parse(sessionStorage.getItem('skriningStep1') || '{}');
      const step2 = JSON.parse(sessionStorage.getItem('skriningStep2') || '{}');
      const familyMode = sessionStorage.getItem('familyMode') === 'true';

      const payload = {
        ...step1,
        ...step2,
        ...form,
        is_family_mode: familyMode ? 1 : 0,
      };

      const result = await apiPost('/api/predict', payload, session?.backendToken);

      // Simpan hasil ke sessionStorage untuk halaman hasil
      sessionStorage.setItem('hasilSkrining', JSON.stringify(result));
      // Bersihkan data form
      sessionStorage.removeItem('skriningStep1');
      sessionStorage.removeItem('skriningStep2');
      sessionStorage.removeItem('skriningStep3');

      router.push('/hasil');
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan. Periksa koneksi internet Anda.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 pt-6 pb-32 flex flex-col gap-6 min-h-screen">
        <StepIndicator steps={STEPS} current={2} />

        <div className="flex flex-col gap-1">
          <h1 className="text-title font-bold text-primary">Gaya Hidup</h1>
          <p className="text-body text-muted">Langkah 3 dari 3 — Langkah terakhir!</p>
        </div>

        <div className="flex flex-col gap-6">
          {/* Pekerjaan */}
          <RadioGroup
            label="Jenis Pekerjaan"
            name="work_type"
            value={form.work_type}
            onChange={set('work_type')}
            required
            icon="💼"
            options={[
              { value: 'Swasta',        label: 'Karyawan Swasta',    icon: '🏢' },
              { value: 'PNS',           label: 'PNS / TNI / Polri',  icon: '🏛️' },
              { value: 'Wiraswasta',    label: 'Wiraswasta',         icon: '🏪' },
              { value: 'Tidak Bekerja', label: 'Tidak Bekerja / Pensiunan', icon: '🏠' },
            ]}
          />

          {/* Tempat tinggal */}
          <RadioGroup
            label="Tempat Tinggal"
            name="residence_type"
            value={form.residence_type}
            onChange={set('residence_type')}
            required
            icon="🏘️"
            options={[
              { value: 'Kota', label: 'Perkotaan', icon: '🌆' },
              { value: 'Desa', label: 'Pedesaan',  icon: '🌾' },
            ]}
          />

          {/* Merokok */}
          <RadioGroup
            label="Kebiasaan Merokok"
            name="smoking_status"
            value={form.smoking_status}
            onChange={set('smoking_status')}
            required
            icon="🚬"
            options={[
              { value: 'Tidak Pernah',   label: 'Tidak Pernah Merokok', icon: '✅' },
              { value: 'Dulu Pernah',    label: 'Dulu Pernah Merokok',  icon: '🕰️' },
              { value: 'Masih Merokok',  label: 'Masih Merokok',        icon: '🚬' },
              { value: 'Tidak Tahu',     label: 'Tidak Tahu / Tidak Ingat', icon: '❓' },
            ]}
          />
        </div>

        {error && (
          <div role="alert" className="error-msg text-center">{error}</div>
        )}

        {/* Navigasi */}
        <div className="flex gap-3 mt-2">
          <Button variant="secondary" onClick={() => router.push('/skrining/step2')} fullWidth={false} className="flex-1" disabled={loading}>
            ← Kembali
          </Button>
          <Button onClick={handleSubmit} disabled={!isValid() || loading} fullWidth={false} className="flex-1">
            {loading ? '⏳ Menganalisis...' : '🔍 Lihat Hasil'}
          </Button>
        </div>

        {loading && (
          <div className="text-center py-4">
            <p className="text-body text-muted animate-pulse">
              🤖 AI sedang menganalisis data kesehatan Anda...
            </p>
          </div>
        )}
      </main>
    </>
  );
}
