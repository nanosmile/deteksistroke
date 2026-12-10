export default function sitemap() {
  const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
  const now = new Date();
  return [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/login`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/skrining`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/edukasi`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/riwayat`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
  ];
}
