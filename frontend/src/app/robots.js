export default function robots() {
  const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/profil'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
