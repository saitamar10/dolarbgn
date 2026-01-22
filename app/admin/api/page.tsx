// ========================================
// DOLARBUGUN - Admin API Ayarları
// ========================================

import { Key, Save, RefreshCw } from 'lucide-react';

export default function AdminAPIPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">API Ayarları</h1>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Key className="w-5 h-5" />
          API Anahtarları
        </h2>

        <form className="space-y-6">
          {/* Döviz API */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Döviz API (exchangerate-api.com)
            </label>
            <input
              type="text"
              placeholder="API anahtarını girin (opsiyonel - ücretsiz tier)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Boş bırakılırsa ücretsiz tier kullanılır (günde 1500 istek)
            </p>
          </div>

          {/* Altın API */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Altın API (goldapi.io)
            </label>
            <input
              type="password"
              placeholder="GOLD_API_KEY"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Ons altın fiyatları için gerekli
            </p>
          </div>

          {/* Metals API */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Metals API (metals-api.com) - Alternatif
            </label>
            <input
              type="password"
              placeholder="METALS_API_KEY"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* OpenAI API */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              OpenAI API (DALL-E Görsel Üretimi)
            </label>
            <input
              type="password"
              placeholder="OPENAI_API_KEY"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Haber görselleri için DALL-E 3 kullanılır
            </p>
          </div>

          {/* Replicate API */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Replicate API (Stable Diffusion - Alternatif)
            </label>
            <input
              type="password"
              placeholder="REPLICATE_API_KEY"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              OpenAI yoksa Replicate kullanılır
            </p>
          </div>

          {/* Cron Secret */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cron Güvenlik Anahtarı
            </label>
            <input
              type="text"
              defaultValue="dolarbugun-cron-2024"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Cron API çağrıları için güvenlik anahtarı
            </p>
          </div>

          {/* Cache Süresi */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Kur Cache Süresi (dakika)
            </label>
            <input
              type="number"
              defaultValue={5}
              min={1}
              max={60}
              className="w-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Save className="w-4 h-4" />
              Kaydet
            </button>
            <button
              type="button"
              className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <RefreshCw className="w-4 h-4" />
              Cache Temizle
            </button>
          </div>
        </form>
      </div>

      {/* API Durumları */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">API Durumları</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="font-medium">Döviz API</span>
            <span className="px-2 py-1 bg-green-100 text-green-800 text-sm rounded">Aktif</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="font-medium">CoinGecko (Bitcoin)</span>
            <span className="px-2 py-1 bg-green-100 text-green-800 text-sm rounded">Aktif</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="font-medium">Altın API</span>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-sm rounded">Fallback</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="font-medium">Görsel API (DALL-E)</span>
            <span className="px-2 py-1 bg-gray-100 text-gray-800 text-sm rounded">API Key Gerekli</span>
          </div>
        </div>
      </div>
    </div>
  );
}
