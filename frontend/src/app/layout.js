import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import SessionProvider from '@/components/SessionProvider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: 'DeteksiStroke – Deteksi Dini Risiko Stroke',
  description: 'Platform deteksi dini risiko stroke berbasis kecerdasan buatan, dirancang untuk lansia dan Kader Aisyiyah.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#003366',
};

export default async function RootLayout({ children }) {
  const session = await getServerSession(authOptions);
  return (
    <html lang="id" className={inter.variable}>
      <body className="bg-bg text-text antialiased">
        <SessionProvider session={session}>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
