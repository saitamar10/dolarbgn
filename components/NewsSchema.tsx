// ========================================
// DOLARBUGUN - NewsSchema Bileşeni
// Google için JSON-LD Yapılandırılmış Veri
// ========================================

import { Article } from '@/types';
import { SITE_URL, SITE_NAME, getArticleCanonicalUrl, getOgImageUrl } from '@/lib/seo-utils';

interface NewsSchemaProps {
  article: Article;
}

/**
 * NewsArticle Schema - Google için JSON-LD
 * Bu bileşen SSR'da render edilir ve Google botları tarafından okunur
 */
export default function NewsSchema({ article }: NewsSchemaProps) {
  const newsArticleSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.summary,
    image: [
      getOgImageUrl(article.image),
    ],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Person',
      name: article.author.name,
      url: `${SITE_URL}/yazar/${article.author.slug}`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/logo.png`,
        width: 600,
        height: 60,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': getArticleCanonicalUrl(article.slug),
    },
    articleSection: article.category.name,
    keywords: article.tags.join(', '),
    wordCount: article.content.replace(/<[^>]*>/g, '').split(/\s+/).length,
    articleBody: article.content.replace(/<[^>]*>/g, ''),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(newsArticleSchema) }}
    />
  );
}

/**
 * BreadcrumbList Schema - Google için navigasyon yapısı
 */
interface BreadcrumbSchemaProps {
  items: { name: string; url: string }[];
}

export function BreadcrumbSchema({ items }: BreadcrumbSchemaProps) {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
    />
  );
}

/**
 * Organization Schema - Ana sayfa için
 */
export function OrganizationSchema() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    description: 'Türkiye\'nin en hızlı ekonomi haber sitesi. Anlık dolar, euro, altın kurları ve piyasa haberleri.',
    foundingDate: '2024',
    sameAs: [
      'https://twitter.com/dolarbugun',
      'https://facebook.com/dolarbugun',
      'https://instagram.com/dolarbugun',
      'https://youtube.com/@dolarbugun',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+90-212-XXX-XXXX',
      contactType: 'customer service',
      areaServed: 'TR',
      availableLanguage: 'Turkish',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'İstanbul',
      addressCountry: 'TR',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
    />
  );
}

/**
 * WebSite Schema - Arama motoru için site bilgisi
 */
export function WebSiteSchema() {
  const webSiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description: 'Türkiye\'nin en hızlı ekonomi haber sitesi',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/arama?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/logo.png`,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
    />
  );
}

/**
 * FAQPage Schema - SSS sayfaları için
 */
interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSchemaProps {
  items: FAQItem[];
}

export function FAQSchema({ items }: FAQSchemaProps) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}
