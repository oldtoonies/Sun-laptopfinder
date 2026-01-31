import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/admin/'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        crawlDelay: 0.5,
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        crawlDelay: 0.5,
      },
      {
        userAgent: ['AhrefsBot', 'SemrushBot', 'MJ12bot'],
        crawlDelay: 2,
      },
    ],
    sitemap: 'https://laptopfinderai.com/sitemap.xml',
    host: 'https://laptopfinderai.com',
  }
}
