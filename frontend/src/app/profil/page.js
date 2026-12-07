'use client';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import InputField from '@/components/InputField';
import { apiPut } from '@/lib/api';

export default function ProfilPage() {
  const { data: session, update } = useSession();
  const router = useRouter();
  const [form, setForm] = useState({
    nama:        session?.backendUser?.nama || '',
    no_whatsapp: session?.backendUser?.no_whatsapp || '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const validateNama   = (v) => !v.trim() ? 'Nama tidak boleh kosong' : null;
  const validateWA     = (v) => {
    if (!v.trim()) return 'No. WhatsApp tidak boleh kosong';
    if (!/^(\+62|62|0)[0-9]{8,13}$/.test(v.replace(/\s/g, '')))
      return 'Format no. WhatsApp tidak valid (contoh: 08123456789)';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (validateNama(form.nama) || validateWA(form.no_whatsapp)) {
      setError('Mohon lengkapi semua data dengan benar.');
      return;
    }
    setLoading(true);
    try {
      await apiPut('/api/user/profile', form, session?.backendToken);
      await update({
        profileCompleted: true,
        nama: form.nama,
        no_whatsapp: form.no_whatsapp,
      });
      // Gunakan window.location agar sesi NextAuth terreload penuh ke beranda
      window.location.href = '/';
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-8 bg-gradient-to-b from-blue-50 to-white">
      <div className="card w-full max-w-sm flex flex-col gap-6">
        {/* Header */}
        <div className="text-center">
          <span className="text-6xl" role="img" aria-label="Profil">👤</span>
          <h1 className="text-title font-bold text-primary mt-3">Lengkapi Profil</h1>
          <p className="text-body text-muted mt-2">
            Isi data berikut agar kami dapat menyimpan riwayat skrining Anda.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
          <InputField
            label="Nama Lengkap"
            id="nama"
            type="text"
            value={form.nama}
            onChange={(v) => setForm((f) => ({ ...f, nama: v }))}
            placeholder="Contoh: Siti Rahayu"
            required
            validate={validateNama}
            icon="👤"
          />

          <InputField
            label="No. WhatsApp"
            id="no_whatsapp"
            type="tel"
            value={form.no_whatsapp}
            onChange={(v) => setForm((f) => ({ ...f, no_whatsapp: v }))}
            placeholder="Contoh: 08123456789"
            hint="Digunakan untuk pemberitahuan hasil skrining"
            required
            validate={validateWA}
            icon="📱"
          />

          {error && (
            <div role="alert" className="error-msg text-center">{error}</div>
          )}

          <Button type="submit" disabled={loading} icon="✅">
            {loading ? 'Menyimpan...' : 'Simpan & Lanjutkan'}
          </Button>
        </form>
      </div>
    </main>
  );
}
