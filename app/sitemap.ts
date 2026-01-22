// ========================================
// DOLARBUGUN - Dinamik Sitemap
// JSON'dan haberleri okuyarak sitemap oluşturur
// ========================================

import { MetadataRoute } from 'next';
import { getNews } from '@/lib/db';

const SITE_URL = 'https://dolarbugun.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const news = getNews();

  // Ana sayfa
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/haberler`,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 0.9,
    },
  ];

  // Haber sayfaları
  const newsPages: MetadataRoute.Sitemap = news.map((item) => ({
    url: `${SITE_URL}/haber/${item.slug}`,
    lastModified: new Date(item.date),
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  return [...staticPages, ...newsPages];
}
