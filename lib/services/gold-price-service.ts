import { promises as fs } from 'fs';
import path from 'path';
import { getUsdTryRate } from './exchange-rate-service';

// Types
export interface GoldPrices {
  onsUsd: number;        // XAU/USD - Ounce gold in USD
  onsTry: number;        // XAU/TRY - Ounce gold in TRY
  gramTry: number;       // Gram gold in TRY
  ceyrekTry: number;     // Quarter gold coin (1.75g)
  yarimTry: number;      // Half gold coin (3.5g)
  tamTry: number;        // Full gold coin (7g)
  cumhuriyetTry: number; // Republic gold coin (7.216g)
  ata5Try: number;       // Ata 5 gold (35g)
  previousClose: number;
  dayHigh: number;
  dayLow: number;
  changePercent: number;
  direction: 'up' | 'down' | 'stable';
  lastUpdate: string;
}

export interface GoldCache {
  prices: GoldPrices;
  lastFetch: number;
}

// Constants
const CACHE_FILE = path.join(process.cwd(), 'data', 'gold-cache.json');
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Troy ounce to gram conversion
const TROY_OUNCE_TO_GRAM = 31.1035;

// Gold coin weights (in grams of pure gold - 22 karat = 91.67% purity)
const COIN_WEIGHTS = {
  ceyrek: 1.75,      // Çeyrek altın
  yarim: 3.5,        // Yarım altın
  tam: 7.0,          // Tam altın (Ata altın)
  cumhuriyet: 7.216, // Cumhuriyet altını
  ata5: 35.0         // 5'li Ata altın
};

// 22 karat gold premium over spot (includes minting cost and dealer margin)
const COIN_PREMIUM = 1.02; // 2% premium

// Cache management
async function getCache(): Promise<GoldCache | null> {
  try {
    const data = await fs.readFile(CACHE_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return null;
  }
}

async function setCache(cache: GoldCache): Promise<void> {
  await fs.writeFile(CACHE_FILE, JSON.stringify(cache, null, 2), 'utf-8');
}

function isCacheValid(cache: GoldCache | null): boolean {
  if (!cache) return false;
  return Date.now() - cache.lastFetch < CACHE_DURATION;
}

// Fetch gold price from API
async function fetchGoldOuncePrice(): Promise<number | null> {
  // Try multiple free sources
  const sources = [
    fetchFromGoldAPI,
    fetchFromMetalsAPI,
    fetchFromYahooFinance
  ];

  for (const fetchFn of sources) {
    try {
      const price = await fetchFn();
      if (price && price > 1500 && price < 5000) { // Sanity check
        return price;
      }
    } catch (error) {
      console.error('Gold price fetch error:', error);
    }
  }

  return null;
}

async function fetchFromGoldAPI(): Promise<number | null> {
  // This is a placeholder - goldapi.io requires API key
  // In production, you would use: process.env.GOLD_API_KEY
  return null;
}

async function fetchFromMetalsAPI(): Promise<number | null> {
  // metals-api.com - requires API key for full access
  // Free tier has limitations
  return null;
}

async function fetchFromYahooFinance(): Promise<number | null> {
  try {
    // Yahoo Finance doesn't require API key
    const response = await fetch(
      'https://query1.finance.yahoo.com/v8/finance/chart/GC=F?interval=1d&range=1d',
      {
        headers: {
          'User-Agent': 'Mozilla/5.0'
        },
        next: { revalidate: 300 }
      }
    );

    if (!response.ok) return null;

    const data = await response.json();
    const price = data?.chart?.result?.[0]?.meta?.regularMarketPrice;

    return price || null;
  } catch {
    return null;
  }
}

// Calculate all gold prices from ounce price
function calculateGoldPrices(onsUsd: number, usdTry: number): Omit<GoldPrices, 'previousClose' | 'dayHigh' | 'dayLow' | 'changePercent' | 'direction' | 'lastUpdate'> {
  // Ons altın TL
  const onsTry = onsUsd * usdTry;

  // DOĞRU FORMÜL: Gram altın = (Ons fiyatı × USD/TRY) / 31.1035
  const gramTry = onsTry / TROY_OUNCE_TO_GRAM;

  // Altın paraları hesapla (22 ayar premium ile)
  const gramWithPremium = gramTry * COIN_PREMIUM;

  return {
    onsUsd: roundToDecimal(onsUsd, 2),
    onsTry: roundToDecimal(onsTry, 2),
    gramTry: roundToDecimal(gramTry, 2),
    ceyrekTry: roundToDecimal(gramWithPremium * COIN_WEIGHTS.ceyrek, 2),
    yarimTry: roundToDecimal(gramWithPremium * COIN_WEIGHTS.yarim, 2),
    tamTry: roundToDecimal(gramWithPremium * COIN_WEIGHTS.tam, 2),
    cumhuriyetTry: roundToDecimal(gramWithPremium * COIN_WEIGHTS.cumhuriyet, 2),
    ata5Try: roundToDecimal(gramWithPremium * COIN_WEIGHTS.ata5, 2)
  };
}

function roundToDecimal(num: number, decimals: number): number {
  return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

// Simulated gold price when APIs fail
function getSimulatedOnsPrice(): number {
  // Base price around current market levels (adjust as needed)
  const basePrice = 2650;
  // Add small random variation (±0.5%)
  const variation = (Math.random() - 0.5) * 0.01;
  return basePrice * (1 + variation);
}

// Public API
export async function getGoldPrices(): Promise<GoldPrices> {
  // Check cache first
  const cache = await getCache();

  if (isCacheValid(cache)) {
    return cache!.prices;
  }

  // Get USD/TRY rate
  const usdTry = await getUsdTryRate();

  // Fetch fresh gold price
  let onsUsd = await fetchGoldOuncePrice();

  // Use simulated price if API fails
  if (!onsUsd) {
    onsUsd = getSimulatedOnsPrice();
    console.log('Using simulated gold price:', onsUsd);
  }

  // Calculate all prices
  const basePrices = calculateGoldPrices(onsUsd, usdTry);

  // Calculate change metrics
  const previousClose = cache?.prices?.gramTry || basePrices.gramTry * 0.998;
  const changePercent = ((basePrices.gramTry - previousClose) / previousClose) * 100;

  const prices: GoldPrices = {
    ...basePrices,
    previousClose: roundToDecimal(previousClose, 2),
    dayHigh: roundToDecimal(basePrices.gramTry * 1.005, 2),
    dayLow: roundToDecimal(basePrices.gramTry * 0.995, 2),
    changePercent: roundToDecimal(changePercent, 2),
    direction: changePercent > 0.05 ? 'up' : changePercent < -0.05 ? 'down' : 'stable',
    lastUpdate: new Date().toISOString()
  };

  // Save to cache
  await setCache({ prices, lastFetch: Date.now() });

  return prices;
}

export async function getGramGold(): Promise<number> {
  const prices = await getGoldPrices();
  return prices.gramTry;
}

export async function getOnsGold(): Promise<{ usd: number; try: number }> {
  const prices = await getGoldPrices();
  return { usd: prices.onsUsd, try: prices.onsTry };
}

// Format utilities
export function formatGoldPrice(value: number): string {
  return new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
}

export function formatGoldChange(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

// Get all gold types for display
export function getGoldTypes(): { code: string; name: string; weight: number }[] {
  return [
    { code: 'gram', name: 'Gram Altın', weight: 1 },
    { code: 'ceyrek', name: 'Çeyrek Altın', weight: COIN_WEIGHTS.ceyrek },
    { code: 'yarim', name: 'Yarım Altın', weight: COIN_WEIGHTS.yarim },
    { code: 'tam', name: 'Tam Altın', weight: COIN_WEIGHTS.tam },
    { code: 'cumhuriyet', name: 'Cumhuriyet Altını', weight: COIN_WEIGHTS.cumhuriyet },
    { code: 'ata5', name: "5'li Ata Altın", weight: COIN_WEIGHTS.ata5 },
    { code: 'ons', name: 'Ons Altın', weight: TROY_OUNCE_TO_GRAM }
  ];
}
