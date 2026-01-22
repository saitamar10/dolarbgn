// ========================================
// DOLARBUGUN - Dinamik Kategori Sayfası
// /[category] için (doviz, altin, borsa, kripto, ekonomi)
// ========================================

import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Clock, TrendingUp, Rss } from 'lucide-react';
import { getNews } from '@/lib/db';
import { siteConfig } from '@/config/site';
import ExchangeRatesWidget from '@/components/ExchangeRatesWidget';

interface PageProps {
  params: Promise<{ category: string }>;
}

// Kategori eşleştirmeleri
const categoryConfig: Record<string, { name: string; description: string; tags: string[]; icon: string }> = {
  'doviz': {
    name: 'Döviz Haberleri',
    description: 'Dolar, Euro ve döviz piyasası haberleri. Güncel kur bilgileri ve piyasa analizleri.',
    tags: ['Dolar', 'Euro', 'Döviz', 'Döviz Kuru', 'TL', 'Sterlin'],
    icon: '💱',
  },
  'altin': {
    name: 'Altın Haberleri',
    description: 'Gram altın, çeyrek altın ve ons altın fiyatları. Değerli maden haberleri ve analizleri.',
    tags: ['Altın', 'Gram Altın', 'Ons Altın', 'Çeyrek Altın', 'Değerli Maden'],
    icon: '🥇',
  },
  'borsa': {
    name: 'Borsa Haberleri',
    description: 'BIST 100, hisse senetleri ve borsa haberleri. Güncel endeks verileri ve analizler.',
    tags: ['Borsa', 'BIST', 'Hisse', 'Endeks', 'BIST100'],
    icon: '📈',
  },
  'kripto': {
    name: 'Kripto Para Haberleri',
    description: 'Bitcoin, Ethereum ve kripto para haberleri. Güncel coin fiyatları ve piyasa analizleri.',
    tags: ['Bitcoin', 'Kripto', 'BTC', 'Ethereum', 'Kripto Para', 'Coin'],
    icon: '₿',
  },
  'ekonomi': {
    name: 'Ekonomi Haberleri',
    description: 'Türkiye ve dünya ekonomisi haberleri. Merkez bankası kararları, enflasyon ve faiz haberleri.',
    tags: ['Ekonomi', 'TCMB', 'Faiz', 'Enflasyon', 'Fed', 'Merkez Bankası'],
    icon: '🏦',
  },
};

// Statik parametreler
export async function generateStaticParams() {
  return Object.keys(categoryConfig).map((category) => ({ category }));
}

// Dinamik Metadata
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const config = categoryConfig[category];

  if (!config) {
    return { title: 'Kategori Bulunamadı' };
  }

  return {
    title: config.name,
    description: config.description,
    keywords: config.tags.join(', '),
    alternates: {
      canonical: `${siteConfig.url}/${category}`,
    },
    openGraph: {
      title: `${config.name} | ${siteConfig.name}`,
      description: config.description,
      url: `${siteConfig.url}/${category}`,
      type: 'website',
    },
  };
}

// Tarih formatlayıcı
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const config = categoryConfig[category];

  if (!config) {
    notFound();
  }

  // Haberleri filtrele
  const allNews = getNews();
  const filteredNews = allNews.filter((news) =>
    news.tags.some((tag) =>
      config.tags.some((catTag) => tag.toLowerCase().includes(catTag.toLowerCase()))
    )
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">{config.icon}</span>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">{config.name}</h1>
              <p className="text-blue-200 mt-2">{config.description}</p>
            </div>
          </div>
          {/* RSS Link */}
          <a
            href={`/feed/${category}`}
            className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-white/20 rounded-lg text-sm hover:bg-white/30 transition-colors"
          >
            <Rss className="w-4 h-4" />
            RSS Feed
          </a>
        </div>
      </div>

      {/* İçerik */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Haberler */}
          <div className="lg:col-span-2">
            {filteredNews.length === 0 ? (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <p className="text-gray-500 text-lg">Bu kategoride henüz haber bulunmuyor.</p>
                <Link href="/" className="inline-block mt-4 text-blue-600 hover:underline">
                  Ana sayfaya dön
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredNews.map((news, index) => (
                  <Link key={news.id} href={`/haber/${news.slug}`} className="block group">
                    <article className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow ${index === 0 ? 'border-l-4 border-red-600' : ''}`}>
                      <div className="flex flex-col md:flex-row">
                        {/* Görsel */}
                        <div className="md:w-1/3 aspect-video md:aspect-square bg-gradient-to-br from-blue-800 to-blue-600 flex items-center justify-center">
                          <span className="text-4xl text-white/30">{config.icon}</span>
                        </div>

                        {/* İçerik */}
                        <div className="md:w-2/3 p-6">
                          {index === 0 && (
                            <span className="inline-block px-3 py-1 bg-red-600 text-white text-xs font-bold rounded mb-3">
                              ÖNE ÇIKAN
                            </span>
                          )}
                          <h2 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                            {news.title}
                          </h2>
                          <p className="text-gray-600 line-clamp-2 mb-4">
                            {news.summary}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {formatDate(news.date)}
                            </span>
                            <span className="flex items-center gap-1">
                              <TrendingUp className="w-4 h-4" />
                              {news.tags[0]}
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Kur Widget */}
            <ExchangeRatesWidget />

            {/* Diğer Kategoriler */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Diğer Kategoriler</h3>
              <div className="space-y-2">
                {Object.entries(categoryConfig)
                  .filter(([slug]) => slug !== category)
                  .map(([slug, cat]) => (
                    <Link
                      key={slug}
                      href={`/${slug}`}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <span className="text-2xl">{cat.icon}</span>
                      <span className="font-medium text-gray-700">{cat.name}</span>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
