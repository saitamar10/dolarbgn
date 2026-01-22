// ========================================
// DOLARBUGUN - Haber Detay Sayfası
// %100 SSR + Full SEO (Schema.org)
// PAYLAŞIM BUTONLARI EKLENDİ
// ========================================

import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock, Eye, User, ChevronRight, MessageCircle } from 'lucide-react';
import { getNews, getNewsBySlug } from '@/lib/db';
import ShareButtons, { CompactShareButtons } from '@/components/ShareButtons';

// Site sabitleri
const SITE_URL = 'https://dolarbugun.com';
const SITE_NAME = 'DolarBugün';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Statik parametreler (build time)
export async function generateStaticParams() {
  const news = await getNews();
  return news.map((item) => ({ slug: item.slug }));
}

// Dinamik Metadata
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const news = await getNewsBySlug(slug);

  if (!news) {
    return { title: 'Haber Bulunamadı' };
  }

  const imageUrl = news.image?.startsWith('http')
    ? news.image
    : `${SITE_URL}${news.image || '/images/default-og.jpg'}`;

  return {
    title: news.title,
    description: news.summary,
    keywords: news.tags.join(', '),
    openGraph: {
      type: 'article',
      title: news.title,
      description: news.summary,
      url: `${SITE_URL}/haber/${news.slug}`,
      images: [{ url: imageUrl, alt: news.title, width: 1200, height: 630 }],
      publishedTime: news.date,
      siteName: SITE_NAME,
    },
    twitter: {
      card: 'summary_large_image',
      title: news.title,
      description: news.summary,
      images: [imageUrl],
    },
    alternates: {
      canonical: `${SITE_URL}/haber/${news.slug}`,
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
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default async function HaberDetayPage({ params }: PageProps) {
  const { slug } = await params;
  const news = await getNewsBySlug(slug);

  if (!news) {
    notFound();
  }

  const articleUrl = `${SITE_URL}/haber/${news.slug}`;

  // Breadcrumb verileri
  const breadcrumbs = [
    { name: 'Ana Sayfa', url: SITE_URL },
    { name: news.tags[0] || 'Haberler', url: `${SITE_URL}/${news.tags[0]?.toLowerCase() || 'ekonomi'}` },
    { name: news.title, url: articleUrl },
  ];

  // NewsArticle Schema
  const newsArticleSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: news.title,
    description: news.summary,
    image: [news.image?.startsWith('http') ? news.image : `${SITE_URL}${news.image}`],
    datePublished: news.date,
    dateModified: news.date,
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo.png` },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    keywords: news.tags.join(', '),
  };

  // BreadcrumbList Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <>
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(newsArticleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <article className="bg-white">
        {/* Breadcrumb */}
        <div className="bg-gray-50 border-b">
          <div className="max-w-4xl mx-auto px-4 py-3">
            <nav className="flex items-center gap-2 text-sm text-gray-500">
              <Link href="/" className="hover:text-blue-800">Ana Sayfa</Link>
              <ChevronRight className="w-4 h-4 text-gray-300" />
              <Link href={`/${news.tags[0]?.toLowerCase() || 'ekonomi'}`} className="hover:text-blue-800">
                {news.tags[0] || 'Ekonomi'}
              </Link>
              <ChevronRight className="w-4 h-4 text-gray-300" />
              <span className="text-gray-700 truncate max-w-[200px]">{news.title}</span>
            </nav>
          </div>
        </div>

        {/* Başlık Bölümü */}
        <header className="max-w-4xl mx-auto px-4 py-8">
          <span className="inline-block px-3 py-1 bg-red-600 text-white text-xs font-bold uppercase rounded mb-4">
            {news.tags[0] || 'Ekonomi'}
          </span>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            {news.title}
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed mb-6">
            {news.summary}
          </p>

          {/* Meta bilgiler ve Kompakt Paylaşım Butonları */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b">
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" />
                {SITE_NAME} Editör
              </span>
              <span className="text-gray-300">|</span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {formatDate(news.date)}
              </span>
              <span className="text-gray-300">|</span>
              <span className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                {(news.viewCount || Math.floor(Math.random() * 5000 + 1000)).toLocaleString('tr-TR')} görüntüleme
              </span>
            </div>

            {/* Başlık Altı Kompakt Paylaşım Butonları */}
            <CompactShareButtons url={articleUrl} title={news.title} />
          </div>
        </header>

        {/* Ana Resim */}
        <div className="max-w-5xl mx-auto px-4 mb-8">
          <figure className="relative aspect-[21/9] bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl overflow-hidden">
            {news.image && news.image.startsWith('http') ? (
              <img
                src={news.image}
                alt={news.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-white/20">
                <div className="text-center">
                  <svg className="w-20 h-20 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            )}
            <figcaption className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
              <p className="text-white text-sm">{news.title}</p>
            </figcaption>
          </figure>
        </div>

        {/* Haber İçeriği */}
        <div className="max-w-4xl mx-auto px-4">
          <div
            className="news-content prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: news.content }}
          />

          {/* Etiketler */}
          <div className="mt-8 pt-6 border-t">
            <span className="text-sm font-semibold text-gray-700 mr-3">Etiketler:</span>
            {news.tags.map((tag) => (
              <Link
                key={tag}
                href={`/${tag.toLowerCase()}`}
                className="inline-block px-3 py-1 mr-2 mb-2 text-xs font-medium bg-gray-100 text-gray-700 rounded-full hover:bg-blue-100 hover:text-blue-800 transition-colors"
              >
                #{tag}
              </Link>
            ))}
          </div>

          {/* İçerik Sonu Tam Paylaşım Butonları */}
          <div className="mt-8 py-6 border-t border-b">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Bu haberi paylaşın:</h3>
            <ShareButtons url={articleUrl} title={news.title} />
          </div>
        </div>

        {/* Yorum Formu (Görsel) */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6">
            <MessageCircle className="w-5 h-5" />
            Yorum Yap
          </h3>

          <form className="bg-gray-50 rounded-xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Adınız *"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                placeholder="E-posta *"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <textarea
              rows={4}
              placeholder="Yorumunuz..."
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-blue-800 text-white font-medium rounded-lg hover:bg-blue-900 transition-colors"
            >
              Yorum Gönder
            </button>
          </form>
        </div>
      </article>
    </>
  );
}
