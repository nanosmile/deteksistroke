'use client';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Button from '@/components/Button';
import FamilyModeToggle from '@/components/FamilyModeToggle';
import Navbar from '@/components/Navbar';

export default function BerandaPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [familyMode, setFamilyMode] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') router.replace('/login');
    // Hanya redirect ke profil jika profileCompleted bernilai false eksplisit dan belum ada no_whatsapp
    if (
      status === 'authenticated' &&
      session?.profileCompleted === false &&
      !session?.backendUser?.no_whatsapp
    ) {
      router.replace('/profil');
    }
  }, [status, session, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-body text-muted animate-pulse">Memuat...</p>
      </div>
    );
  }

  const handleMulai = () => {
    if (familyMode) {
      sessionStorage.setItem('familyMode', 'true');
    } else {
      sessionStorage.removeItem('familyMode');
    }
    router.push('/skrining');
  };

  const user = session?.backendUser;

  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 pt-8 pb-28 flex flex-col gap-8 min-h-screen">

        {/* Salam */}
        {user?.nama && (
          <div className="bg-blue-50 border-2 border-primary/20 rounded-xl2 px-5 py-4 flex items-center gap-3">
            <span className="text-2xl" aria-hidden="true">👋</span>
            <p className="text-body font-medium text-primary">
              Halo, <strong>{user.nama}</strong>!
            </p>
          </div>
        )}

        {/* Hero */}
        <section className="flex flex-col items-center text-center gap-4 py-4">
          <div className="text-8xl" role="img" aria-label="Otak">🧠</div>
          <h1 className="text-title font-bold text-primary">DeteksiStroke</h1>
          <h2 className="text-heading font-semibold text-text">
            Deteksi Dini Risiko Stroke
          </h2>
          <p className="text-body text-muted max-w-sm">
            Cek risiko stroke Anda dalam <strong>3 langkah mudah</strong> menggunakan
            teknologi kecerdasan buatan. Hasil tersedia dalam hitungan detik.
          </p>
        </section>

        {/* Langkah-langkah */}
        <section className="flex flex-col gap-3">
          {[
            { n: '1', icon: '📝', text: 'Isi data diri & kesehatan' },
            { n: '2', icon: '🤖', text: 'AI menganalisis risiko Anda' },
            { n: '3', icon: '📊', text: 'Dapatkan hasil & saran' },
          ].map((s) => (
            <div key={s.n} className="flex items-center gap-4 card py-4">
              <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-body flex-shrink-0">
                {s.n}
              </div>
              <span className="text-2xl" aria-hidden="true">{s.icon}</span>
              <p className="text-body font-medium">{s.text}</p>
            </div>
          ))}
        </section>

        {/* Mode Keluarga */}
        <FamilyModeToggle enabled={familyMode} onChange={setFamilyMode} />

        {/* CTA */}
        <Button onClick={handleMulai} icon="🔍">
          Mulai Skrining
        </Button>

        {/* Disclaimer */}
        <p className="text-small text-muted text-center pb-2">
          ⚕️ Hasil bukan pengganti diagnosis dokter. Konsultasikan dengan tenaga kesehatan.
        </p>
      </main>
    </>
  );
}
