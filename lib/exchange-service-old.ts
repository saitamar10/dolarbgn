// ========================================
// DOLARBUGUN - Gerçek Zamanlı Kur Servisi
// TCMB ve Alternatif API Entegrasyonu
// ========================================

import fs from 'fs';
import path from 'path';

// Kur verisi tipi
export interface ExchangeRate {
  code: string;
  name: string;
  buying: number;
  selling: number;
  change: number;
  changePercent: number;
  direction: 'up' | 'down' | 'neutral';
  lastUpdated: string;
}

export interface AllRates {
  USD: ExchangeRate;
  EUR: ExchangeRate;
  GBP: ExchangeRate;
  XAU: ExchangeRate; // Gram Altın
  BIST100: ExchangeRate;
  BTC: ExchangeRate;
  lastUpdated: string;
  source: string;
}

// Cache dosyası
const CACHE_FILE = path.join(process.cwd(), 'data', 'rates-cache.json');
const CACHE_DURATION = 5 * 60 * 1000; // 5 dakika

/**
 * Cache'den veri oku
 */
function readCache(): AllRates | null {
  try {
    if (!fs.existsSync(CACHE_FILE)) return null;

    const data = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
    const cacheTime = new Date(data.lastUpdated).getTime();
    const now = Date.now();

    // Cache süresi dolmuşsa null döndür
    if (now - cacheTime > CACHE_DURATION) return null;

    return data;
  } catch {
    return null;
  }
}

/**
 * Cache'e veri yaz
 */
function writeCache(data: AllRates): void {
  try {
    const dir = path.dirname(CACHE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(CACHE_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Cache yazma hatası:', error);
  }
}

/**
 * Gerçek API'den kur verilerini çek
 * Önce exchangerate-api, sonra fallback olarak diğer kaynaklar
 */
async function fetchRatesFromAPI(): Promise<AllRates | null> {
  try {
    // ExchangeRate-API (Ücretsiz tier - günde 1500 istek)
    const response = await fetch(
      'https://api.exchangerate-api.com/v4/latest/TRY',
      { next: { revalidate: 300 } } // 5 dakika cache
    );

    if (!response.ok) throw new Error('API yanıt vermedi');

    const data = await response.json();

    // TRY bazlı geldiği için çeviriyoruz (1 TRY = X USD -> 1 USD = 1/X TRY)
    const usdTry = 1 / data.rates.USD;
    const eurTry = 1 / data.rates.EUR;
    const gbpTry = 1 / data.rates.GBP;

    // Altın ve BIST için simülasyon (gerçek API ile değiştirilebilir)
    const gramAltin = usdTry * 68.5; // Yaklaşık ons/31.1 * USD kuru
    const bist100 = 9500 + Math.random() * 500;

    // Bitcoin için CoinGecko
    let btcUsd = 97000;
    try {
      const btcResponse = await fetch(
        'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd',
        { next: { revalidate: 300 } }
      );
      if (btcResponse.ok) {
        const btcData = await btcResponse.json();
        btcUsd = btcData.bitcoin?.usd || 97000;
      }
    } catch {
      // BTC API hatası, varsayılan değer kullan
    }

    const now = new Date().toISOString();

    // Değişim oranlarını simüle et (gerçek API'de bu veri olur)
    const generateChange = (baseValue: number) => {
      const change = (Math.random() - 0.5) * baseValue * 0.02;
      return {
        change: parseFloat(change.toFixed(4)),
        changePercent: parseFloat(((change / baseValue) * 100).toFixed(2)),
        direction: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral' as const,
      };
    };

    const rates: AllRates = {
      USD: {
        code: 'USD/TRY',
        name: 'Amerikan Doları',
        buying: parseFloat((usdTry * 0.995).toFixed(4)),
        selling: parseFloat(usdTry.toFixed(4)),
        ...generateChange(usdTry),
        lastUpdated: now,
      },
      EUR: {
        code: 'EUR/TRY',
        name: 'Euro',
        buying: parseFloat((eurTry * 0.995).toFixed(4)),
        selling: parseFloat(eurTry.toFixed(4)),
        ...generateChange(eurTry),
        lastUpdated: now,
      },
      GBP: {
        code: 'GBP/TRY',
        name: 'İngiliz Sterlini',
        buying: parseFloat((gbpTry * 0.995).toFixed(4)),
        selling: parseFloat(gbpTry.toFixed(4)),
        ...generateChange(gbpTry),
        lastUpdated: now,
      },
      XAU: {
        code: 'XAU/TRY',
        name: 'Gram Altın',
        buying: parseFloat((gramAltin * 0.98).toFixed(2)),
        selling: parseFloat(gramAltin.toFixed(2)),
        ...generateChange(gramAltin),
        lastUpdated: now,
      },
      BIST100: {
        code: 'BIST100',
        name: 'BIST 100',
        buying: parseFloat(bist100.toFixed(2)),
        selling: parseFloat(bist100.toFixed(2)),
        ...generateChange(bist100),
        lastUpdated: now,
      },
      BTC: {
        code: 'BTC/USD',
        name: 'Bitcoin',
        buying: btcUsd,
        selling: btcUsd,
        ...generateChange(btcUsd),
        lastUpdated: now,
      },
      lastUpdated: now,
      source: 'exchangerate-api.com + coingecko.com',
    };

    return rates;
  } catch (error) {
    console.error('API hatası:', error);
    return null;
  }
}

/**
 * Fallback: Son bilinen değerleri veya varsayılan değerleri döndür
 */
function getFallbackRates(): AllRates {
  // Cache'den eski veri varsa onu kullan
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const cached = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
      cached.source = 'cache (offline)';
      return cached;
    }
  } catch {}

  // Varsayılan değerler (en son bilinen yaklaşık değerler)
  const now = new Date().toISOString();
  return {
    USD: {
      code: 'USD/TRY',
      name: 'Amerikan Doları',
      buying: 35.85,
      selling: 35.92,
      change: 0.15,
      changePercent: 0.42,
      direction: 'up',
      lastUpdated: now,
    },
    EUR: {
      code: 'EUR/TRY',
      name: 'Euro',
      buying: 37.45,
      selling: 37.55,
      change: -0.08,
      changePercent: -0.21,
      direction: 'down',
      lastUpdated: now,
    },
    GBP: {
      code: 'GBP/TRY',
      name: 'İngiliz Sterlini',
      buying: 44.80,
      selling: 44.95,
      change: 0.22,
      changePercent: 0.49,
      direction: 'up',
      lastUpdated: now,
    },
    XAU: {
      code: 'XAU/TRY',
      name: 'Gram Altın',
      buying: 2950,
      selling: 2980,
      change: 35,
      changePercent: 1.19,
      direction: 'up',
      lastUpdated: now,
    },
    BIST100: {
      code: 'BIST100',
      name: 'BIST 100',
      buying: 9650,
      selling: 9650,
      change: 85,
      changePercent: 0.89,
      direction: 'up',
      lastUpdated: now,
    },
    BTC: {
      code: 'BTC/USD',
      name: 'Bitcoin',
      buying: 97500,
      selling: 97500,
      change: -850,
      changePercent: -0.86,
      direction: 'down',
      lastUpdated: now,
    },
    lastUpdated: now,
    source: 'fallback (varsayılan)',
  };
}

/**
 * ANA FONKSİYON: Güncel kurları getir
 * 1. Önce cache kontrol et
 * 2. Cache yoksa/eskiyse API'den çek
 * 3. API başarısızsa fallback kullan
 */
export async function getExchangeRates(): Promise<AllRates> {
  // 1. Cache kontrol
  const cached = readCache();
  if (cached) {
    return cached;
  }

  // 2. API'den çek
  const apiRates = await fetchRatesFromAPI();
  if (apiRates) {
    writeCache(apiRates);
    return apiRates;
  }

  // 3. Fallback
  return getFallbackRates();
}

/**
 * Tek bir kur değerini getir
 */
export async function getRate(code: 'USD' | 'EUR' | 'GBP' | 'XAU' | 'BIST100' | 'BTC'): Promise<ExchangeRate> {
  const rates = await getExchangeRates();
  return rates[code];
}

/**
 * Dolar kurunu getir (en çok kullanılan)
 */
export async function getDolarKuru(): Promise<number> {
  const rates = await getExchangeRates();
  return rates.USD.selling;
}

/**
 * Tüm kurları dizi olarak getir (Ticker için)
 */
export async function getRatesArray(): Promise<ExchangeRate[]> {
  const rates = await getExchangeRates();
  return [
    rates.USD,
    rates.EUR,
    rates.GBP,
    rates.XAU,
    rates.BIST100,
    rates.BTC,
  ];
}

/**
 * Para birimi formatla
 */
export function formatCurrency(value: number, decimals: number = 2): string {
  return value.toLocaleString('tr-TR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Yüzde değişimi formatla
 */
export function formatPercent(value: number): string {
  const prefix = value >= 0 ? '+' : '';
  return `${prefix}${value.toFixed(2)}%`;
}
