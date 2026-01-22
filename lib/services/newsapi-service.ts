/**
 * NewsAPI Service - Gerçek Haber Kaynağı
 * NewsAPI.org'dan ekonomi haberlerini çeker
 */

// Types
export interface NewsAPIArticle {
  source: { id: string | null; name: string };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export interface NewsAPIResponse {
  status: string;
  totalResults: number;
  articles: NewsAPIArticle[];
}

export interface ProcessedArticle {
  originalTitle: string;
  originalSource: string;
  originalUrl: string;
  originalDate: string;
  keywords: string[];
  category: string;
  sentiment: 'positive' | 'negative' | 'neutral';
}

// API Configuration
const NEWSAPI_KEY = process.env.NEWSAPI_KEY || '';
const NEWSAPI_BASE_URL = 'https://newsapi.org/v2';

// Ekonomi ile ilgili arama terimleri
const ECONOMY_KEYWORDS = {
  doviz: ['dolar', 'euro', 'TL', 'kur', 'döviz', 'forex', 'USD', 'EUR'],
  altin: ['altın', 'gold', 'ons', 'gram altın', 'çeyrek altın'],
  borsa: ['borsa', 'BIST', 'hisse', 'endeks', 'İMKB'],
  kripto: ['bitcoin', 'kripto', 'ethereum', 'BTC', 'cryptocurrency'],
  ekonomi: ['ekonomi', 'enflasyon', 'faiz', 'merkez bankası', 'TCMB', 'Fed', 'ECB']
};

/**
 * NewsAPI'den haber çeker
 */
export async function fetchNewsFromAPI(
  query: string,
  language: string = 'tr',
  pageSize: number = 10
): Promise<NewsAPIArticle[]> {
  if (!NEWSAPI_KEY) {
    console.warn('NEWSAPI_KEY tanımlı değil, örnek veriler kullanılacak');
    return getMockArticles(query);
  }

  try {
    const params = new URLSearchParams({
      q: query,
      language,
      pageSize: pageSize.toString(),
      sortBy: 'publishedAt',
      apiKey: NEWSAPI_KEY
    });

    const response = await fetch(`${NEWSAPI_BASE_URL}/everything?${params}`, {
      next: { revalidate: 1800 } // 30 dakika cache
    });

    if (!response.ok) {
      throw new Error(`NewsAPI error: ${response.status}`);
    }

    const data: NewsAPIResponse = await response.json();
    return data.articles || [];
  } catch (error) {
    console.error('NewsAPI fetch error:', error);
    return getMockArticles(query);
  }
}

/**
 * Kategori bazlı haber çeker
 */
export async function fetchNewsByCategory(
  category: keyof typeof ECONOMY_KEYWORDS,
  limit: number = 5
): Promise<NewsAPIArticle[]> {
  const keywords = ECONOMY_KEYWORDS[category];
  const query = keywords.slice(0, 3).join(' OR ');
  return fetchNewsFromAPI(query, 'tr', limit);
}

/**
 * Türkiye ekonomi haberlerini çeker
 */
export async function fetchTurkeyEconomyNews(limit: number = 10): Promise<NewsAPIArticle[]> {
  const queries = ['Türkiye ekonomi', 'dolar TL', 'TCMB faiz', 'BIST borsa'];
  const randomQuery = queries[Math.floor(Math.random() * queries.length)];
  return fetchNewsFromAPI(randomQuery, 'tr', limit);
}

/**
 * Haberin kategorisini belirler
 */
export function detectCategory(title: string, content: string): string {
  const text = `${title} ${content}`.toLowerCase();

  for (const [category, keywords] of Object.entries(ECONOMY_KEYWORDS)) {
    for (const keyword of keywords) {
      if (text.includes(keyword.toLowerCase())) {
        return category;
      }
    }
  }

  return 'ekonomi';
}

/**
 * Haberin sentiment'ini analiz eder
 */
export function analyzeSentiment(title: string): 'positive' | 'negative' | 'neutral' {
  const text = title.toLowerCase();

  const positiveWords = ['yükseldi', 'artış', 'rekor', 'güçlendi', 'kazandı', 'olumlu', 'büyüme', 'iyileşme'];
  const negativeWords = ['düştü', 'geriledi', 'kayıp', 'zayıfladı', 'olumsuz', 'kriz', 'endişe', 'risk'];

  const positiveCount = positiveWords.filter(word => text.includes(word)).length;
  const negativeCount = negativeWords.filter(word => text.includes(word)).length;

  if (positiveCount > negativeCount) return 'positive';
  if (negativeCount > positiveCount) return 'negative';
  return 'neutral';
}

/**
 * Anahtar kelimeleri çıkarır
 */
export function extractKeywords(title: string, content: string): string[] {
  const text = `${title} ${content}`.toLowerCase();
  const keywords: string[] = [];

  for (const [category, categoryKeywords] of Object.entries(ECONOMY_KEYWORDS)) {
    for (const keyword of categoryKeywords) {
      if (text.includes(keyword.toLowerCase()) && !keywords.includes(keyword)) {
        keywords.push(keyword);
      }
    }
  }

  return keywords.slice(0, 5);
}

/**
 * Haberi işler ve zenginleştirir
 */
export function processArticle(article: NewsAPIArticle): ProcessedArticle {
  const title = article.title || '';
  const content = article.content || article.description || '';

  return {
    originalTitle: title,
    originalSource: article.source?.name || 'Bilinmiyor',
    originalUrl: article.url,
    originalDate: article.publishedAt,
    keywords: extractKeywords(title, content),
    category: detectCategory(title, content),
    sentiment: analyzeSentiment(title)
  };
}

/**
 * API yoksa örnek veriler
 */
function getMockArticles(query: string): NewsAPIArticle[] {
  const now = new Date().toISOString();

  return [
    {
      source: { id: null, name: 'Ekonomi Haber' },
      author: 'Ekonomi Masası',
      title: `Dolar/TL kurunda son durum: Piyasalar ${query} gelişmelerini takip ediyor`,
      description: 'Döviz piyasalarında hareketlilik sürüyor. Yatırımcılar merkez bankası kararlarını bekliyor.',
      url: 'https://example.com/haber1',
      urlToImage: null,
      publishedAt: now,
      content: 'Döviz kurlarında yaşanan hareketlilik yatırımcıların dikkatini çekmeye devam ediyor. Merkez bankası faiz kararı öncesi temkinli bir bekleyiş hakim.'
    },
    {
      source: { id: null, name: 'Finans Gündem' },
      author: 'Piyasa Analisti',
      title: 'Altın fiyatları yeni haftaya nasıl başladı?',
      description: 'Gram altın ve ons altın fiyatlarında son durum. Uzmanlar altın için beklentilerini paylaştı.',
      url: 'https://example.com/haber2',
      urlToImage: null,
      publishedAt: now,
      content: 'Altın fiyatları global piyasalardaki belirsizlikle birlikte yatırımcıların güvenli liman arayışıyla destekleniyor.'
    },
    {
      source: { id: null, name: 'Borsa İstanbul' },
      author: 'Borsa Editörü',
      title: 'BIST 100 endeksinde günün özeti',
      description: 'Borsa İstanbul\'da işlemler tamamlandı. İşte günün kazandıran ve kaybettiren hisseleri.',
      url: 'https://example.com/haber3',
      urlToImage: null,
      publishedAt: now,
      content: 'BIST 100 endeksi bugün yatay bir seyir izledi. Bankacılık sektörü hisseleri günün öne çıkan kalemleri oldu.'
    }
  ];
}

export { ECONOMY_KEYWORDS };
