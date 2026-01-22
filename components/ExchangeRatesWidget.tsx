// ========================================
// DOLARBUGUN - Canlı Kur Widget Bileşeni
// Sidebar veya Anasayfa için Kur Tablosu
// YENİ SERVİSLERLE UYUMLU
// ========================================

import { getExchangeRates, formatCurrency, formatPercent } from '@/lib/services/exchange-rate-service';
import { getGoldPrices } from '@/lib/services/gold-price-service';
import { TrendingUp, TrendingDown, Minus, RefreshCw } from 'lucide-react';

interface RateItem {
  code: string;
  name: string;
  selling: number;
  changePercent: number;
  direction: 'up' | 'down' | 'stable';
}

interface ExchangeRatesWidgetProps {
  showTitle?: boolean;
  compact?: boolean;
}

export default async function ExchangeRatesWidget({
  showTitle = true,
  compact = false
}: ExchangeRatesWidgetProps) {
  const [exchangeRates, goldPrices] = await Promise.all([
    getExchangeRates(),
    getGoldPrices()
  ]);

  // Kur dizisi oluştur
  const ratesArray: RateItem[] = [
    {
      code: 'USD',
      name: 'Amerikan Doları',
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
      name: 'İngiliz Sterlini',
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
      selling: 9850,
      changePercent: 0.45,
      direction: 'up'
    },
    {
      code: 'BTC',
      name: 'Bitcoin',
      selling: 101500,
      changePercent: 1.2,
      direction: 'up'
    }
  ];

  const lastUpdate = new Date().toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      {showTitle && (
        <div className="bg-gradient-to-r from-blue-800 to-blue-600 px-4 py-3">
          <div className="flex items-center justify-between">
            <h3 className="text-white font-bold text-lg">📊 Anlık Kurlar</h3>
            <div className="flex items-center gap-1 text-blue-200 text-xs">
              <RefreshCw className="w-3 h-3" />
              <span>{lastUpdate}</span>
            </div>
          </div>
        </div>
      )}

      <div className={compact ? 'divide-y divide-gray-100' : 'p-2'}>
        {ratesArray.map((rate) => {
          const isBTC = rate.code === 'BTC';
          const isBIST = rate.code === 'BIST100';
          const decimals = isBTC || isBIST ? 0 : 2;

          return (
            <div
              key={rate.code}
              className={`flex items-center justify-between ${
                compact ? 'px-4 py-3' : 'px-3 py-2 rounded-lg hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                  rate.direction === 'up' ? 'bg-green-500' :
                  rate.direction === 'down' ? 'bg-red-500' : 'bg-gray-400'
                }`}>
                  {rate.code === 'USD' && '$'}
                  {rate.code === 'EUR' && '€'}
                  {rate.code === 'GBP' && '£'}
                  {rate.code === 'XAU' && '🥇'}
                  {rate.code === 'BIST100' && '📈'}
                  {rate.code === 'BTC' && '₿'}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{rate.name}</p>
                  <p className="text-xs text-gray-500">{rate.code}</p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-bold text-gray-900">
                  {isBTC
                    ? `$${rate.selling.toLocaleString('tr-TR')}`
                    : isBIST
                    ? rate.selling.toLocaleString('tr-TR')
                    : `${formatCurrency(rate.selling, decimals)} TL`}
                </p>
                <div className={`flex items-center justify-end gap-1 text-sm ${
                  rate.direction === 'up' ? 'text-green-600' :
                  rate.direction === 'down' ? 'text-red-600' : 'text-gray-500'
                }`}>
                  {rate.direction === 'up' && <TrendingUp className="w-3 h-3" />}
                  {rate.direction === 'down' && <TrendingDown className="w-3 h-3" />}
                  {rate.direction === 'stable' && <Minus className="w-3 h-3" />}
                  <span>{formatPercent(rate.changePercent)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-gray-50 px-4 py-2 text-center">
        <p className="text-xs text-gray-500">
          Kaynak: exchangerate-api.com
        </p>
      </div>
    </div>
  );
}
