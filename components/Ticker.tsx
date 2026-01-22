// ========================================
// DOLARBUGUN - Ticker Bileşeni
// Gerçek API'den Anlık Borsa/Döviz Şeridi
// YENİ SERVİSLERLE UYUMLU
// ========================================

import { getExchangeRates, formatCurrency, formatPercent } from '@/lib/services/exchange-rate-service';
import { getGoldPrices } from '@/lib/services/gold-price-service';

interface TickerItem {
  code: string;
  name: string;
  selling: number;
  changePercent: number;
  direction: 'up' | 'down' | 'stable';
}

export default async function Ticker() {
  // Gerçek API'den veri çekiliyor
  const [exchangeRates, goldPrices] = await Promise.all([
    getExchangeRates(),
    getGoldPrices()
  ]);

  // Ticker için veri dizisi oluştur
  const rates: TickerItem[] = [
    {
      code: 'USD',
      name: 'Dolar',
      selling: exchangeRates.USD?.selling || 0,
      changePercent: exchangeRates.USD?.changePercent || 0,
      direction: exchangeRates.USD?.direction || 'stable'
    },
    {
      code: 'EUR',
      name: 'Euro',
      selling: exchangeRates.EUR?.selling || 0,
      changePercent: exchangeRates.EUR?.changePercent || 0,
      direction: exchangeRates.EUR?.direction || 'stable'
    },
    {
      code: 'GBP',
      name: 'Sterlin',
      selling: exchangeRates.GBP?.selling || 0,
      changePercent: exchangeRates.GBP?.changePercent || 0,
      direction: exchangeRates.GBP?.direction || 'stable'
    },
    {
      code: 'XAU',
      name: 'Gram Altın',
      selling: goldPrices.gramTry,
      changePercent: goldPrices.changePercent,
      direction: goldPrices.direction
    },
    {
      code: 'BIST100',
      name: 'BIST 100',
      selling: 9850, // Placeholder - gerçek API eklenebilir
      changePercent: 0.45,
      direction: 'up'
    },
    {
      code: 'BTC',
      name: 'Bitcoin',
      selling: 101500, // Placeholder - gerçek API eklenebilir
      changePercent: 1.2,
      direction: 'up'
    }
  ];

  return (
    <div className="bg-gray-900 text-white overflow-hidden">
      <div className="relative flex">
        {/* Ticker Container - Sonsuz döngü için 2x içerik */}
        <div className="flex animate-ticker whitespace-nowrap">
          {/* İlk set */}
          {rates.map((rate) => (
            <div key={rate.code} className="ticker-item flex items-center gap-2 px-6 py-2">
              <span className="font-medium text-gray-300">{rate.name}</span>
              <span className="font-bold text-white">
                {rate.code === 'BTC'
                  ? `$${rate.selling.toLocaleString('tr-TR')}`
                  : rate.code === 'BIST100'
                  ? rate.selling.toLocaleString('tr-TR')
                  : `₺${formatCurrency(rate.selling)}`}
              </span>
              <span
                className={`text-sm font-medium ${
                  rate.direction === 'up'
                    ? 'text-green-400'
                    : rate.direction === 'down'
                    ? 'text-red-400'
                    : 'text-gray-400'
                }`}
              >
                {rate.direction === 'up' ? '▲' : rate.direction === 'down' ? '▼' : '●'}
                {formatPercent(rate.changePercent)}
              </span>
            </div>
          ))}

          {/* İkinci set - Sonsuz döngü için */}
          {rates.map((rate) => (
            <div key={`${rate.code}-2`} className="ticker-item flex items-center gap-2 px-6 py-2">
              <span className="font-medium text-gray-300">{rate.name}</span>
              <span className="font-bold text-white">
                {rate.code === 'BTC'
                  ? `$${rate.selling.toLocaleString('tr-TR')}`
                  : rate.code === 'BIST100'
                  ? rate.selling.toLocaleString('tr-TR')
                  : `₺${formatCurrency(rate.selling)}`}
              </span>
              <span
                className={`text-sm font-medium ${
                  rate.direction === 'up'
                    ? 'text-green-400'
                    : rate.direction === 'down'
                    ? 'text-red-400'
                    : 'text-gray-400'
                }`}
              >
                {rate.direction === 'up' ? '▲' : rate.direction === 'down' ? '▼' : '●'}
                {formatPercent(rate.changePercent)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
