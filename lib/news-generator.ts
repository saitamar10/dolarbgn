// ========================================
// DOLARBUGUN - Otomatik Haber Üretici
// SEO Uyumlu, 1500-2000 Kelimelik İçerik
// ========================================

import { getExchangeRates, formatCurrency, formatPercent, AllRates } from './exchange-service';
import { saveNews, slugify, News } from './db';

// Haber tipi
type NewsType = 'sabah' | 'ogle' | 'aksam' | 'piysasa-analizi' | 'flas';

// Haber şablonu
interface NewsTemplate {
  type: NewsType;
  titleTemplate: (rates: AllRates) => string;
  summaryTemplate: (rates: AllRates) => string;
  contentTemplate: (rates: AllRates) => string;
  category: string;
  tags: string[];
}

/**
 * Dinamik haber başlıkları oluşturur
 */
function generateDynamicTitle(rates: AllRates, type: NewsType): string {
  const usd = formatCurrency(rates.USD.selling);
  const eur = formatCurrency(rates.EUR.selling);
  const altin = formatCurrency(rates.XAU.selling, 0);

  const titles: Record<NewsType, string[]> = {
    'sabah': [
      `Dolar ${usd} TL ile Güne Başladı: Piyasalarda Son Durum`,
      `Piyasalar Açıldı: Dolar ${usd}, Euro ${eur} TL Seviyesinde`,
      `Güne Bakış: Dolar ${usd} TL, Altın ${altin} TL`,
      `Sabah Analizi: Dolar Kuru ${usd} TL'den İşlem Görüyor`,
    ],
    'ogle': [
      `Dolar ${usd} TL Seviyesinde Seyrediyor: Gün Ortası Raporu`,
      `Öğle Analizi: Dolar ${usd}, Euro ${eur} TL`,
      `Piyasa Raporu: Dolar/TL ${usd} Seviyesinde Dalgalanıyor`,
      `Gün Ortası: Dolar ${usd} TL, Yatırımcılar Temkinli`,
    ],
    'aksam': [
      `Kapanış Raporu: Dolar ${usd} TL ile Günü Tamamladı`,
      `Piyasalar Kapandı: Dolar ${usd}, Altın ${altin} TL`,
      `Günün Özeti: Dolar/TL ${usd} Seviyesinde Kapandı`,
      `Akşam Analizi: Dolar ${usd} TL, Piyasalarda Neler Oldu?`,
    ],
    'piysasa-analizi': [
      `Haftalık Piyasa Analizi: Dolar ${usd} TL, Ne Bekleniyor?`,
      `Detaylı Analiz: Dolar/TL ${usd} Seviyesinin Anlamı`,
      `Piyasa Değerlendirmesi: Dolar ${usd}, Euro ${eur} TL`,
    ],
    'flas': [
      `FLAŞ: Dolar ${usd} TL Seviyesine Ulaştı!`,
      `Son Dakika: Dolar/TL'de Sert Hareketlilik - ${usd} TL`,
      `Anlık: Dolar Kuru ${usd} TL Seviyesinde`,
    ],
  };

  const options = titles[type];
  return options[Math.floor(Math.random() * options.length)];
}

/**
 * SEO uyumlu özet oluşturur (150-160 karakter)
 */
function generateSummary(rates: AllRates, type: NewsType): string {
  const usd = formatCurrency(rates.USD.selling);
  const eur = formatCurrency(rates.EUR.selling);
  const direction = rates.USD.direction === 'up' ? 'yükseliş' : rates.USD.direction === 'down' ? 'düşüş' : 'yatay seyir';

  const summaries: Record<NewsType, string[]> = {
    'sabah': [
      `Dolar/TL kuru güne ${usd} seviyesinden başladı. Euro ${eur} TL. Piyasalarda ${direction} beklentisi hakim.`,
      `Güncel kurlar: Dolar ${usd} TL, Euro ${eur} TL. Uzmanlar bugün için ${direction} öngörüyor.`,
    ],
    'ogle': [
      `Gün ortasında dolar ${usd} TL seviyesinde seyrediyor. Avrupa piyasalarının etkisiyle ${direction} görülüyor.`,
      `Öğle saatlerinde dolar kuru ${usd} TL. Yatırımcılar Fed açıklamalarını bekliyor.`,
    ],
    'aksam': [
      `Dolar/TL günü ${usd} seviyesinde kapattı. Gün içi ${direction} yaşandı. Yarın için beklentiler belirsiz.`,
      `Piyasa kapanışında dolar ${usd} TL, euro ${eur} TL oldu. Detaylı günlük analiz haberimizde.`,
    ],
    'piysasa-analizi': [
      `Dolar ${usd} TL seviyesinde. Merkez bankası kararları, enflasyon ve küresel gelişmeler analiz edildi.`,
    ],
    'flas': [
      `Son dakika: Dolar kuru ${usd} TL'ye ulaştı. Piyasalarda yoğun hareketlilik yaşanıyor.`,
    ],
  };

  const options = summaries[type];
  return options[Math.floor(Math.random() * options.length)];
}

/**
 * 1500-2000 kelimelik SEO uyumlu haber içeriği oluşturur
 */
function generateLongContent(rates: AllRates, type: NewsType): string {
  const usd = formatCurrency(rates.USD.selling);
  const usdBuying = formatCurrency(rates.USD.buying);
  const eur = formatCurrency(rates.EUR.selling);
  const eurBuying = formatCurrency(rates.EUR.buying);
  const gbp = formatCurrency(rates.GBP.selling);
  const altin = formatCurrency(rates.XAU.selling, 0);
  const altinBuying = formatCurrency(rates.XAU.buying, 0);
  const bist = formatCurrency(rates.BIST100.selling, 0);
  const btc = formatCurrency(rates.BTC.selling, 0);

  const usdChange = formatPercent(rates.USD.changePercent);
  const eurChange = formatPercent(rates.EUR.changePercent);
  const altinChange = formatPercent(rates.XAU.changePercent);
  const bistChange = formatPercent(rates.BIST100.changePercent);

  const usdDirection = rates.USD.direction === 'up' ? 'yükseldi' : rates.USD.direction === 'down' ? 'geriledi' : 'yatay seyretti';
  const trend = rates.USD.direction === 'up' ? 'yükseliş' : rates.USD.direction === 'down' ? 'düşüş' : 'yatay';

  const date = new Date().toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return `
<p class="lead"><strong>${date} tarihinde dolar/TL kuru ${usd} TL seviyesinde işlem görüyor.</strong> Amerikan Doları, Türk Lirası karşısında gün içinde ${usdChange} oranında değişim gösterdi. Piyasalar, hem yurt içi ekonomik gelişmeleri hem de küresel finansal hareketleri yakından takip ediyor.</p>

<h2>Dolar/TL'de Son Durum</h2>

<p>Döviz piyasalarında bugün dikkat çekici hareketler yaşandı. <strong>Dolar alış kuru ${usdBuying} TL, satış kuru ise ${usd} TL</strong> seviyesinde gerçekleşti. Gün içinde dolar ${usdDirection} ve ${usdChange} oranında değişim kaydetti.</p>

<p>Uzmanlar, doların bu seviyelerinde kısa vadede ${trend} eğiliminin devam edebileceğini belirtiyor. Ancak merkez bankalarının para politikası kararları ve küresel risk iştahındaki değişimler, kurda ani hareketlere neden olabilir.</p>

<h3>Teknik Analiz Görünümü</h3>

<p>Teknik açıdan bakıldığında, dolar/TL paritesinde <strong>${(rates.USD.selling * 0.98).toFixed(2)} TL seviyesi önemli bir destek</strong>, <strong>${(rates.USD.selling * 1.02).toFixed(2)} TL ise kritik direnç</strong> noktası olarak izleniyor. Bu seviyelerin kırılması durumunda kurda hızlı hareketler görülebilir.</p>

<h2>Euro ve Diğer Döviz Kurları</h2>

<p>Avrupa Para Birimi Euro, bugün <strong>alışta ${eurBuying} TL, satışta ${eur} TL</strong> seviyesinde işlem gördü. Euro/TL paritesi gün içinde ${eurChange} değişim gösterdi.</p>

<p><strong>İngiliz Sterlini</strong> ise ${gbp} TL seviyesinde bulunuyor. Brexit sonrası dönemde Sterlin'in performansı, İngiltere ekonomisindeki gelişmelere bağlı olarak değişkenlik göstermeye devam ediyor.</p>

<h3>Çapraz Kurların Etkisi</h3>

<p>EUR/USD paritesindeki hareketler, Türk Lirası karşısındaki çapraz kurları doğrudan etkiliyor. Avrupa Merkez Bankası'nın (ECB) faiz politikası ve ABD Federal Reserve'ün (Fed) para politikası duruşu, bu paritedeki yönü belirleyen temel faktörler arasında yer alıyor.</p>

<h2>Altın Fiyatlarında Son Durum</h2>

<p>Değerli madenlerde de hareketli bir gün yaşandı. <strong>Gram altın alış fiyatı ${altinBuying} TL, satış fiyatı ise ${altin} TL</strong> seviyesinde gerçekleşti. Altın fiyatları gün içinde ${altinChange} oranında değişim gösterdi.</p>

<p>Küresel altın fiyatları ons bazında 2.100-2.200 dolar bandında hareket ederken, dolar kurundaki değişimler gram altın fiyatını doğrudan etkiliyor. Yatırımcılar, enflasyon koruması ve güvenli liman arayışıyla altına yönelmeye devam ediyor.</p>

<h3>Çeyrek ve Tam Altın Fiyatları</h3>

<p>Gram altındaki bu seviye baz alındığında, <strong>çeyrek altın yaklaşık ${formatCurrency(rates.XAU.selling * 1.75, 0)} TL</strong>, <strong>yarım altın ${formatCurrency(rates.XAU.selling * 3.5, 0)} TL</strong>, <strong>tam altın ise ${formatCurrency(rates.XAU.selling * 7, 0)} TL</strong> civarında işlem görüyor.</p>

<h2>Borsa İstanbul'da Günün Özeti</h2>

<p><strong>BIST 100 endeksi ${bist} puan</strong> seviyesinde bulunuyor. Endeks gün içinde ${bistChange} oranında değişim kaydetti. Bankacılık ve holding hisseleri endeksin yönünü belirleyen temel sektörler arasında yer aldı.</p>

<p>Yabancı yatırımcı hareketleri ve küresel borsalardaki seyir, Borsa İstanbul'un performansını doğrudan etkiliyor. Özellikle ABD borsalarındaki yön, gelişen ülke piyasaları için önemli bir gösterge niteliği taşıyor.</p>

<h2>Kripto Para Piyasaları</h2>

<p><strong>Bitcoin ${btc} Amerikan Doları</strong> seviyesinde işlem görüyor. Kripto para piyasasının lideri, kurumsal yatırımcıların ilgisiyle son dönemde önemli bir yükseliş yaşadı. Ancak volatilite riski yatırımcıların dikkat etmesi gereken önemli bir faktör olmaya devam ediyor.</p>

<h2>Merkez Bankası ve Faiz Beklentileri</h2>

<p>Türkiye Cumhuriyet Merkez Bankası'nın (TCMB) para politikası duruşu, döviz kurları üzerindeki en belirleyici faktörlerden biri. Mevcut politika faizi seviyesi ve enflasyonla mücadele kararlılığı, TL'nin değerini koruma açısından kritik önem taşıyor.</p>

<p>ABD Federal Reserve'ün (Fed) faiz kararları da dolar üzerinde doğrudan etkili oluyor. Fed'in faiz indirimi veya artırımı sinyalleri, küresel dolar endeksini ve dolayısıyla USD/TRY paritesini etkiliyor.</p>

<h3>Enflasyon ve Para Politikası</h3>

<p>Yurt içi enflasyon verileri, merkez bankasının faiz kararlarında belirleyici rol oynuyor. Enflasyonda kalıcı düşüş sağlanana kadar sıkı para politikasının sürdürülmesi bekleniyor. Bu durum, kısa vadede TL'yi destekleyen bir faktör olarak değerlendiriliyor.</p>

<h2>Yatırımcılar İçin Önemli Notlar</h2>

<p>Döviz piyasalarında yatırım yaparken dikkat edilmesi gereken bazı önemli noktalar bulunuyor:</p>

<ul>
  <li><strong>Çeşitlendirme:</strong> Tek bir para birimine veya varlığa yoğunlaşmak yerine portföy çeşitlendirmesi yapılması öneriliyor.</li>
  <li><strong>Risk Yönetimi:</strong> Döviz piyasaları yüksek volatiliteye sahip olduğundan, risk yönetimi stratejileri uygulanmalı.</li>
  <li><strong>Uzun Vadeli Bakış:</strong> Kısa vadeli dalgalanmalar yerine uzun vadeli trendlere odaklanmak daha sağlıklı sonuçlar verebilir.</li>
  <li><strong>Bilgi Takibi:</strong> Ekonomik takvim ve merkez bankası açıklamaları düzenli olarak takip edilmeli.</li>
</ul>

<h2>Önümüzdeki Dönem İçin Beklentiler</h2>

<p>Piyasa analistleri, önümüzdeki dönemde dolar/TL kurunda şu faktörlerin belirleyici olacağını öngörüyor:</p>

<ol>
  <li>TCMB'nin faiz politikası ve enflasyonla mücadeledeki kararlılığı</li>
  <li>Fed'in para politikası yönelimi ve faiz kararları</li>
  <li>Küresel risk iştahı ve gelişen piyasalara sermaye akışları</li>
  <li>Jeopolitik gelişmeler ve bölgesel riskler</li>
  <li>Cari denge ve dış ticaret verileri</li>
</ol>

<h3>Senaryolar</h3>

<p><strong>İyimser Senaryo:</strong> Enflasyonda düşüş sinyalleri, sermaye girişlerinin artması ve küresel risk iştahının güçlenmesi durumunda dolar/TL kurunda gerileme görülebilir.</p>

<p><strong>Temkinli Senaryo:</strong> Mevcut belirsizliklerin sürmesi durumunda kurda yatay seyir beklenebilir. ${(rates.USD.selling * 0.97).toFixed(2)} - ${(rates.USD.selling * 1.03).toFixed(2)} TL bandında dalgalı bir seyir görülebilir.</p>

<h2>Sonuç</h2>

<p>Dolar/TL kuru bugün ${usd} TL seviyesinde işlem görürken, piyasalar yurt içi ve küresel gelişmeleri yakından takip etmeye devam ediyor. Yatırımcıların, kur hareketlerini değerlendirirken hem teknik hem de temel analiz verilerini birlikte ele alması önem taşıyor.</p>

<p>Kurlar sürekli değişkenlik gösterdiğinden, güncel verileri takip etmek ve profesyonel danışmanlık almak önerilmektedir.</p>

<div class="disclaimer">
  <p><strong>Yasal Uyarı:</strong> Bu içerik yalnızca bilgilendirme amaçlıdır ve yatırım tavsiyesi niteliği taşımamaktadır. Yatırım kararlarınızı vermeden önce mutlaka lisanslı bir yatırım danışmanına başvurunuz. Döviz ve sermaye piyasalarında işlem yapmak risk içerir ve anaparanızın bir kısmını veya tamamını kaybedebilirsiniz.</p>
</div>
`;
}

/**
 * Kategori ve etiketleri belirle
 */
function getCategoryAndTags(type: NewsType): { category: string; tags: string[] } {
  const base = {
    category: 'Döviz',
    tags: ['Dolar', 'Euro', 'Döviz Kuru', 'TL', 'Piyasa'],
  };

  switch (type) {
    case 'sabah':
      return { ...base, category: 'Günlük Rapor', tags: [...base.tags, 'Sabah Analizi', 'Piyasa Açılışı'] };
    case 'ogle':
      return { ...base, category: 'Piyasa Analizi', tags: [...base.tags, 'Gün Ortası', 'Anlık Kur'] };
    case 'aksam':
      return { ...base, category: 'Günlük Rapor', tags: [...base.tags, 'Kapanış', 'Günün Özeti'] };
    case 'piysasa-analizi':
      return { category: 'Piyasa Analizi', tags: ['Analiz', 'Dolar', 'Euro', 'Altın', 'Borsa', 'Uzman Görüşü'] };
    case 'flas':
      return { category: 'Son Dakika', tags: ['Son Dakika', 'Flaş Haber', 'Dolar', 'Piyasa'] };
    default:
      return base;
  }
}

/**
 * URL formatında tarih oluştur
 */
function getDateSlug(): string {
  const now = new Date();
  return `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')}`;
}

/**
 * ANA FONKSİYON: Otomatik haber oluştur ve kaydet
 */
export async function generateNews(type: NewsType = 'sabah'): Promise<News> {
  // Güncel kurları al
  const rates = await getExchangeRates();

  // İçerikleri oluştur
  const title = generateDynamicTitle(rates, type);
  const summary = generateSummary(rates, type);
  const content = generateLongContent(rates, type);
  const { category, tags } = getCategoryAndTags(type);

  // Slug oluştur
  const baseSlug = slugify(title);
  const dateSlug = getDateSlug();
  const fullSlug = `${baseSlug}`;

  // Haber objesi
  const news: News = {
    id: Date.now().toString(),
    title,
    slug: fullSlug,
    summary,
    content,
    image: `/images/${baseSlug}.jpg`,
    date: new Date().toISOString(),
    tags,
  };

  // Kaydet
  saveNews(news);

  return news;
}

/**
 * Sabah haberi oluştur (09:00)
 */
export async function generateMorningNews(): Promise<News> {
  return generateNews('sabah');
}

/**
 * Öğle haberi oluştur (13:00)
 */
export async function generateNoonNews(): Promise<News> {
  return generateNews('ogle');
}

/**
 * Akşam haberi oluştur (17:00-18:00)
 */
export async function generateEveningNews(): Promise<News> {
  return generateNews('aksam');
}

/**
 * Flaş haber oluştur
 */
export async function generateFlashNews(): Promise<News> {
  return generateNews('flas');
}
