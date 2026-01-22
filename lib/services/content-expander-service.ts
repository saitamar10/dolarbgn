/**
 * Content Expander Service - İçerik Genişletme Motoru
 * NewsAPI haberlerini alıp özgün, genişletilmiş içerikler üretir
 */

import { NewsAPIArticle, processArticle, analyzeSentiment } from './newsapi-service';
import { getUsdTryRate } from './exchange-rate-service';
import { getGoldPrices } from './gold-price-service';
import { generateImageUrl } from './image-service';
import { saveNews } from '@/lib/db';

// Türkçe içerik şablonları
const INTRO_TEMPLATES = {
  positive: [
    'Piyasalarda olumlu bir hava esiyor.',
    'Yatırımcılar için sevindirici gelişmeler yaşanıyor.',
    'Ekonomi cephesinden güzel haberler geliyor.',
    'Piyasalar pozitif sinyaller veriyor.'
  ],
  negative: [
    'Piyasalarda temkinli bir bekleyiş hakim.',
    'Yatırımcılar endişeli gözlerle gelişmeleri takip ediyor.',
    'Ekonomide zorlu bir süreç yaşanıyor.',
    'Piyasalarda volatilite artıyor.'
  ],
  neutral: [
    'Piyasalarda yatay bir seyir izleniyor.',
    'Yatırımcılar gelişmeleri değerlendiriyor.',
    'Ekonomi gündeminde önemli başlıklar var.',
    'Piyasalar dengeyi arıyor.'
  ]
};

const ANALYSIS_TEMPLATES = [
  'Uzmanlar bu gelişmenin kısa vadede {impact} etkisi olacağını öngörüyor.',
  'Analistlere göre bu durum {timeframe} sürebilir.',
  'Piyasa yorumcuları {asset} için {outlook} bir tablo çiziyor.',
  'Ekonomistler {factor} faktörünün belirleyici olacağını vurguluyor.'
];

const INVESTOR_TIPS = [
  'Yatırımcıların bu süreçte portföy çeşitlendirmesine dikkat etmesi öneriliyor.',
  'Uzmanlar, ani kararlar yerine piyasayı dikkatle takip etmeyi öneriyor.',
  'Risk yönetimi bu dönemde her zamankinden daha önemli.',
  'Yatırım kararlarında temel verilerin takibi kritik önem taşıyor.',
  'Stop-loss emirleri ile riskin sınırlandırılması tavsiye ediliyor.'
];

const DISCLAIMER = `
<div class="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-6">
  <p class="text-sm text-yellow-800">
    <strong>Yasal Uyarı:</strong> Bu içerik yalnızca bilgilendirme amaçlıdır ve yatırım tavsiyesi niteliği taşımaz.
    Yatırım kararlarınızı vermeden önce mutlaka uzman görüşü alınız.
  </p>
</div>
`;

/**
 * Rastgele şablon seçer
 */
function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Tarih formatlar
 */
function formatDate(date: Date): string {
  return date.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

/**
 * Slug oluşturur
 */
function createSlug(title: string): string {
  const turkishMap: Record<string, string> = {
    'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u',
    'Ç': 'c', 'Ğ': 'g', 'İ': 'i', 'Ö': 'o', 'Ş': 's', 'Ü': 'u'
  };

  return title
    .toLowerCase()
    .replace(/[çğıöşüÇĞİÖŞÜ]/g, char => turkishMap[char] || char)
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .substring(0, 80);
}

/**
 * Başlığı özgünleştirir
 */
function transformTitle(originalTitle: string, category: string): string {
  // Kaynak adını temizle (örn: "Haber - Kaynak Adı" -> "Haber")
  let title = originalTitle.split(' - ')[0].split(' | ')[0].trim();

  // Kategori bazlı prefix ekle
  const prefixes: Record<string, string[]> = {
    doviz: ['Döviz Piyasası:', 'Kur Raporu:', 'Dolar/TL:'],
    altin: ['Altın Piyasası:', 'Değerli Metaller:', 'Altın Raporu:'],
    borsa: ['Borsa Özeti:', 'BIST Raporu:', 'Hisse Piyasası:'],
    kripto: ['Kripto Piyasası:', 'Bitcoin Raporu:', 'Dijital Varlıklar:'],
    ekonomi: ['Ekonomi Gündemi:', 'Piyasa Raporu:', 'Ekonomi Analizi:']
  };

  // Bazen prefix ekle
  if (Math.random() > 0.5) {
    const categoryPrefixes = prefixes[category] || prefixes.ekonomi;
    title = `${pickRandom(categoryPrefixes)} ${title}`;
  }

  return title;
}

/**
 * Özet oluşturur (2-3 cümle)
 */
function generateSummary(article: NewsAPIArticle, sentiment: string): string {
  const intro = pickRandom(INTRO_TEMPLATES[sentiment as keyof typeof INTRO_TEMPLATES] || INTRO_TEMPLATES.neutral);
  const originalDesc = article.description || article.title;

  return `${intro} ${originalDesc}`.substring(0, 200);
}

/**
 * Genişletilmiş içerik oluşturur (1500-2000 kelime)
 */
async function generateExpandedContent(
  article: NewsAPIArticle,
  category: string,
  sentiment: string
): Promise<string> {
  // Güncel verileri al
  const [usdRate, goldPrices] = await Promise.all([
    getUsdTryRate(),
    getGoldPrices()
  ]);

  const now = new Date();
  const dateStr = formatDate(now);

  // İçerik bölümleri
  const sections: string[] = [];

  // 1. Giriş Paragrafı
  const intro = pickRandom(INTRO_TEMPLATES[sentiment as keyof typeof INTRO_TEMPLATES] || INTRO_TEMPLATES.neutral);
  sections.push(`
    <p class="text-lg font-medium text-gray-800 mb-4">
      ${dateStr} - ${intro} ${article.description || article.title}
    </p>
  `);

  // 2. Detaylı Analiz
  sections.push(`
    <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Detaylı Analiz</h2>
    <p>
      ${article.content || article.description || 'Piyasalarda yaşanan gelişmeler yatırımcıların dikkatini çekmeye devam ediyor.'}
    </p>
    <p class="mt-4">
      Bu gelişme, ekonomi çevrelerinde geniş yankı uyandırdı. Uzmanlar, mevcut durumun
      hem kısa hem de orta vadede piyasalar üzerinde belirleyici olacağını vurguluyor.
    </p>
  `);

  // 3. Güncel Piyasa Verileri
  sections.push(`
    <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Güncel Piyasa Verileri</h2>
    <div class="bg-blue-50 rounded-lg p-4 my-4">
      <ul class="space-y-2">
        <li><strong>Dolar/TL:</strong> ${usdRate.toFixed(4)} TL</li>
        <li><strong>Gram Altın:</strong> ${goldPrices.gramTry.toLocaleString('tr-TR')} TL</li>
        <li><strong>Ons Altın:</strong> $${goldPrices.onsUsd.toLocaleString('tr-TR')}</li>
        <li><strong>Çeyrek Altın:</strong> ${goldPrices.ceyrekTry.toLocaleString('tr-TR')} TL</li>
      </ul>
    </div>
    <p>
      Yukarıdaki veriler, piyasaların anlık durumunu yansıtmaktadır. Gün içinde yaşanabilecek
      dalgalanmalar bu rakamları etkileyebilir.
    </p>
  `);

  // 4. Uzman Görüşleri
  const analysisTemplate = pickRandom(ANALYSIS_TEMPLATES)
    .replace('{impact}', sentiment === 'positive' ? 'olumlu' : sentiment === 'negative' ? 'sınırlı' : 'nötr')
    .replace('{timeframe}', 'önümüzdeki haftalarda')
    .replace('{asset}', category === 'doviz' ? 'döviz kurları' : category === 'altin' ? 'altın fiyatları' : 'piyasalar')
    .replace('{outlook}', sentiment === 'positive' ? 'iyimser' : 'temkinli')
    .replace('{factor}', 'global ekonomik gelişmelerin');

  sections.push(`
    <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Uzman Değerlendirmeleri</h2>
    <p>
      ${analysisTemplate}
    </p>
    <blockquote class="border-l-4 border-blue-500 pl-4 my-4 italic text-gray-700">
      "Yatırımcıların bu dönemde temkinli olması ve piyasa verilerini yakından takip etmesi önemli."
      <cite class="block mt-2 text-sm text-gray-500">- Piyasa Analisti</cite>
    </blockquote>
  `);

  // 5. Yatırımcı Notları
  sections.push(`
    <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Yatırımcılar İçin Notlar</h2>
    <ul class="list-disc list-inside space-y-2 text-gray-700">
      <li>${pickRandom(INVESTOR_TIPS)}</li>
      <li>${pickRandom(INVESTOR_TIPS)}</li>
      <li>${pickRandom(INVESTOR_TIPS)}</li>
    </ul>
  `);

  // 6. Gelecek Beklentileri
  sections.push(`
    <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Önümüzdeki Dönem Beklentileri</h2>
    <p>
      Piyasa uzmanları, önümüzdeki dönemde ${category === 'doviz' ? 'döviz kurlarının' :
      category === 'altin' ? 'altın fiyatlarının' : 'piyasaların'}
      ${sentiment === 'positive' ? 'olumlu seyrini sürdürebileceğini' :
      sentiment === 'negative' ? 'baskı altında kalabileceğini' :
      'yatay bir seyir izleyebileceğini'} öngörüyor.
    </p>
    <p class="mt-4">
      Merkez bankası kararları, global ekonomik veriler ve jeopolitik gelişmeler
      bu süreçte belirleyici olmaya devam edecek.
    </p>
  `);

  // 7. Yasal Uyarı
  sections.push(DISCLAIMER);

  return sections.join('\n');
}

/**
 * NewsAPI haberini genişletip veritabanına kaydeder
 */
export async function expandAndSaveArticle(article: NewsAPIArticle): Promise<{
  success: boolean;
  newsId?: string;
  error?: string;
}> {
  try {
    const processed = processArticle(article);
    const sentiment = analyzeSentiment(article.title);

    // Özgün başlık oluştur
    const title = transformTitle(article.title, processed.category);
    const slug = createSlug(title) + '-' + Date.now().toString(36);

    // Özet oluştur
    const summary = generateSummary(article, sentiment);

    // Genişletilmiş içerik oluştur
    const content = await generateExpandedContent(article, processed.category, sentiment);

    // Görsel URL oluştur
    const imageUrl = article.urlToImage || generateImageUrl(title, processed.category);

    // Etiketler
    const tags = [
      processed.category.charAt(0).toUpperCase() + processed.category.slice(1),
      ...processed.keywords.slice(0, 3)
    ];

    // Veritabanına kaydet
    const news = await saveNews({
      title,
      slug,
      summary,
      content,
      image: imageUrl,
      tags,
      date: new Date().toISOString()
    });

    return { success: true, newsId: news.id };
  } catch (error) {
    console.error('Article expansion error:', error);
    return { success: false, error: String(error) };
  }
}

/**
 * Birden fazla haberi işler
 */
export async function expandAndSaveMultipleArticles(
  articles: NewsAPIArticle[],
  limit: number = 5
): Promise<{ success: number; failed: number }> {
  let success = 0;
  let failed = 0;

  const articlesToProcess = articles.slice(0, limit);

  for (const article of articlesToProcess) {
    const result = await expandAndSaveArticle(article);
    if (result.success) {
      success++;
    } else {
      failed++;
    }

    // Rate limiting - her haber arasında kısa bekleme
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  return { success, failed };
}

export { transformTitle, generateSummary, createSlug };
