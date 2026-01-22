// ========================================
// DOLARBUGUN - Type Definitions
// ========================================

/**
 * Haber/Makale tipi
 */
export interface Article {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  image: string;
  imageAlt: string;
  author: Author;
  category: Category;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  readingTime: number;
  viewCount: number;
}

/**
 * Yazar tipi
 */
export interface Author {
  name: string;
  slug: string;
  avatar: string;
  title: string;
  bio?: string;
}

/**
 * Kategori tipi
 */
export interface Category {
  name: string;
  slug: string;
  description?: string;
}

/**
 * Borsa/Döviz kuru tipi
 */
export interface ExchangeRate {
  code: string;
  name: string;
  value: number;
  change: number;
  changePercent: number;
  direction: 'up' | 'down' | 'neutral';
  lastUpdated: string;
}

/**
 * Yorum tipi
 */
export interface Comment {
  id: string;
  articleId: string;
  author: string;
  email: string;
  content: string;
  createdAt: string;
  isApproved: boolean;
  replies?: Comment[];
}

/**
 * Breadcrumb item tipi
 */
export interface BreadcrumbItem {
  name: string;
  url: string;
}

/**
 * SEO Metadata tipi
 */
export interface SEOMetadata {
  title: string;
  description: string;
  keywords: string[];
  canonicalUrl: string;
  ogImage: string;
  ogType: 'website' | 'article';
  twitterCard: 'summary' | 'summary_large_image';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
}

/**
 * NewsArticle Schema tipi (JSON-LD)
 */
export interface NewsArticleSchema {
  '@context': string;
  '@type': string;
  headline: string;
  description: string;
  image: string[];
  datePublished: string;
  dateModified: string;
  author: {
    '@type': string;
    name: string;
    url?: string;
  };
  publisher: {
    '@type': string;
    name: string;
    logo: {
      '@type': string;
      url: string;
    };
  };
  mainEntityOfPage: {
    '@type': string;
    '@id': string;
  };
  articleSection?: string;
  keywords?: string;
}

/**
 * Organization Schema tipi (JSON-LD)
 */
export interface OrganizationSchema {
  '@context': string;
  '@type': string;
  name: string;
  url: string;
  logo: string;
  description: string;
  foundingDate: string;
  sameAs: string[];
  contactPoint: {
    '@type': string;
    telephone: string;
    contactType: string;
    areaServed: string;
    availableLanguage: string;
  };
}

/**
 * BreadcrumbList Schema tipi (JSON-LD)
 */
export interface BreadcrumbListSchema {
  '@context': string;
  '@type': string;
  itemListElement: {
    '@type': string;
    position: number;
    name: string;
    item: string;
  }[];
}

/**
 * Manşet slider item tipi
 */
export interface HeadlineItem {
  number: number;
  article: Article;
  isActive: boolean;
}

/**
 * Site ayarları tipi
 */
export interface SiteConfig {
  name: string;
  url: string;
  description: string;
  logo: string;
  favicon: string;
  social: {
    twitter: string;
    facebook: string;
    instagram: string;
    youtube: string;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
  };
}
