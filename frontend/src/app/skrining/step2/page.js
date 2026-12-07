'use client';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import RadioGroup from '@/components/RadioGroup';
import StepIndicator from '@/components/StepIndicator';
import InputField from '@/components/InputField';
import Navbar from '@/components/Navbar';

const STEPS = [
  { label: 'Data Diri' },
  { label: 'Kesehatan' },
  { label: 'Gaya Hidup' },
];

function computeBMI(height, weight) {
  const h = parseFloat(height);
  const w = parseFloat(weight);
  if (!h || !w || h <= 0) return null;
  return w / Math.pow(h / 100, 2);
}

function bmiLabel(bmi) {
  if (bmi === null) return null;
  if (bmi < 18.5) return { text: `IMT Anda: ${bmi.toFixed(1)} — Kurus`, type: 'warning', icon: '⚠️' };
  if (bmi < 25.0) return { text: `IMT Anda: ${bmi.toFixed(1)} — Normal`, type: 'normal', icon: '✅' };
  if (bmi < 30.0) return { text: `IMT Anda: ${bmi.toFixed(1)} — Kelebihan Berat Badan`, type: 'warning', icon: '⚠️' };
  return { text: `IMT Anda: ${bmi.toFixed(1)} — Obesitas`, type: 'danger', icon: '🔴' };
}

function bpLabel(sys, dia) {
  const s = parseInt(sys), d = parseInt(dia);
  if (!s || !d) return null;
  if (s >= 140 || d >= 90) return { text: `Tekanan Darah Anda: ${s}/${d} — TINGGI (Hipertensi)`, type: 'danger', icon: '🔴' };
  if (s >= 130 || d >= 80) return { text: `Tekanan Darah Anda: ${s}/${d} — Sedikit Tinggi`, type: 'warning', icon: '⚠️' };
  return { text: `Tekanan Darah Anda: ${s}/${d} — Normal`, type: 'normal', icon: '✅' };
}

export default function SkriningStep2() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [form, setForm] = useState({
    systolic_bp:       '',
    diastolic_bp:      '',
    heart_disease:     '',
    avg_glucose_level: '',
    height_cm:         '',
    weight_kg:         '',
  });

  useEffect(() => {
    if (status === 'unauthenticated') router.replace('/login');
    if (!sessionStorage.getItem('skriningStep1')) router.replace('/skrining');
    const saved = sessionStorage.getItem('skriningStep2');
    if (saved) setForm(JSON.parse(saved));
  }, [status, router]);

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  const bmi       = computeBMI(form.height_cm, form.weight_kg);
  const bmiInfo   = bmiLabel(bmi);
  const bpInfo    = bpLabel(form.systolic_bp, form.diastolic_bp);

  const isValid = () => (
    form.systolic_bp && form.diastolic_bp &&
    form.heart_disease !== '' &&
    form.avg_glucose_level &&
    form.height_cm && form.weight_kg
  );

  const handleNext = () => {
    sessionStorage.setItem('skriningStep2', JSON.stringify({ ...form, bmi: bmi?.toFixed(2) }));
    router.push('/skrining/step3');
  };

  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 pt-6 pb-32 flex flex-col gap-6 min-h-screen">
        <StepIndicator steps={STEPS} current={1} />

        <div className="flex flex-col gap-1">
          <h1 className="text-title font-bold text-primary">Riwayat Kesehatan</h1>
          <p className="text-body text-muted">Langkah 2 dari 3</p>
        </div>

        <div className="flex flex-col gap-6">
          {/* Tekanan darah sistolik */}
          <InputField
            label="Tekanan Darah Sistolik"
            id="systolic_bp"
            type="number"
            value={form.systolic_bp}
            onChange={set('systolic_bp')}
            placeholder="Contoh: 130"
            unit="mmHg"
            hint="Angka pertama pada alat tensi darah (angka atas)"
            required
            min={50} max={300}
            validate={(v) => !v ? 'Wajib diisi' : (v < 50 || v > 300) ? 'Nilai tidak valid (50–300)' : null}
            icon="🫀"
          />

          {/* Tekanan darah diastolik */}
          <InputField
            label="Tekanan Darah Diastolik"
            id="diastolic_bp"
            type="number"
            value={form.diastolic_bp}
            onChange={set('diastolic_bp')}
            placeholder="Contoh: 85"
            unit="mmHg"
            hint="Angka kedua pada alat tensi darah (angka bawah)"
            required
            min={30} max={200}
            validate={(v) => !v ? 'Wajib diisi' : (v < 30 || v > 200) ? 'Nilai tidak valid (30–200)' : null}
            icon="🩺"
            derived={bpInfo}
          />

          {/* Penyakit jantung */}
          <RadioGroup
            label="Riwayat Penyakit Jantung"
            name="heart_disease"
            value={form.heart_disease}
            onChange={set('heart_disease')}
            required
            icon="❤️"
            options={[
              { value: '0', label: 'Tidak Ada', icon: '✅' },
              { value: '1', label: 'Ada / Pernah Didiagnosis', icon: '⚠️' },
            ]}
          />

          {/* Gula darah */}
          <InputField
            label="Kadar Gula Darah"
            id="avg_glucose_level"
            type="number"
            value={form.avg_glucose_level}
            onChange={set('avg_glucose_level')}
            placeholder="Contoh: 120"
            unit="mg/dL"
            hint="Gula darah rata-rata (puasa atau acak). Normal: 70–140 mg/dL"
            required
            min={40} max={600}
            validate={(v) => !v ? 'Wajib diisi' : (v < 40 || v > 600) ? 'Nilai tidak valid' : null}
            icon="🍬"
          />

          <div className="border-t-2 border-border pt-2">
            <p className="text-small font-semibold text-muted mb-4">
              📏 IMT dihitung otomatis dari tinggi & berat badan
            </p>

            {/* Tinggi badan */}
            <div className="flex flex-col gap-5">
              <InputField
                label="Tinggi Badan"
                id="height_cm"
                type="number"
                value={form.height_cm}
                onChange={set('height_cm')}
                placeholder="Contoh: 160"
                unit="cm"
                required
                min={50} max={250}
                validate={(v) => !v ? 'Wajib diisi' : (v < 50 || v > 250) ? 'Nilai tidak valid' : null}
                icon="📏"
              />

              {/* Berat badan */}
              <InputField
                label="Berat Badan"
                id="weight_kg"
                type="number"
                value={form.weight_kg}
                onChange={set('weight_kg')}
                placeholder="Contoh: 65"
                unit="kg"
                required
                min={10} max={300}
                validate={(v) => !v ? 'Wajib diisi' : (v < 10 || v > 300) ? 'Nilai tidak valid' : null}
                icon="⚖️"
                derived={bmiInfo}
              />
            </div>
          </div>
        </div>

        {/* Navigasi */}
        <div className="flex gap-3 mt-2">
          <Button variant="secondary" onClick={() => router.push('/skrining')} fullWidth={false} className="flex-1">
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
