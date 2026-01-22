// ========================================
// DOLARBUGUN - Admin Cron Ayarları
// ========================================

import { Clock, Save, Play, Pause } from 'lucide-react';

export default function AdminCronPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Cron Ayarları</h1>
      </div>

      {/* Cron Zamanları */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Otomatik Haber Üretim Saatleri
        </h2>

        <form className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-900">🌅 Sabah Haberi</h3>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                </label>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Saat</label>
                <input
                  type="time"
                  defaultValue="09:00"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-900">☀️ Öğle Haberi</h3>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                </label>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Saat</label>
                <input
                  type="time"
                  defaultValue="13:00"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-900">🌆 Akşam Haberi</h3>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                </label>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Saat</label>
                <input
                  type="time"
                  defaultValue="17:30"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Ek Ayarlar */}
          <div className="border-t pt-6 space-y-4">
            <div className="flex items-center gap-4">
              <input type="checkbox" id="autoPublish" defaultChecked className="w-4 h-4 text-blue-600" />
              <label htmlFor="autoPublish" className="text-gray-700">
                Haberleri otomatik yayınla (işaretlenmezse taslak olarak kalır)
              </label>
            </div>

            <div className="flex items-center gap-4">
              <input type="checkbox" id="autoImage" defaultChecked className="w-4 h-4 text-blue-600" />
              <label htmlFor="autoImage" className="text-gray-700">
                Haberlere otomatik görsel üret (AI)
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Save className="w-4 h-4" />
            Kaydet
          </button>
        </form>
      </div>

      {/* Manuel Tetikleme */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Manuel Tetikleme</h2>
        <p className="text-gray-600 mb-4">
          Aşağıdaki butonlarla cron job'ları manuel olarak tetikleyebilirsiniz.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href="/api/cron/morning"
            target="_blank"
            className="flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-800 rounded-lg hover:bg-orange-200"
          >
            <Play className="w-4 h-4" />
            Sabah Haberi Üret
          </a>
          <a
            href="/api/cron/noon"
            target="_blank"
            className="flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg hover:bg-yellow-200"
          >
            <Play className="w-4 h-4" />
            Öğle Haberi Üret
          </a>
          <a
            href="/api/cron/evening"
            target="_blank"
            className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-800 rounded-lg hover:bg-purple-200"
          >
            <Play className="w-4 h-4" />
            Akşam Haberi Üret
          </a>
        </div>
      </div>

      {/* Cron Komutları */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Sunucu Cron Komutları</h2>
        <p className="text-gray-600 mb-4">
          Sunucunuzda aşağıdaki cron komutlarını ekleyin:
        </p>

        <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
          <p># Crontab düzenle: crontab -e</p>
          <p className="mt-2"># Sabah haberi (09:00)</p>
          <p>0 9 * * * curl "https://SITEADRESI/api/cron/morning?secret=CRON_SECRET"</p>
          <p className="mt-2"># Öğle haberi (13:00)</p>
          <p>0 13 * * * curl "https://SITEADRESI/api/cron/noon?secret=CRON_SECRET"</p>
          <p className="mt-2"># Akşam haberi (17:30)</p>
          <p>30 17 * * * curl "https://SITEADRESI/api/cron/evening?secret=CRON_SECRET"</p>
        </div>
      </div>
    </div>
  );
}
