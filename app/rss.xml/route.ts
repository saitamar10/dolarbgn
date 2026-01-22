// ========================================
// DOLARBUGUN - RSS Feed Endpoint
// Tüm haberler için ana RSS feed
// ========================================

import { getNews } from '@/lib/db';
import { siteConfig } from '@/config/site';

export async function GET() {
  const news = getNews();
  const limit = siteConfig.api.rssLimit || 50;
  const limitedNews = news.slice(0, limit);

  const rssItems = limitedNews.map((item) => {
    const pubDate = new Date(item.date).toUTCString();
    const link = `${siteConfig.url}/haber/${item.slug}`;

    // HTML içeriği temizle (RSS için)
    const description = item.summary
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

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
      <category>${item.tags[0] || 'Ekonomi'}</category>
      ${item.image ? `<enclosure url="${siteConfig.url}${item.image}" type="image/jpeg" />` : ''}
    </item>`;
  }).join('');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${siteConfig.name} - Ekonomi Haberleri</title>
    <link>${siteConfig.url}</link>
    <description>${siteConfig.description}</description>
    <language>tr-TR</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteConfig.url}/rss.xml" rel="self" type="application/rss+xml"/>
    <image>
      <url>${siteConfig.url}/images/logo.png</url>
      <title>${siteConfig.name}</title>
      <link>${siteConfig.url}</link>
    </image>
    <copyright>© ${new Date().getFullYear()} ${siteConfig.name}. Tüm hakları saklıdır.</copyright>
    <managingEditor>${siteConfig.contact.email}</managingEditor>
    <webMaster>${siteConfig.contact.email}</webMaster>
    <ttl>60</ttl>
    ${rssItems}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=300',
    },
  });
}
