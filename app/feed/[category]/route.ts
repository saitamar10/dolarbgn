// ========================================
// DOLARBUGUN - Kategori Bazlı RSS Feed
// /feed/[category] için dinamik RSS
// ========================================

import { getNews } from '@/lib/db';
import { siteConfig } from '@/config/site';

interface RouteParams {
  params: Promise<{ category: string }>;
}

// Desteklenen kategoriler
const categoryMap: Record<string, string[]> = {
  'doviz': ['Dolar', 'Euro', 'Döviz', 'Döviz Kuru', 'TL'],
  'altin': ['Altın', 'Gram Altın', 'Ons Altın', 'Çeyrek Altın'],
  'borsa': ['Borsa', 'BIST', 'Hisse', 'Endeks'],
  'kripto': ['Bitcoin', 'Kripto', 'BTC', 'Ethereum', 'Kripto Para'],
  'ekonomi': ['Ekonomi', 'TCMB', 'Faiz', 'Enflasyon', 'Fed'],
};

export async function GET(request: Request, { params }: RouteParams) {
  const { category } = await params;
  const categoryTags = categoryMap[category.toLowerCase()];

  if (!categoryTags) {
    return new Response('Kategori bulunamadı', { status: 404 });
  }

  const news = getNews();
  const filteredNews = news.filter((item) =>
    item.tags.some((tag) =>
      categoryTags.some((catTag) => tag.toLowerCase().includes(catTag.toLowerCase()))
    )
  );
  const limitedNews = filteredNews.slice(0, 30);

  const categoryName = siteConfig.categories.find(c => c.slug === category)?.name || category;

  const rssItems = limitedNews.map((item) => {
    const pubDate = new Date(item.date).toUTCString();
    const link = `${siteConfig.url}/haber/${item.slug}`;

    const description = item.summary
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    const title = item.title
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    return `
    <item>
      <title>${title}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${description}</description>
      <pubDate>${pubDate}</pubDate>
      <category>${item.tags[0] || categoryName}</category>
    </item>`;
  }).join('');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${siteConfig.name} - ${categoryName} Haberleri</title>
    <link>${siteConfig.url}/${category}</link>
    <description>${categoryName} kategorisindeki en güncel haberler</description>
    <language>tr-TR</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteConfig.url}/feed/${category}" rel="self" type="application/rss+xml"/>
    <ttl>60</ttl>
    ${rssItems}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
}

// Statik parametreler
export async function generateStaticParams() {
  return Object.keys(categoryMap).map((category) => ({ category }));
}
