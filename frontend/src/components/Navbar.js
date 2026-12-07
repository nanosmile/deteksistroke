'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { clsx } from 'clsx';
import Image from 'next/image';

const NAV_ITEMS = [
  { href: '/',         label: 'Beranda',  icon: '🏠' },
  { href: '/skrining', label: 'Skrining', icon: '🔍' },
  { href: '/riwayat',  label: 'Riwayat',  icon: '📋' },
  { href: '/edukasi',  label: 'Edukasi',  icon: '📚' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <>
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-primary text-white shadow-md">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-heading">
            <span aria-hidden="true">🧠</span>
            <span>DeteksiStroke</span>
          </Link>
          {session?.backendUser && (
            <div className="flex items-center gap-3">
              {session.backendUser.photo_url && (
                <Image
                  src={session.backendUser.photo_url}
                  alt="Foto profil"
                  width={36} height={36}
                  className="rounded-full border-2 border-white/40"
                />
              )}
              <button
                onClick={() => signOut({ callbackUrl: '/login' })}
                className="text-small font-medium text-white/80 hover:text-white underline"
              >
                Keluar
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Bottom nav */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-border"
        aria-label="Navigasi utama"
      >
        <div className="max-w-2xl mx-auto flex">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  'flex-1 flex flex-col items-center justify-center gap-1 py-3 min-h-touch transition-colors',
                  active ? 'text-primary font-semibold' : 'text-muted hover:text-primary'
                )}
                aria-current={active ? 'page' : undefined}
              >
                <span className="text-2xl" aria-hidden="true">{item.icon}</span>
                <span className="text-small">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
