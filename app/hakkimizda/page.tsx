// ========================================
// DOLARBUGUN - Hakkımızda Sayfası
// ========================================

import { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { Building2, Target, Users, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Hakkımızda',
  description: `${siteConfig.name} hakkında bilgi edinin. Türkiye'nin en hızlı ekonomi haber sitesi olarak misyonumuz ve vizyonumuz.`,
  alternates: {
    canonical: `${siteConfig.url}/hakkimizda`,
  },
};

export default function HakkimizdaPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Hakkımızda</h1>
          <p className="text-xl text-blue-100">
            Türkiye'nin en hızlı ve güvenilir ekonomi haber kaynağı
          </p>
        </div>
      </div>

      {/* İçerik */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Building2 className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Biz Kimiz?</h2>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>{siteConfig.name}</strong>, 2024 yılından bu yana Türkiye'nin önde gelen
            ekonomi ve finans haber platformlarından biri olarak hizmet vermektedir.
            Anlık döviz kurları, altın fiyatları, borsa verileri ve kapsamlı piyasa
            analizleriyle yatırımcılara ve ekonomiyi takip eden herkese güvenilir bilgi sunuyoruz.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Deneyimli ekonomi editörlerimiz ve gelişmiş teknoloji altyapımız sayesinde,
            piyasalardaki gelişmeleri anında sizlere aktarıyoruz. 7/24 güncellenen içeriklerimizle
            finansal kararlarınızı destekliyoruz.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-6 h-6 text-red-600" />
              <h3 className="text-xl font-bold text-gray-900">Misyonumuz</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Ekonomi ve finans haberlerini herkes için anlaşılır, hızlı ve güvenilir
              bir şekilde sunmak. Karmaşık piyasa verilerini sade bir dille aktararak
              finansal okuryazarlığa katkıda bulunmak.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-6 h-6 text-green-600" />
              <h3 className="text-xl font-bold text-gray-900">Vizyonumuz</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Türkiye'nin en çok güvenilen ekonomi haber kaynağı olmak.
              Yapay zeka destekli analiz araçları ve kişiselleştirilmiş içeriklerle
              geleceğin finans medyasını şekillendirmek.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Değerlerimiz</h2>
          </div>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-blue-600 rounded-full mt-2"></span>
              <div>
                <strong className="text-gray-900">Güvenilirlik:</strong>
                <span className="text-gray-700"> Doğrulanmış kaynaklardan, manipülasyondan uzak habercilik.</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-blue-600 rounded-full mt-2"></span>
              <div>
                <strong className="text-gray-900">Hız:</strong>
                <span className="text-gray-700"> Piyasa hareketlerini anında sizlere ulaştırma.</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-blue-600 rounded-full mt-2"></span>
              <div>
                <strong className="text-gray-900">Şeffaflık:</strong>
                <span className="text-gray-700"> Veri kaynaklarımızı açıkça belirtme, bağımsız yayıncılık.</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-blue-600 rounded-full mt-2"></span>
              <div>
                <strong className="text-gray-900">Erişilebilirlik:</strong>
                <span className="text-gray-700"> Herkesin anlayabileceği sade bir dil kullanma.</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Uyarı */}
        <div className="mt-8 p-6 bg-yellow-50 border border-yellow-200 rounded-xl">
          <p className="text-sm text-yellow-800">
            <strong>Önemli Uyarı:</strong> {siteConfig.name}'de yayınlanan içerikler
            yalnızca bilgilendirme amaçlıdır ve yatırım tavsiyesi niteliği taşımaz.
            Yatırım kararlarınızı vermeden önce mutlaka lisanslı bir yatırım danışmanına başvurunuz.
          </p>
        </div>
      </div>
    </div>
  );
}
