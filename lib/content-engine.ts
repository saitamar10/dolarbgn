// ========================================
// DOLARBUGUN - İçerik Motoru & Veri Servisleri
// Dinamik Haber Üretici ve Mock Data
// ========================================

import { Article, Author, Category, ExchangeRate, Comment } from '@/types';
import {
  slugify,
  slugifyImageName,
  generateImageAlt,
  autoGenerateTags,
  calculateReadingTime,
} from './seo-utils';

// ========================================
// SABİT VERİLER
// ========================================

/**
 * Varsayılan yazar
 */
export const DEFAULT_AUTHOR: Author = {
  name: 'DolarBugün Ekonomi',
  slug: 'dolarbugun-ekonomi',
  avatar: '/images/authors/default-avatar.jpg',
  title: 'Ekonomi Editörü',
  bio: 'DolarBugün ekonomi masası, piyasaları 7/24 takip ediyor.',
};

/**
 * Kategoriler
 */
export const CATEGORIES: Record<string, Category> = {
  doviz: { name: 'Döviz', slug: 'doviz', description: 'Dolar, Euro ve döviz piyasası haberleri' },
  altin: { name: 'Altın', slug: 'altin', description: 'Altın fiyatları ve değerli maden haberleri' },
  borsa: { name: 'Borsa', slug: 'borsa', description: 'BIST ve dünya borsaları haberleri' },
  ekonomi: { name: 'Ekonomi', slug: 'ekonomi', description: 'Türkiye ve dünya ekonomisi haberleri' },
  kripto: { name: 'Kripto', slug: 'kripto', description: 'Bitcoin ve kripto para haberleri' },
};

// ========================================
// DİNAMİK MANŞET ÜRETİCİ
// ========================================

interface HeadlineTemplate {
  titleTemplate: string;
  summaryTemplate: string;
  contentTemplate: string;
}

/**
 * Dolar kuruna göre 10 farklı manşet haberi üreten servis
 *
 * @param dolarKuru - Güncel dolar kuru (örn: 34.50)
 * @returns 10 adet dinamik haber objesi
 */
export function generateDynamicHeadlines(dolarKuru: number): Article[] {
  const now = new Date();
  const formattedRate = dolarKuru.toFixed(2);

  // 10 farklı manşet şablonu
  const templates: HeadlineTemplate[] = [
    {
      titleTemplate: `Dolar ${formattedRate} TL'yi Gördü: Piyasalarda Son Durum`,
      summaryTemplate: `Amerikan Doları, ${formattedRate} TL seviyesine ulaştı. Uzmanlar, Fed'in faiz kararlarının etkili olduğunu belirtiyor.`,
      contentTemplate: `
        <p>Dolar/TL kuru bugün <strong>${formattedRate} TL</strong> seviyesine ulaşarak günün en yüksek seviyesini gördü. Piyasa analistleri, bu hareketin arkasında birden fazla faktörün bulunduğunu ifade ediyor.</p>

        <h2>Piyasada Neler Oluyor?</h2>
        <p>Amerikan Merkez Bankası Fed'in son faiz kararları, küresel risk iştahındaki değişimler ve yerel ekonomik gelişmeler dolar kurunu doğrudan etkileyen başlıca faktörler arasında yer alıyor.</p>

        <h3>Uzman Görüşleri</h3>
        <p>Ekonomistler, önümüzdeki dönemde dolar kurunun ${(dolarKuru * 0.98).toFixed(2)} - ${(dolarKuru * 1.05).toFixed(2)} TL bandında hareket edebileceğini öngörüyor.</p>

        <blockquote>"Piyasalar Fed'in bir sonraki hamlesini bekliyor. Faiz indirimi sinyalleri doları zayıflatabilir." - Ekonomi Uzmanı</blockquote>

        <h2>Yatırımcılar Ne Yapmalı?</h2>
        <p>Portföy yöneticileri, bu dönemde tek bir para birimine bağlı kalmak yerine çeşitlendirme stratejisi izlemeyi öneriyor.</p>
      `,
    },
    {
      titleTemplate: `Fed Faiz Kararı Sonrası Dolar ${formattedRate} TL`,
      summaryTemplate: `Federal Reserve'ün faiz kararının ardından dolar/TL paritesi ${formattedRate} seviyesinde. Piyasalar yeni dengeyi arıyor.`,
      contentTemplate: `
        <p>ABD Merkez Bankası Fed'in son faiz kararının ardından dolar/TL kuru <strong>${formattedRate} TL</strong> seviyesinde işlem görüyor.</p>

        <h2>Fed Ne Mesaj Verdi?</h2>
        <p>Fed Başkanı Jerome Powell, enflasyonla mücadelenin sürdüğünü ancak ekonomik verilerin umut verici olduğunu açıkladı. Bu açıklamalar piyasalarda karışık bir etki yarattı.</p>

        <h3>Türkiye'ye Etkileri</h3>
        <p>TCMB'nin para politikası duruşu ve Fed'in kararları birlikte değerlendirildiğinde, TL'nin kısa vadede ${(dolarKuru * 0.97).toFixed(2)} - ${(dolarKuru * 1.03).toFixed(2)} bandında kalması bekleniyor.</p>

        <ul>
          <li>Fed faiz oranını sabit tuttu</li>
          <li>2025 için 2 faiz indirimi sinyali verildi</li>
          <li>Enflasyon hedefi %2 olarak korunuyor</li>
        </ul>
      `,
    },
    {
      titleTemplate: `Euro/TL'de Kritik Seviye: Dolar ise ${formattedRate} TL`,
      summaryTemplate: `Avrupa Merkez Bankası'nın açıklamaları sonrası Euro hareketlendi. Dolar/TL ise ${formattedRate} seviyesinde sakin seyrediyor.`,
      contentTemplate: `
        <p>Döviz piyasalarında hareketli bir gün yaşanıyor. <strong>Dolar/TL ${formattedRate}</strong> seviyesinde işlem görürken, Euro/TL paritesinde de önemli gelişmeler yaşanıyor.</p>

        <h2>ECB'den Kritik Açıklama</h2>
        <p>Avrupa Merkez Bankası Başkanı Christine Lagarde, Euro Bölgesi'ndeki ekonomik görünümü değerlendirdi. Açıklamalar, EUR/USD paritesini doğrudan etkiledi.</p>

        <h3>Çapraz Kurlar</h3>
        <p>EUR/USD paritesindeki hareketler, Türk Lirası karşısındaki çapraz kurları da etkiliyor. Yatırımcılar her iki para birimini de yakından takip ediyor.</p>
      `,
    },
    {
      titleTemplate: `Altın Rekor Kırdı, Dolar ${formattedRate} TL Seviyesinde`,
      summaryTemplate: `Ons altın tarihi zirveyi test ederken, gram altın da yükselişini sürdürüyor. Dolar kuru ${formattedRate} TL.`,
      contentTemplate: `
        <p>Küresel piyasalarda altın fiyatları yükselişini sürdürürken, dolar/TL kuru <strong>${formattedRate} TL</strong> seviyesinde seyrediyor.</p>

        <h2>Altın Neden Yükseliyor?</h2>
        <p>Jeopolitik riskler, merkez bankalarının altın alımları ve enflasyon endişeleri altın fiyatlarını yukarı taşıyan temel faktörler arasında.</p>

        <h3>Gram Altın Fiyatları</h3>
        <p>Dolar kurunun ${formattedRate} TL olması ve ons altındaki yükseliş, gram altın fiyatını doğrudan etkiliyor. Kuyumcular yoğun talep olduğunu bildiriyor.</p>

        <ul>
          <li>Ons altın: $2,150 seviyesinde</li>
          <li>Gram altın: ${(2150 * dolarKuru / 31.1).toFixed(0)} TL civarında</li>
          <li>Çeyrek altın: ${(2150 * dolarKuru / 31.1 * 1.75).toFixed(0)} TL civarında</li>
        </ul>
      `,
    },
    {
      titleTemplate: `TCMB Faiz Kararı Öncesi Dolar ${formattedRate} TL`,
      summaryTemplate: `Merkez Bankası'nın faiz kararı öncesinde piyasalar temkinli. Dolar/TL ${formattedRate} seviyesinde beklemede.`,
      contentTemplate: `
        <p>Türkiye Cumhuriyet Merkez Bankası'nın (TCMB) faiz kararı öncesinde döviz piyasaları temkinli bir seyir izliyor. Dolar/TL <strong>${formattedRate} TL</strong> seviyesinde.</p>

        <h2>Piyasa Beklentileri</h2>
        <p>Analistlerin büyük çoğunluğu, TCMB'nin politika faizini sabit tutmasını bekliyor. Ancak sıkılaştırma döngüsünün ne zaman sona ereceği merak konusu.</p>

        <h3>Enflasyon Görünümü</h3>
        <p>Son açıklanan enflasyon verileri, TCMB'nin temkinli duruşunu sürdürmesini destekler nitelikte. Yıl sonu enflasyon beklentileri %40-45 bandında.</p>
      `,
    },
    {
      titleTemplate: `Borsa İstanbul'da Sert Düşüş: Dolar ${formattedRate} TL`,
      summaryTemplate: `BIST 100 endeksi güne satış baskısıyla başladı. Döviz tarafında dolar ${formattedRate} TL seviyesinde işlem görüyor.`,
      contentTemplate: `
        <p>Borsa İstanbul'da bugün satış baskısı hakim. BIST 100 endeksi düşüşle açılırken, dolar/TL <strong>${formattedRate} TL</strong> seviyesinde.</p>

        <h2>Düşüşün Nedenleri</h2>
        <p>Küresel risk iştahındaki azalma, ABD tahvil faizlerindeki yükseliş ve kar realizasyonu düşüşün temel nedenleri arasında gösteriliyor.</p>

        <h3>Sektörel Görünüm</h3>
        <p>Bankacılık sektörü en çok değer kaybeden sektörler arasında yer alırken, enerji hisseleri göreceli olarak daha iyi performans sergiliyor.</p>
      `,
    },
    {
      titleTemplate: `Dolar Güne ${formattedRate} TL'den Başladı`,
      summaryTemplate: `Yeni güne ${formattedRate} TL'den başlayan dolar, yatırımcıların radarında. Piyasalar ABD verilerini bekliyor.`,
      contentTemplate: `
        <p>Dolar/TL kuru yeni güne <strong>${formattedRate} TL</strong> seviyesinden başladı. Yatırımcılar, gün içinde açıklanacak ABD ekonomik verilerini yakından takip ediyor.</p>

        <h2>Bugün Neler Bekleniyor?</h2>
        <p>ABD'den gelecek istihdam verileri ve enflasyon rakamları, dolar kurunu doğrudan etkileyebilecek önemli göstergeler arasında.</p>

        <h3>Teknik Görünüm</h3>
        <p>Teknik analistler, ${(dolarKuru * 0.99).toFixed(2)} TL seviyesinin destek, ${(dolarKuru * 1.02).toFixed(2)} TL seviyesinin ise direnç olarak izlenmesi gerektiğini belirtiyor.</p>
      `,
    },
    {
      titleTemplate: `Küresel Piyasalar Karıştı: Dolar ${formattedRate} TL`,
      summaryTemplate: `ABD ve Avrupa borsalarındaki dalgalanma gelişen piyasaları etkiliyor. Türkiye'de dolar ${formattedRate} TL.`,
      contentTemplate: `
        <p>Küresel piyasalardaki dalgalanma gelişen ülke para birimlerini de etkiliyor. Dolar/TL <strong>${formattedRate} TL</strong> seviyesinde işlem görüyor.</p>

        <h2>Küresel Görünüm</h2>
        <p>Wall Street'te yaşanan satışlar, Asya ve Avrupa borsalarına da yansıdı. Risk iştahındaki azalma, güvenli liman varlıklara talebi artırıyor.</p>

        <h3>Gelişen Piyasalar</h3>
        <p>Türk Lirası, diğer gelişen ülke para birimlerine göre göreceli olarak stabil seyrediyor. TCMB'nin sıkı para politikası duruşu bu durumun temel nedeni.</p>
      `,
    },
    {
      titleTemplate: `Enflasyon Verileri Açıklandı: Dolar ${formattedRate} TL`,
      summaryTemplate: `TÜİK enflasyon verilerini açıkladı. Piyasaların ilk tepkisi sınırlı, dolar ${formattedRate} TL seviyesinde.`,
      contentTemplate: `
        <p>Türkiye İstatistik Kurumu (TÜİK) aylık enflasyon verilerini açıkladı. Dolar/TL kuru <strong>${formattedRate} TL</strong> seviyesinde işlem görüyor.</p>

        <h2>Enflasyon Rakamları</h2>
        <p>Açıklanan veriler, piyasa beklentileriyle büyük ölçüde örtüştü. TÜFE aylık bazda beklentilere paralel bir artış gösterdi.</p>

        <h3>TCMB'ye Etkileri</h3>
        <p>Enflasyon görünümü, Merkez Bankası'nın para politikası kararlarını doğrudan etkiliyor. Uzmanlar, sıkı duruşun bir süre daha devam edeceğini öngörüyor.</p>
      `,
    },
    {
      titleTemplate: `Haftalık Değerlendirme: Dolar ${formattedRate} TL ile Kapattı`,
      summaryTemplate: `Haftanın son işlem gününde dolar ${formattedRate} TL. Piyasalar hafta boyunca dalgalı bir seyir izledi.`,
      contentTemplate: `
        <p>Haftanın son işlem gününde dolar/TL <strong>${formattedRate} TL</strong> seviyesinde bulunuyor. Hafta boyunca piyasalar dalgalı bir seyir izledi.</p>

        <h2>Haftanın Özeti</h2>
        <p>Bu hafta dolar/TL, ${(dolarKuru * 0.98).toFixed(2)} - ${(dolarKuru * 1.02).toFixed(2)} bandında hareket etti. Fed açıklamaları ve yurt içi gelişmeler paritede belirleyici oldu.</p>

        <h3>Gelecek Hafta Beklentileri</h3>
        <p>Önümüzdeki hafta açıklanacak önemli veriler ve merkez bankası toplantıları piyasaların odağında olacak.</p>

        <ul>
          <li>ABD Tarım Dışı İstihdam verisi</li>
          <li>TCMB Faiz Kararı</li>
          <li>Euro Bölgesi PMI verileri</li>
        </ul>
      `,
    },
  ];

  // Her şablondan haber objesi oluştur
  return templates.map((template, index) => {
    const title = template.titleTemplate;
    const slug = slugify(title);
    const content = template.contentTemplate;
    const tags = autoGenerateTags(content, title);

    // Tarihleri geriye doğru yay (en güncel en üstte)
    const publishDate = new Date(now);
    publishDate.setHours(publishDate.getHours() - index * 2);

    const article: Article = {
      id: `headline-${index + 1}`,
      slug,
      title,
      summary: template.summaryTemplate,
      content,
      image: `/images/haberler/${slugifyImageName(title)}`,
      imageAlt: generateImageAlt(title),
      author: DEFAULT_AUTHOR,
      category: CATEGORIES.doviz,
      tags,
      publishedAt: publishDate.toISOString(),
      updatedAt: publishDate.toISOString(),
      readingTime: calculateReadingTime(content),
      viewCount: Math.floor(Math.random() * 10000) + 1000,
    };

    return article;
  });
}

// ========================================
// DÖVİZ KURLARI SERVİSİ (Mock)
// ========================================

/**
 * Güncel döviz kurlarını döndürür (Mock data)
 */
export function getExchangeRates(): ExchangeRate[] {
  const now = new Date().toISOString();

  return [
    {
      code: 'USD/TRY',
      name: 'Dolar',
      value: 34.52,
      change: 0.15,
      changePercent: 0.44,
      direction: 'up',
      lastUpdated: now,
    },
    {
      code: 'EUR/TRY',
      name: 'Euro',
      value: 37.84,
      change: -0.12,
      changePercent: -0.32,
      direction: 'down',
      lastUpdated: now,
    },
    {
      code: 'GBP/TRY',
      name: 'Sterlin',
      value: 44.21,
      change: 0.28,
      changePercent: 0.64,
      direction: 'up',
      lastUpdated: now,
    },
    {
      code: 'XAU/TRY',
      name: 'Gram Altın',
      value: 2892.50,
      change: 45.00,
      changePercent: 1.58,
      direction: 'up',
      lastUpdated: now,
    },
    {
      code: 'BTC/USD',
      name: 'Bitcoin',
      value: 97850,
      change: -1250,
      changePercent: -1.26,
      direction: 'down',
      lastUpdated: now,
    },
    {
      code: 'BIST100',
      name: 'BIST 100',
      value: 9875.42,
      change: 125.30,
      changePercent: 1.29,
      direction: 'up',
      lastUpdated: now,
    },
  ];
}

// ========================================
// HABER SERVİSLERİ
// ========================================

/**
 * Slug'a göre haber getirir
 */
export function getArticleBySlug(slug: string): Article | null {
  const headlines = generateDynamicHeadlines(34.52);
  return headlines.find(article => article.slug === slug) || null;
}

/**
 * Tüm haberleri getirir
 */
export function getAllArticles(): Article[] {
  return generateDynamicHeadlines(34.52);
}

/**
 * Kategoriye göre haberleri getirir
 */
export function getArticlesByCategory(categorySlug: string): Article[] {
  const articles = getAllArticles();
  return articles.filter(article => article.category.slug === categorySlug);
}

/**
 * İlgili haberleri getirir (aynı etiketlere sahip)
 */
export function getRelatedArticles(article: Article, limit: number = 4): Article[] {
  const allArticles = getAllArticles();

  return allArticles
    .filter(a => a.id !== article.id)
    .filter(a => a.tags.some(tag => article.tags.includes(tag)))
    .slice(0, limit);
}

// ========================================
// YORUM SERVİSİ (Mock)
// ========================================

/**
 * Habere ait yorumları getirir
 */
export function getCommentsByArticleId(articleId: string): Comment[] {
  return [
    {
      id: 'comment-1',
      articleId,
      author: 'Ahmet Y.',
      email: 'ahmet@example.com',
      content: 'Çok faydalı bir analiz olmuş, teşekkürler.',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      isApproved: true,
    },
    {
      id: 'comment-2',
      articleId,
      author: 'Mehmet K.',
      email: 'mehmet@example.com',
      content: 'Dolar daha da yükselir mi sizce? Yatırım yapmayı düşünüyorum.',
      createdAt: new Date(Date.now() - 7200000).toISOString(),
      isApproved: true,
    },
    {
      id: 'comment-3',
      articleId,
      author: 'Ayşe S.',
      email: 'ayse@example.com',
      content: 'Fed toplantısını merakla bekliyorum. Güzel özetlemişsiniz.',
      createdAt: new Date(Date.now() - 10800000).toISOString(),
      isApproved: true,
    },
  ];
}

// ========================================
// SİTEMAP İÇİN TÜM URL'LER
// ========================================

/**
 * Sitemap için tüm sayfa URL'lerini döndürür
 */
export function getAllPageUrls(): { url: string; lastmod: string; priority: number }[] {
  const articles = getAllArticles();
  const baseUrl = 'https://dolarbugun.com';

  const pages = [
    { url: baseUrl, lastmod: new Date().toISOString(), priority: 1.0 },
    { url: `${baseUrl}/doviz`, lastmod: new Date().toISOString(), priority: 0.9 },
    { url: `${baseUrl}/altin`, lastmod: new Date().toISOString(), priority: 0.9 },
    { url: `${baseUrl}/borsa`, lastmod: new Date().toISOString(), priority: 0.9 },
    { url: `${baseUrl}/kripto`, lastmod: new Date().toISOString(), priority: 0.8 },
  ];

  // Haber sayfalarını ekle
  articles.forEach(article => {
    pages.push({
      url: `${baseUrl}/haber/${article.slug}`,
      lastmod: article.updatedAt,
      priority: 0.8,
    });
  });

  return pages;
}
