// ========================================
// DOLARBUGUN - Admin Dashboard
// ========================================

import Link from 'next/link';
import { getNews } from '@/lib/db';
import {
  Newspaper,
  TrendingUp,
  Clock,
  Zap,
  RefreshCw,
  Plus,
  Settings
} from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function AdminDashboard() {
  const news = getNews();
  const totalNews = news.length;
  const todayNews = news.filter(n => {
    const newsDate = new Date(n.date).toDateString();
    const today = new Date().toDateString();
    return newsDate === today;
  }).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <div className="flex gap-3">
          <Link
            href="/admin/haberler/yeni"
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <Plus className="w-4 h-4" />
            Yeni Haber
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Toplam Haber</p>
              <p className="text-3xl font-bold text-gray-900">{totalNews}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Newspaper className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Bugünkü Haberler</p>
              <p className="text-3xl font-bold text-gray-900">{todayNews}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Cron Durumu</p>
              <p className="text-lg font-bold text-green-600">Aktif</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">API Durumu</p>
              <p className="text-lg font-bold text-green-600">Çalışıyor</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <Zap className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Hızlı İşlemler</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/api/cron/morning"
            target="_blank"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            <RefreshCw className="w-5 h-5 text-blue-600" />
            <div>
              <p className="font-medium">Sabah Haberi Üret</p>
              <p className="text-sm text-gray-500">Manuel tetikle</p>
            </div>
          </a>
          <a
            href="/api/cron/noon"
            target="_blank"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            <RefreshCw className="w-5 h-5 text-green-600" />
            <div>
              <p className="font-medium">Öğle Haberi Üret</p>
              <p className="text-sm text-gray-500">Manuel tetikle</p>
            </div>
          </a>
          <a
            href="/api/cron/evening"
            target="_blank"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            <RefreshCw className="w-5 h-5 text-orange-600" />
            <div>
              <p className="font-medium">Akşam Haberi Üret</p>
              <p className="text-sm text-gray-500">Manuel tetikle</p>
            </div>
          </a>
        </div>
      </div>

      {/* Recent News */}
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Son Haberler</h2>
          <Link href="/admin/haberler" className="text-blue-600 hover:underline text-sm">
            Tümünü Gör →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-500 text-sm border-b">
                <th className="pb-3 font-medium">Başlık</th>
                <th className="pb-3 font-medium">Tarih</th>
                <th className="pb-3 font-medium">Kategori</th>
                <th className="pb-3 font-medium">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {news.slice(0, 5).map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="py-3">
                    <p className="font-medium text-gray-900 truncate max-w-xs">{item.title}</p>
                  </td>
                  <td className="py-3 text-sm text-gray-500">
                    {new Date(item.date).toLocaleDateString('tr-TR')}
                  </td>
                  <td className="py-3">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                      {item.tags[0]}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <Link
                        href={`/haber/${item.slug}`}
                        target="_blank"
                        className="text-blue-600 hover:underline text-sm"
                      >
                        Görüntüle
                      </Link>
                      <Link
                        href={`/admin/haberler/${item.id}`}
                        className="text-gray-600 hover:underline text-sm"
                      >
                        Düzenle
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
