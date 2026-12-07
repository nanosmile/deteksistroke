'use client';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import RadioGroup from '@/components/RadioGroup';
import StepIndicator from '@/components/StepIndicator';
import InputField from '@/components/InputField';
import Navbar from '@/components/Navbar';
import FamilyModeToggle from '@/components/FamilyModeToggle';

const STEPS = [
  { label: 'Data Diri' },
  { label: 'Kesehatan' },
  { label: 'Gaya Hidup' },
];

export default function SkriningStep1() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [familyMode, setFamilyMode] = useState(false);
  const [form, setForm] = useState({
    patient_name: '',
    gender:       '',
    age:          '',
    ever_married: '',
  });

  useEffect(() => {
    if (status === 'unauthenticated') router.replace('/login');
    const fm = sessionStorage.getItem('familyMode') === 'true';
    setFamilyMode(fm);
    // Restore existing form data if returning from step 2
    const saved = sessionStorage.getItem('skriningStep1');
    if (saved) setForm(JSON.parse(saved));
  }, [status, router]);

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  const isValid = () => (
    form.gender &&
    form.age && parseInt(form.age) >= 1 && parseInt(form.age) <= 120 &&
    form.ever_married &&
    (!familyMode || form.patient_name.trim())
  );

  const handleNext = () => {
    sessionStorage.setItem('skriningStep1', JSON.stringify(form));
    router.push('/skrining/step2');
  };

  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 pt-6 pb-32 flex flex-col gap-6 min-h-screen">
        <StepIndicator steps={STEPS} current={0} />

        <div className="flex flex-col gap-1">
          <h1 className="text-title font-bold text-primary">Data Diri</h1>
          <p className="text-body text-muted">Langkah 1 dari 3</p>
        </div>

        {/* Mode keluarga toggle */}
        <FamilyModeToggle
          enabled={familyMode}
          onChange={(v) => {
            setFamilyMode(v);
            sessionStorage.setItem('familyMode', v ? 'true' : 'false');
          }}
        />

        <div className="flex flex-col gap-6">
          {/* Nama pasien (hanya mode keluarga) */}
          {familyMode && (
            <div className="bg-blue-50 border-2 border-primary/30 rounded-xl2 p-4">
              <p className="text-small font-semibold text-primary mb-3">
                👨‍👩‍👧 Anda mengisi data untuk:
              </p>
              <InputField
                label="Nama Anggota Keluarga"
                id="patient_name"
                type="text"
                value={form.patient_name}
                onChange={set('patient_name')}
                placeholder="Contoh: Bapak Suparman"
                required={familyMode}
                validate={(v) => familyMode && !v.trim() ? 'Nama pasien wajib diisi' : null}
                icon="👤"
              />
            </div>
          )}

          {/* Jenis kelamin */}
          <RadioGroup
            label="Jenis Kelamin"
            name="gender"
            value={form.gender}
            onChange={set('gender')}
            required
            icon="⚧"
            options={[
              { value: 'Laki-laki', label: 'Laki-laki', icon: '👨' },
              { value: 'Perempuan', label: 'Perempuan', icon: '👩' },
            ]}
          />

          {/* Usia */}
          <InputField
            label="Usia"
            id="age"
            type="number"
            value={form.age}
            onChange={set('age')}
            placeholder="Contoh: 65"
            unit="tahun"
            required
            min={1}
            max={120}
            validate={(v) => {
              if (!v) return 'Usia wajib diisi';
              if (parseInt(v) < 1 || parseInt(v) > 120) return 'Usia harus antara 1–120 tahun';
              return null;
            }}
            icon="🎂"
          />

          {/* Status pernikahan */}
          <RadioGroup
            label="Status Pernikahan"
            name="ever_married"
            value={form.ever_married}
            onChange={set('ever_married')}
            required
            icon="💍"
            options={[
              { value: 'Sudah', label: 'Sudah Menikah', icon: '💑' },
              { value: 'Belum', label: 'Belum / Tidak Menikah', icon: '🧍' },
            ]}
          />
        </div>

        {/* Navigasi */}
        <div className="flex gap-3 mt-2">
          <Button variant="secondary" onClick={() => router.push('/')} fullWidth={false} className="flex-1">
            ← Kembali
          </Button>
          <Button onClick={handleNext} disabled={!isValid()} fullWidth={false} className="flex-1">
            Lanjut →
          </Button>
        </div>
      </main>
    </>
  );
}
