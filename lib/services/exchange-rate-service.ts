import { promises as fs } from 'fs';
import path from 'path';

// Types
export interface ExchangeRate {
  code: string;
  name: string;
  buying: number;
  selling: number;
  previousClose: number;
  dayHigh: number;
  dayLow: number;
  changePercent: number;
  direction: 'up' | 'down' | 'stable';
  lastUpdate: string;
}

export interface RatesCache {
  rates: Record<string, ExchangeRate>;
  lastFetch: number;
}

// Constants
const CACHE_FILE = path.join(process.cwd(), 'data', 'rates-cache.json');
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Default fallback rates
const DEFAULT_RATES: Record<string, Omit<ExchangeRate, 'lastUpdate'>> = {
  USD: {
    code: 'USD',
    name: 'Amerikan Doları',
    buying: 35.50,
    selling: 35.65,
    previousClose: 35.55,
    dayHigh: 35.70,
    dayLow: 35.40,
    changePercent: 0.28,
    direction: 'up'
  },
  EUR: {
    code: 'EUR',
    name: 'Euro',
    buying: 38.80,
    selling: 38.95,
    previousClose: 38.85,
    dayHigh: 39.10,
    dayLow: 38.70,
    changePercent: 0.26,
    direction: 'up'
  },
  GBP: {
    code: 'GBP',
    name: 'İngiliz Sterlini',
    buying: 44.50,
    selling: 44.70,
    previousClose: 44.60,
    dayHigh: 44.85,
    dayLow: 44.40,
    changePercent: 0.22,
    direction: 'up'
  }
};

// Cache management
async function getCache(): Promise<RatesCache | null> {
  try {
    const data = await fs.readFile(CACHE_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return null;
  }
}

async function setCache(cache: RatesCache): Promise<void> {
  await fs.writeFile(CACHE_FILE, JSON.stringify(cache, null, 2), 'utf-8');
}

function isCacheValid(cache: RatesCache | null): boolean {
  if (!cache) return false;
  return Date.now() - cache.lastFetch < CACHE_DURATION;
}

// Fetch rates from API
async function fetchRatesFromAPI(): Promise<Record<string, ExchangeRate> | null> {
  try {
    // Primary: exchangerate-api.com (free tier)
    const response = await fetch(
      'https://api.exchangerate-api.com/v4/latest/USD',
      { next: { revalidate: 300 } }
    );

    if (!response.ok) throw new Error('API error');

    const data = await response.json();
    const tryRate = data.rates?.TRY || 35.50;
    const eurToUsd = data.rates?.EUR ? 1 / data.rates.EUR : 0.92;
    const gbpToUsd = data.rates?.GBP ? 1 / data.rates.GBP : 0.79;

    const now = new Date().toISOString();

    // Calculate rates with spread
    const spreadPercent = 0.003; // 0.3% spread

    const rates: Record<string, ExchangeRate> = {
      USD: createRate('USD', 'Amerikan Doları', tryRate, spreadPercent, now),
      EUR: createRate('EUR', 'Euro', tryRate / eurToUsd, spreadPercent, now),
      GBP: createRate('GBP', 'İngiliz Sterlini', tryRate / gbpToUsd, spreadPercent, now)
    };

    return rates;
  } catch (error) {
    console.error('Exchange rate API error:', error);

    // Try backup API
    try {
      const response = await fetch(
        'https://api.frankfurter.app/latest?from=USD&to=TRY,EUR,GBP',
        { next: { revalidate: 300 } }
      );

      if (!response.ok) throw new Error('Backup API error');

      const data = await response.json();
      const tryRate = data.rates?.TRY || 35.50;
      const now = new Date().toISOString();
      const spreadPercent = 0.003;

      return {
        USD: createRate('USD', 'Amerikan Doları', tryRate, spreadPercent, now),
        EUR: createRate('EUR', 'Euro', tryRate * (data.rates?.EUR || 1.09), spreadPercent, now),
        GBP: createRate('GBP', 'İngiliz Sterlini', tryRate * (data.rates?.GBP || 1.27), spreadPercent, now)
      };
    } catch {
      return null;
    }
  }
}

function createRate(
  code: string,
  name: string,
  midRate: number,
  spreadPercent: number,
  lastUpdate: string
): ExchangeRate {
  const spread = midRate * spreadPercent;
  const buying = midRate - spread;
  const selling = midRate + spread;

  // Simulate previous close with small random variation
  const variation = (Math.random() - 0.5) * 0.02; // ±1%
  const previousClose = midRate * (1 + variation);

  // Calculate change
  const changePercent = ((selling - previousClose) / previousClose) * 100;

  return {
    code,
    name,
    buying: roundToDecimal(buying, 4),
    selling: roundToDecimal(selling, 4),
    previousClose: roundToDecimal(previousClose, 4),
    dayHigh: roundToDecimal(selling * 1.005, 4),
    dayLow: roundToDecimal(buying * 0.995, 4),
    changePercent: roundToDecimal(changePercent, 2),
    direction: changePercent > 0.05 ? 'up' : changePercent < -0.05 ? 'down' : 'stable',
    lastUpdate
  };
}

function roundToDecimal(num: number, decimals: number): number {
  return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

// Public API
export async function getExchangeRates(): Promise<Record<string, ExchangeRate>> {
  // Check cache first
  const cache = await getCache();

  if (isCacheValid(cache)) {
    return cache!.rates;
  }

  // Fetch fresh rates
  const freshRates = await fetchRatesFromAPI();

  if (freshRates) {
    await setCache({ rates: freshRates, lastFetch: Date.now() });
    return freshRates;
  }

  // Return cached data if available, even if expired
  if (cache?.rates) {
    return cache.rates;
  }

  // Return defaults as last resort
  const now = new Date().toISOString();
  return Object.fromEntries(
    Object.entries(DEFAULT_RATES).map(([code, rate]) => [
      code,
      { ...rate, lastUpdate: now }
    ])
  );
}

export async function getRate(code: string): Promise<ExchangeRate | null> {
  const rates = await getExchangeRates();
  return rates[code] || null;
}

export async function getUsdTryRate(): Promise<number> {
  const usd = await getRate('USD');
  return usd?.selling || 35.50;
}

export async function getEurTryRate(): Promise<number> {
  const eur = await getRate('EUR');
  return eur?.selling || 38.90;
}

// Format utilities
export function formatCurrency(value: number, decimals: number = 2): string {
  return new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
}

export function formatPercent(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}
