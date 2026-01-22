/**
 * Image Service - API Anahtarsız Görsel Servisi
 * Unsplash Source API kullanarak ücretsiz görseller sağlar
 */

// Kategori bazlı anahtar kelimeler
const CATEGORY_KEYWORDS: Record<string, string[]> = {
  doviz: ['dollar', 'money', 'currency', 'finance', 'exchange', 'bank'],
  altin: ['gold', 'bullion', 'precious', 'metal', 'investment', 'wealth'],
  borsa: ['stock', 'market', 'trading', 'chart', 'investment', 'business'],
  kripto: ['bitcoin', 'cryptocurrency', 'blockchain', 'digital', 'crypto'],
  ekonomi: ['economy', 'bank', 'finance', 'business', 'money', 'growth']
};

// Türkçe -> İngilizce kelime eşleştirmeleri
const KEYWORD_TRANSLATIONS: Record<string, string> = {
  'dolar': 'dollar',
  'euro': 'euro',
  'sterlin': 'pound',
  'altın': 'gold',
  'gümüş': 'silver',
  'borsa': 'stock market',
  'hisse': 'stocks',
  'faiz': 'interest rate',
  'enflasyon': 'inflation',
  'merkez bankası': 'central bank',
  'tcmb': 'central bank',
  'fed': 'federal reserve',
  'bitcoin': 'bitcoin',
  'kripto': 'cryptocurrency',
  'petrol': 'oil',
  'ekonomi': 'economy',
  'piyasa': 'market',
  'yatırım': 'investment',
  'kur': 'exchange rate',
  'bist': 'stock exchange'
};

// Varsayılan placeholder görsel URL
const DEFAULT_PLACEHOLDER = 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=630&fit=crop';

/**
 * Başlıktan anahtar kelimeler çıkarır
 */
function extractKeywordsFromTitle(title: string): string[] {
  const keywords: string[] = [];
  const lowerTitle = title.toLowerCase();

  // Türkçe kelimeleri İngilizce'ye çevir
  for (const [turkish, english] of Object.entries(KEYWORD_TRANSLATIONS)) {
    if (lowerTitle.includes(turkish)) {
      keywords.push(english);
    }
  }

  return keywords;
}

/**
 * Kategori için varsayılan anahtar kelimeleri döndürür
 */
function getCategoryKeywords(category: string): string[] {
  const normalizedCategory = category.toLowerCase().replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ü/g, 'u');
  return CATEGORY_KEYWORDS[normalizedCategory] || CATEGORY_KEYWORDS['ekonomi'];
}

/**
 * Unsplash Source URL'si oluşturur (API anahtarsız)
 *
 * @param title - Haber başlığı
 * @param category - Haber kategorisi
 * @param width - Görsel genişliği (varsayılan: 1200)
 * @param height - Görsel yüksekliği (varsayılan: 630)
 */
export function generateImageUrl(
  title: string,
  category: string = 'ekonomi',
  width: number = 1200,
  height: number = 630
): string {
  // Başlıktan ve kategoriden anahtar kelimeler al
  const titleKeywords = extractKeywordsFromTitle(title);
  const categoryKeywords = getCategoryKeywords(category);

  // Benzersiz anahtar kelimeler oluştur (max 5)
  const allKeywords = [...new Set([...titleKeywords, ...categoryKeywords])].slice(0, 5);
  const query = allKeywords.join(',');

  // Unsplash Source URL formatı
  // Not: source.unsplash.com deprecated oldu, images.unsplash.com kullanıyoruz
  return `https://source.unsplash.com/${width}x${height}/?${encodeURIComponent(query)}`;
}

/**
 * Picsum Photos alternatifi (Unsplash çalışmazsa)
 */
export function generatePicsumUrl(
  seed: string,
  width: number = 1200,
  height: number = 630
): string {
  // Seed ile tutarlı görsel
  const hash = simpleHash(seed);
  return `https://picsum.photos/seed/${hash}/${width}/${height}`;
}

/**
 * Basit hash fonksiyonu (tutarlı seed için)
 */
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36);
}

/**
 * Kategori için fallback görsel URL'si
 */
export function getFallbackImageUrl(category: string): string {
  const fallbackImages: Record<string, string> = {
    doviz: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=630&fit=crop',
    altin: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=1200&h=630&fit=crop',
    borsa: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=630&fit=crop',
    kripto: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=1200&h=630&fit=crop',
    ekonomi: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=630&fit=crop'
  };

  const normalizedCategory = category.toLowerCase().replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ü/g, 'u');
  return fallbackImages[normalizedCategory] || DEFAULT_PLACEHOLDER;
}

/**
 * Haber için görsel URL'si oluşturur
 * Manuel URL verilmezse otomatik oluşturur
 */
export function getNewsImageUrl(
  title: string,
  category: string,
  manualUrl?: string
): string {
  // Manuel URL varsa onu kullan
  if (manualUrl && manualUrl.trim()) {
    return manualUrl.trim();
  }

  // Otomatik URL oluştur
  return generateImageUrl(title, category);
}

/**
 * Görsel URL'sinin geçerli olup olmadığını kontrol eder
 */
export async function validateImageUrl(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    const contentType = response.headers.get('content-type');
    return response.ok && (contentType?.startsWith('image/') || false);
  } catch {
    return false;
  }
}

/**
 * Open Graph için optimize edilmiş görsel URL'si
 */
export function getOgImageUrl(
  title: string,
  category: string,
  existingUrl?: string
): string {
  if (existingUrl && existingUrl.startsWith('http')) {
    return existingUrl;
  }

  // OG için 1200x630 boyutunda görsel
  return generateImageUrl(title, category, 1200, 630);
}

/**
 * Thumbnail URL'si oluşturur
 */
export function getThumbnailUrl(
  title: string,
  category: string,
  existingUrl?: string
): string {
  if (existingUrl && existingUrl.startsWith('http')) {
    // Mevcut URL'ye boyut parametresi ekle
    if (existingUrl.includes('unsplash.com')) {
      return existingUrl.replace(/w=\d+/, 'w=400').replace(/h=\d+/, 'h=300');
    }
    return existingUrl;
  }

  return generateImageUrl(title, category, 400, 300);
}

// Export default placeholder
export { DEFAULT_PLACEHOLDER };
