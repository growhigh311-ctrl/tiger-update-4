export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api', '/admin', '/_next'],
    },
    sitemap: 'https://mahadevipl.live/sitemap.xml',
  };
}