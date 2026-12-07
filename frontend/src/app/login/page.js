'use client';
import { signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'authenticated') {
      if (session?.profileCompleted === false) router.replace('/profil');
      else router.replace('/');
    }
  }, [status, session, router]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 bg-gradient-to-b from-blue-50 to-white gap-8">
      {/* Logo */}
      <div className="flex flex-col items-center gap-3">
        <span className="text-9xl" role="img" aria-label="Otak">🧠</span>
        <h1 className="text-title font-bold text-primary text-center">DeteksiStroke</h1>
        <p className="text-body text-muted text-center max-w-xs">
          Platform deteksi dini risiko stroke untuk lansia & Kader Aisyiyah
        </p>
      </div>

      {/* Login card */}
      <div className="card w-full max-w-sm flex flex-col gap-6">
        <div className="text-center">
          <h2 className="text-heading font-semibold text-text">Masuk ke Aplikasi</h2>
          <p className="text-body text-muted mt-1">Gunakan akun Google Anda</p>
        </div>

        <button
          onClick={() => signIn('google', { callbackUrl: '/' })}
          className="flex items-center justify-center gap-4 w-full min-h-touch
                     border-2 border-border rounded-xl2 px-6
                     bg-white hover:bg-surface
                     font-semibold text-body text-text
                     transition-all duration-200 active:scale-95
                     focus:outline-none focus:ring-4 focus:ring-primary/30 shadow-sm"
        >
          {/* Google logo */}
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Masuk dengan Google
        </button>

        <p className="text-small text-muted text-center">
          Dengan masuk, Anda menyetujui penggunaan data untuk keperluan skrining kesehatan.
        </p>
      </div>

      {/* Disclaimer */}
      <p className="text-small text-muted text-center max-w-xs">
        ⚕️ Hasil skrining bukan pengganti diagnosis tenaga medis profesional.
      </p>
    </main>
  );
}
