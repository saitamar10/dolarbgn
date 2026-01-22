// ========================================
// DOLARBUGUN - SEO Utility Functions
// Rank Math Standartlarında SEO Araçları
// ========================================

/**
 * Türkçe karakterleri ASCII'ye çevirir
 */
export function turkishToAscii(text: string): string {
  const charMap: Record<string, string> = {
    'ç': 'c', 'Ç': 'C',
    'ğ': 'g', 'Ğ': 'G',
    'ı': 'i', 'İ': 'I',
    'ö': 'o', 'Ö': 'O',
    'ş': 's', 'Ş': 'S',
    'ü': 'u', 'Ü': 'U',
  };

  return text.replace(/[çÇğĞıİöÖşŞüÜ]/g, (char) => charMap[char] || char);
}

/**
 * Metni URL-dostu slug formatına çevirir
 * Örnek: "Dolar Yükseldi, Euro Düştü!" -> "dolar-yukseldi-euro-dustu"
 */
export function slugify(text: string): string {
  return turkishToAscii(text)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Özel karakterleri kaldır
    .replace(/[\s_-]+/g, '-') // Boşlukları tire yap
    .replace(/^-+|-+$/g, ''); // Baştaki ve sondaki tireleri kaldır
}

/**
 * Haber başlığından SEO-dostu resim ismi oluşturur
 * Örnek: "Dolar Yükseldi" -> "dolar-yukseldi-2025.jpg"
 *
 * @param title - Haber başlığı
 * @param extension - Dosya uzantısı (varsayılan: jpg)
 * @returns SEO-dostu resim dosya adı
 */
export function slugifyImageName(
  title: string,
  extension: string = 'jpg'
): string {
  const year = new Date().getFullYear();
  const slug = slugify(title);
  return `${slug}-${year}.${extension}`;
}

/**
 * Resim alt etiketi oluşturur
 * Haber başlığını kullanarak anlamlı alt metin üretir
 */
export function generateImageAlt(title: string, siteName: string = 'DolarBugün'): string {
  return `${title} - ${siteName}`;
}

// ========================================
// OTO-TAG SİSTEMİ
// ========================================

/**
 * Ekonomi anahtar kelimeleri veritabanı
 * Bu kelimeler haber içeriğinde taranacak
 */
const ECONOMIC_KEYWORDS: Record<string, string[]> = {
  'dolar': ['dolar', 'usd', 'amerikan doları', 'dolar kuru', 'doların'],
  'euro': ['euro', 'eur', 'avrupa para birimi', 'euronun'],
  'altin': ['altın', 'ons', 'gram altın', 'çeyrek altın', 'altının'],
  'faiz': ['faiz', 'faiz oranı', 'politika faizi', 'faizin'],
  'fed': ['fed', 'federal reserve', 'amerikan merkez bankası', 'powell'],
  'tcmb': ['tcmb', 'merkez bankası', 'türkiye cumhuriyet merkez bankası'],
  'enflasyon': ['enflasyon', 'tüfe', 'üfe', 'enflasyonun'],
  'borsa': ['borsa', 'bist', 'bist100', 'hisse', 'borsanın'],
  'petrol': ['petrol', 'brent', 'ham petrol', 'petrolün'],
  'kripto': ['bitcoin', 'btc', 'kripto', 'ethereum', 'kripto para'],
  'ekonomi': ['ekonomi', 'ekonomik', 'ekonominin'],
  'piyasa': ['piyasa', 'piyasalar', 'piyasanın'],
  'kur': ['kur', 'döviz kuru', 'kurların'],
  'ihracat': ['ihracat', 'ihracatın', 'dış ticaret'],
  'ithalat': ['ithalat', 'ithalatın'],
  'buyume': ['büyüme', 'gsyih', 'gdp', 'büyümenin'],
  'issizlik': ['işsizlik', 'istihdam', 'işsizliğin'],
};

/**
 * Haber içeriğini tarayarak otomatik etiket dizisi oluşturur
 *
 * @param content - Haber içeriği (HTML veya düz metin)
 * @param title - Haber başlığı
 * @returns Bulunan etiketler dizisi
 */
export function autoGenerateTags(content: string, title: string): string[] {
  const fullText = `${title} ${content}`.toLowerCase();
  const foundTags: Set<string> = new Set();

  // Her anahtar kelime grubunu tara
  for (const [tag, keywords] of Object.entries(ECONOMIC_KEYWORDS)) {
    for (const keyword of keywords) {
      if (fullText.includes(keyword.toLowerCase())) {
        foundTags.add(tag);
        break; // Bu grup için bir eşleşme yeterli
      }
    }
  }

  // Etiketleri düzgün formatta döndür
  const tagLabels: Record<string, string> = {
    'dolar': 'Dolar',
    'euro': 'Euro',
    'altin': 'Altın',
    'faiz': 'Faiz',
    'fed': 'Fed',
    'tcmb': 'TCMB',
    'enflasyon': 'Enflasyon',
    'borsa': 'Borsa',
    'petrol': 'Petrol',
    'kripto': 'Kripto Para',
    'ekonomi': 'Ekonomi',
    'piyasa': 'Piyasa',
    'kur': 'Döviz Kuru',
    'ihracat': 'İhracat',
    'ithalat': 'İthalat',
    'buyume': 'Büyüme',
    'issizlik': 'İşsizlik',
  };

  return Array.from(foundTags).map(tag => tagLabels[tag] || tag);
}

// ========================================
// CANONICAL URL VE META YARDIMCILARI
// ========================================

/**
 * Site base URL'i
 */
export const SITE_URL = 'https://dolarbugun.com';
export const SITE_NAME = 'DolarBugün';
export const SITE_DESCRIPTION = 'Türkiye\'nin en hızlı ekonomi haber sitesi. Anlık dolar, euro, altın kurları ve piyasa haberleri.';

/**
 * Canonical URL oluşturur
 */
export function getCanonicalUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${cleanPath}`;
}

/**
 * Haber detay sayfası için canonical URL
 */
export function getArticleCanonicalUrl(slug: string): string {
  return getCanonicalUrl(`/haber/${slug}`);
}

/**
 * OG Image URL oluşturur
 */
export function getOgImageUrl(imagePath: string): string {
  if (imagePath.startsWith('http')) {
    return imagePath;
  }
  return `${SITE_URL}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;
}

// ========================================
// META DESCRIPTION OLUŞTURUCU
// ========================================

/**
 * İçerikten meta description oluşturur
 * SEO için ideal uzunluk: 150-160 karakter
 */
export function generateMetaDescription(
  content: string,
  maxLength: number = 155
): string {
  // HTML etiketlerini temizle
  const plainText = content.replace(/<[^>]*>/g, '');

  // Fazla boşlukları temizle
  const cleaned = plainText.replace(/\s+/g, ' ').trim();

  if (cleaned.length <= maxLength) {
    return cleaned;
  }

  // Son kelimeyi kesmeden kes
  const truncated = cleaned.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');

  return truncated.substring(0, lastSpace) + '...';
}

// ========================================
// OKUMA SÜRESİ HESAPLAYICI
// ========================================

/**
 * İçerik için tahmini okuma süresi hesaplar
 * Ortalama okuma hızı: 200 kelime/dakika
 */
export function calculateReadingTime(content: string): number {
  const plainText = content.replace(/<[^>]*>/g, '');
  const wordCount = plainText.split(/\s+/).filter(word => word.length > 0).length;
  const readingTime = Math.ceil(wordCount / 200);
  return Math.max(1, readingTime); // Minimum 1 dakika
}

// ========================================
// TARİH FORMATLAYICILAR (SEO & SCHEMA İÇİN)
// ========================================

/**
 * ISO 8601 formatında tarih döndürür (Schema.org için)
 */
export function toISODate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toISOString();
}

/**
 * Türkçe okunabilir tarih formatı
 */
export function formatTurkishDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;

  const months = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];

  const day = d.getDate();
  const month = months[d.getMonth()];
  const year = d.getFullYear();
  const hours = d.getHours().toString().padStart(2, '0');
  const minutes = d.getMinutes().toString().padStart(2, '0');

  return `${day} ${month} ${year}, ${hours}:${minutes}`;
}

// ========================================
// KEYWORDS OLUŞTURUCU
// ========================================

/**
 * Başlık ve etiketlerden keywords meta etiketi oluşturur
 */
export function generateKeywords(title: string, tags: string[]): string {
  const titleWords = title
    .toLowerCase()
    .split(/\s+/)
    .filter(word => word.length > 3);

  const allKeywords = [...new Set([...tags, ...titleWords])];
  return allKeywords.slice(0, 10).join(', ');
}

// ========================================
// STRUCTURED DATA HELPERS
// ========================================

/**
 * Haber için JSON-LD script etiketi oluşturur
 */
export function createJsonLdScript(data: object): string {
  return JSON.stringify(data, null, 0);
}

/**
 * Sayıyı para formatına çevirir
 */
export function formatCurrency(value: number, decimals: number = 2): string {
  return value.toLocaleString('tr-TR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Yüzde değişimi formatlar
 */
export function formatPercentChange(value: number): string {
  const prefix = value >= 0 ? '+' : '';
  return `${prefix}${value.toFixed(2)}%`;
}
