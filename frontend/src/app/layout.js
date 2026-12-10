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

const SITE_TITLE = 'DeteksiStroke — Platform Deteksi Dini Risiko Stroke untuk Lansia';
const SITE_DESC =
  'Platform skrining dan deteksi dini risiko stroke berbasis kecerdasan buatan (Random Forest & SHAP) dengan prinsip ergonomi kognitif lansia (WCAG AAA). Penelitian Program Studi Teknologi Informasi, Universitas \'Aisyiyah (UNISA) Yogyakarta.';

export const metadata = {
  title: {
    default: SITE_TITLE,
    template: '%s | DeteksiStroke — Prodi TI UNISA Yogyakarta',
  },
  description: SITE_DESC,
  keywords: [
    'DeteksiStroke',
    'deteksi dini stroke',
    'skrining stroke lansia',
    'risiko stroke',
    'ergonomi kognitif lansia',
    'Random Forest stroke',
    'SHAP Explainable AI',
    'Kader Aisyiyah',
    'Prodi Teknologi Informasi UNISA Yogyakarta',
    'Universitas Aisyiyah Yogyakarta',
    'WCAG AAA kesehatan lansia',
  ],
  authors: [
    { name: "Program Studi Teknologi Informasi — Universitas 'Aisyiyah (UNISA) Yogyakarta" },
  ],
  creator: "Program Studi Teknologi Informasi UNISA Yogyakarta",
  publisher: "Universitas 'Aisyiyah (UNISA) Yogyakarta",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    title: SITE_TITLE,
    description: SITE_DESC,
    siteName: 'DeteksiStroke — Prodi TI UNISA Yogyakarta',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESC,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#003366',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'DeteksiStroke',
  alternateName: 'Platform Deteksi Dini Risiko Stroke untuk Lansia',
  description: SITE_DESC,
  applicationCategory: 'HealthApplication',
  operatingSystem: 'Web',
  inLanguage: 'id',
  author: {
    '@type': 'EducationalOrganization',
    name: "Program Studi Teknologi Informasi, Universitas 'Aisyiyah (UNISA) Yogyakarta",
  },
};

export default async function RootLayout({ children }) {
  const session = await getServerSession(authOptions);
  return (
    <html lang="id" className={inter.variable}>
      <body className="bg-bg text-text antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SessionProvider session={session}>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
