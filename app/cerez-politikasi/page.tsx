// ========================================
// DOLARBUGUN - Çerez Politikası Sayfası
// ========================================

import { Metadata } from 'next';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Çerez Politikası',
  description: `${siteConfig.name} çerez (cookie) politikası. Çerezlerin nasıl kullanıldığı hakkında bilgi.`,
  alternates: {
    canonical: `${siteConfig.url}/cerez-politikasi`,
  },
};

export default function CerezPolitikasiPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-600 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold mb-2">Çerez Politikası</h1>
          <p className="text-blue-200">Web sitemizde çerezleri nasıl kullandığımız hakkında</p>
        </div>
      </div>

      {/* İçerik */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 prose prose-lg max-w-none">
          <h2>Çerez Nedir?</h2>
          <p>
            Çerezler (cookies), web sitelerinin cihazınıza yerleştirdiği küçük metin dosyalarıdır.
            Bu dosyalar, web sitesinin daha iyi çalışmasını sağlar ve site kullanımınız hakkında
            bilgi toplar.
          </p>

          <h2>Kullandığımız Çerez Türleri</h2>

          <h3>1. Zorunlu Çerezler</h3>
          <p>
            Web sitesinin düzgün çalışması için gerekli olan çerezlerdir.
            Bu çerezler olmadan site düzgün çalışmaz.
          </p>
          <ul>
            <li>Oturum yönetimi</li>
            <li>Güvenlik kontrolleri</li>
            <li>Yük dengeleme</li>
          </ul>

          <h3>2. Performans Çerezleri</h3>
          <p>
            Ziyaretçilerin siteyi nasıl kullandığını anlamamıza yardımcı olur.
          </p>
          <ul>
            <li>Ziyaret edilen sayfalar</li>
            <li>Hata mesajları</li>
            <li>Sayfa yüklenme süreleri</li>
          </ul>

          <h3>3. İşlevsellik Çerezleri</h3>
          <p>
            Tercihlerinizi hatırlayarak daha kişiselleştirilmiş bir deneyim sunar.
          </p>
          <ul>
            <li>Dil tercihi</li>
            <li>Bölge ayarları</li>
            <li>Özelleştirilmiş içerik</li>
          </ul>

          <h3>4. Hedefleme/Reklam Çerezleri</h3>
          <p>
            İlgi alanlarınıza göre reklam göstermek için kullanılır.
          </p>
          <ul>
            <li>Google AdSense çerezleri</li>
            <li>Sosyal medya çerezleri</li>
          </ul>

          <h2>Üçüncü Taraf Çerezleri</h2>
          <p>Sitemizde aşağıdaki üçüncü taraf hizmetlerinin çerezleri kullanılabilir:</p>
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-2 text-left">Hizmet</th>
                <th className="border border-gray-300 p-2 text-left">Amaç</th>
                <th className="border border-gray-300 p-2 text-left">Tür</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-2">Google Analytics</td>
                <td className="border border-gray-300 p-2">Site trafiği analizi</td>
                <td className="border border-gray-300 p-2">Performans</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2">Google AdSense</td>
                <td className="border border-gray-300 p-2">Reklam gösterimi</td>
                <td className="border border-gray-300 p-2">Hedefleme</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2">Facebook Pixel</td>
                <td className="border border-gray-300 p-2">Sosyal medya entegrasyonu</td>
                <td className="border border-gray-300 p-2">Hedefleme</td>
              </tr>
            </tbody>
          </table>

          <h2>Çerezleri Yönetme</h2>
          <p>
            Tarayıcı ayarlarınızdan çerezleri yönetebilir veya silebilirsiniz.
            Ancak çerezleri devre dışı bırakmanız, sitemizin bazı özelliklerinin
            düzgün çalışmamasına neden olabilir.
          </p>

          <h3>Tarayıcı Ayarları</h3>
          <ul>
            <li><strong>Chrome:</strong> Ayarlar → Gizlilik ve Güvenlik → Çerezler</li>
            <li><strong>Firefox:</strong> Seçenekler → Gizlilik & Güvenlik → Çerezler</li>
            <li><strong>Safari:</strong> Tercihler → Gizlilik → Çerezler</li>
            <li><strong>Edge:</strong> Ayarlar → Site izinleri → Çerezler</li>
          </ul>

          <h2>Daha Fazla Bilgi</h2>
          <p>
            Çerezler hakkında daha fazla bilgi için: {' '}
            <a href="https://www.aboutcookies.org" target="_blank" rel="noopener noreferrer">
              www.aboutcookies.org
            </a>
          </p>

          <h2>İletişim</h2>
          <p>
            Çerez politikamızla ilgili sorularınız için: {siteConfig.contact.email}
          </p>
        </div>
      </div>
    </div>
  );
}
