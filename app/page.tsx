// ========================================
// DOLARBUGUN - Tam Teşekküllü Ekonomi Portali
// Canlı Kur Barı + Kategori Blokları + En Çok Okunanlar
// ========================================

import { Metadata } from 'next';
import Link from 'next/link';
import { TrendingUp, Clock, ChevronRight, Rss, Eye, Flame, BarChart3 } from 'lucide-react';
import { getNews } from '@/lib/db';
import { siteConfig } from '@/config/site';
import HeadlineSlider from '@/components/HeadlineSlider';
import ExchangeRatesWidget from '@/components/ExchangeRatesWidget';
import { getExchangeRates } from '@/lib/services/exchange-rate-service';
import { getGoldPrices } from '@/lib/services/gold-price-service';

// Sayfa metadata
export const metadata: Metadata = {
  title: `${siteConfig.name} - Anlık Dolar, Euro, Altın Kurları ve Ekonomi Haberleri`,
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} - Anlık Dolar, Euro, Altın Kurları`,
    description: siteConfig.description,
    url: siteConfig.url,
    type: 'website',
  },
};

// Force dynamic - her istekte yeniden render
export const dynamic = 'force-dynamic';
export const revalidate = 0;

// Tarih formatlayıcı
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);

  if (diffMins < 60) return `${diffMins} dakika önce`;
  if (diffHours < 24) return `${diffHours} saat önce`;

  return date.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
  });
}

// Organization Schema
function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo.png`,
    description: siteConfig.description,
    sameAs: Object.values(siteConfig.social),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// Canlı Kur Barı Bileşeni
async function LiveRatesBar() {
  const [rates, goldPrices] = await Promise.all([
    getExchangeRates(),
    getGoldPrices()
  ]);

  const items = [
    { name: 'USD/TRY', value: rates.USD?.selling || 0, change: rates.USD?.changePercent || 0 },
    { name: 'EUR/TRY', value: rates.EUR?.selling || 0, change: rates.EUR?.changePercent || 0 },
    { name: 'Gram Altın', value: goldPrices.gramTry, change: goldPrices.changePercent },
    { name: 'BIST 100', value: 9850, change: 0.45 },
    { name: 'Bitcoin', value: 101500, change: 1.2 },
  ];

  return (
    <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white py-2 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between gap-4 overflow-x-auto scrollbar-hide">
          {items.map((item) => (
            <div key={item.name} className="flex items-center gap-2 whitespace-nowrap">
              <span className="text-blue-200 text-sm">{item.name}</span>
              <span className="font-bold">
                {item.name === 'Bitcoin'
                  ? `$${item.value.toLocaleString('tr-TR')}`
                  : item.name === 'BIST 100'
                  ? item.value.toLocaleString('tr-TR')
                  : `₺${item.value.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}`
                }
              </span>
              <span className={`text-xs px-1.5 py-0.5 rounded ${item.change >= 0 ? 'bg-green-500/30 text-green-300' : 'bg-red-500/30 text-red-300'}`}>
                {item.change >= 0 ? '▲' : '▼'} {Math.abs(item.change).toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Kategori Haberleri Bileşeni
function CategoryNewsSection({ title, icon, news, categorySlug }: {
  title: string;
  icon: React.ReactNode;
  news: any[];
  categorySlug: string
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b bg-gray-50">
        <h3 className="font-bold text-gray-900 flex items-center gap-2">
          {icon}
          {title}
        </h3>
        <Link href={`/${categorySlug}`} className="text-blue-600 text-sm hover:underline flex items-center">
          Tümü <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="divide-y divide-gray-100">
        {news.slice(0, 4).map((item, idx) => (
          <Link key={item.id} href={`/haber/${item.slug}`} className="block p-4 hover:bg-gray-50 transition-colors">
            <div className="flex gap-3">
              <span className="text-2xl font-bold text-gray-200">{idx + 1}</span>
              <div>
                <h4 className="text-sm font-medium text-gray-900 line-clamp-2 hover:text-blue-800">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-500 mt-1">{formatDate(item.date)}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// En Çok Okunanlar Bileşeni
function MostReadSection({ news }: { news: any[] }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 border-b bg-gradient-to-r from-red-50 to-orange-50">
        <h3 className="font-bold text-gray-900 flex items-center gap-2">
          <Flame className="w-5 h-5 text-red-500" />
          En Çok Okunanlar
        </h3>
      </div>
      <div className="divide-y divide-gray-100">
        {news.slice(0, 5).map((item, idx) => (
          <Link key={item.id} href={`/haber/${item.slug}`} className="flex items-start gap-3 p-4 hover:bg-gray-50 transition-colors">
            <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${idx < 3 ? 'bg-red-500' : 'bg-gray-400'}`}>
              {idx + 1}
            </span>
            <div className="min-w-0">
              <h4 className="text-sm font-medium text-gray-900 line-clamp-2">
                {item.title}
              </h4>
              <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                <Eye className="w-3 h-3" />
                {(item.viewCount || Math.floor(Math.random() * 5000 + 1000)).toLocaleString('tr-TR')}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// Günün Yorumu Bileşeni
function DailyAnalysisSection({ dolarNews, altinNews }: { dolarNews: any; altinNews: any }) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {dolarNews && (
        <Link href={`/haber/${dolarNews.slug}`} className="group">
          <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-xl p-6 text-white">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">💵</span>
              <span className="text-sm font-medium bg-white/20 px-2 py-1 rounded">Günün Dolar Yorumu</span>
            </div>
            <h3 className="font-bold text-lg group-hover:underline line-clamp-2">{dolarNews.title}</h3>
            <p className="text-green-100 text-sm mt-2 line-clamp-2">{dolarNews.summary}</p>
          </div>
        </Link>
      )}
      {altinNews && (
        <Link href={`/haber/${altinNews.slug}`} className="group">
          <div className="bg-gradient-to-br from-yellow-500 to-amber-600 rounded-xl p-6 text-white">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🥇</span>
              <span className="text-sm font-medium bg-white/20 px-2 py-1 rounded">Günün Altın Yorumu</span>
            </div>
            <h3 className="font-bold text-lg group-hover:underline line-clamp-2">{altinNews.title}</h3>
            <p className="text-yellow-100 text-sm mt-2 line-clamp-2">{altinNews.summary}</p>
          </div>
        </Link>
      )}
    </div>
  );
}

export default async function HomePage() {
  // SSR'da veri çekimi
  const allNews = await getNews();
  const headlineNews = allNews.slice(0, 10);
  const latestNews = allNews.slice(0, 8);

  // Kategori bazlı haberler
  const dovizNews = allNews.filter(n => n.tags?.some((t: string) => ['dolar', 'euro', 'doviz', 'kur'].includes(t.toLowerCase())));
  const altinNews = allNews.filter(n => n.tags?.some((t: string) => ['altın', 'altin', 'gold', 'gram'].includes(t.toLowerCase())));
  const borsaNews = allNews.filter(n => n.tags?.some((t: string) => ['borsa', 'bist', 'hisse'].includes(t.toLowerCase())));

  // Günün yorumları
  const dolarYorum = dovizNews[0];
  const altinYorum = altinNews[0];

  return (
    <>
      {/* Schema.org */}
      <OrganizationSchema />

      {/* Canlı Kur Barı */}
      <LiveRatesBar />

      {/* Sürmanşet */}
      <HeadlineSlider news={headlineNews} />

      {/* Ana İçerik */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Sol Kolon - Haberler */}
            <div className="lg:col-span-2 space-y-8">
              {/* Son Haberler */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-red-600" />
                    Son Haberler
                  </h2>
                  <Link href="/ekonomi" className="text-blue-600 hover:underline text-sm flex items-center gap-1">
                    Tümünü Gör <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {latestNews.map((news) => (
                    <Link key={news.id} href={`/haber/${news.slug}`} className="group">
                      <article className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                        {/* Resim Alanı */}
                        <div className="relative aspect-[16/10] bg-gradient-to-br from-blue-800 to-blue-600 overflow-hidden">
                          {news.image && news.image.startsWith('http') ? (
                            <img src={news.image} alt={news.title} className="w-full h-full object-cover" />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-white/20">
                              <BarChart3 className="w-12 h-12" />
                            </div>
                          )}
                          <span className="absolute top-2 left-2 px-2 py-1 bg-red-600 text-white text-xs font-bold rounded">
                            {news.tags?.[0] || 'Ekonomi'}
                          </span>
                        </div>

                        {/* İçerik */}
                        <div className="p-4">
                          <h3 className="text-base font-semibold text-gray-900 group-hover:text-blue-800 line-clamp-2 mb-2">
                            {news.title}
                          </h3>
                          <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                            {news.summary}
                          </p>
                          <div className="flex items-center text-xs text-gray-500">
                            <Clock className="w-3 h-3 mr-1" />
                            {formatDate(news.date)}
                          </div>
                        </div>
                      </article>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Günün Yorumları */}
              <DailyAnalysisSection dolarNews={dolarYorum} altinNews={altinYorum} />

              {/* Kategori Blokları */}
              <div className="grid md:grid-cols-2 gap-6">
                <CategoryNewsSection
                  title="Döviz Haberleri"
                  icon={<span>💱</span>}
                  news={dovizNews}
                  categorySlug="doviz"
                />
                <CategoryNewsSection
                  title="Altın Haberleri"
                  icon={<span>🥇</span>}
                  news={altinNews}
                  categorySlug="altin"
                />
              </div>
            </div>

            {/* Sağ Kolon - Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Canlı Kur Widget */}
              <ExchangeRatesWidget />

              {/* En Çok Okunanlar */}
              <MostReadSection news={allNews} />

              {/* RSS Aboneliği */}
              <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-xl p-6 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <Rss className="w-6 h-6" />
                  <h3 className="font-bold text-lg">RSS ile Takip Et</h3>
                </div>
                <p className="text-sm text-orange-100 mb-4">
                  Haberleri RSS okuyucunuzda takip edin
                </p>
                <div className="space-y-2">
                  <a href="/rss.xml" className="block px-4 py-2 bg-white/20 rounded-lg text-sm hover:bg-white/30 transition-colors">
                    📰 Tüm Haberler
                  </a>
                  <a href="/feed/doviz" className="block px-4 py-2 bg-white/20 rounded-lg text-sm hover:bg-white/30 transition-colors">
                    💱 Döviz Haberleri
                  </a>
                  <a href="/feed/altin" className="block px-4 py-2 bg-white/20 rounded-lg text-sm hover:bg-white/30 transition-colors">
                    🥇 Altın Haberleri
                  </a>
                </div>
              </div>

              {/* Yasal Uyarı */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <p className="text-xs text-yellow-800">
                  <strong>Uyarı:</strong> Bu sitedeki bilgiler yatırım tavsiyesi değildir.
                  Yatırım kararlarınızı vermeden önce uzman görüşü alınız.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
