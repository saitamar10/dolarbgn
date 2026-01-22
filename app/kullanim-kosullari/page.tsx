// ========================================
// DOLARBUGUN - Kullanım Koşulları Sayfası
// ========================================

import { Metadata } from 'next';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Kullanım Koşulları',
  description: `${siteConfig.name} kullanım koşulları ve şartları.`,
  alternates: {
    canonical: `${siteConfig.url}/kullanim-kosullari`,
  },
};

export default function KullanimKosullariPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-600 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold mb-2">Kullanım Koşulları</h1>
          <p className="text-blue-200">Web sitemizi kullanmadan önce lütfen okuyunuz</p>
        </div>
      </div>

      {/* İçerik */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 prose prose-lg max-w-none">
          <h2>1. Genel Hükümler</h2>
          <p>
            Bu web sitesini (<strong>{siteConfig.url}</strong>) kullanarak, aşağıdaki
            kullanım koşullarını kabul etmiş sayılırsınız. Bu koşulları kabul etmiyorsanız,
            lütfen sitemizi kullanmayınız.
          </p>

          <h2>2. Hizmet Tanımı</h2>
          <p>
            {siteConfig.name}, ekonomi ve finans haberleri, döviz kurları, altın fiyatları,
            borsa verileri ve piyasa analizleri sunan bir haber platformudur.
          </p>

          <h2>3. Yatırım Tavsiyesi Değildir</h2>
          <div className="bg-red-50 border-l-4 border-red-500 p-4 my-4">
            <p className="text-red-800 font-semibold">
              ÖNEMLİ UYARI: Bu sitede yayınlanan tüm içerikler yalnızca bilgilendirme
              amaçlıdır ve hiçbir şekilde yatırım tavsiyesi niteliği taşımaz.
            </p>
          </div>
          <p>
            Yatırım kararlarınızı vermeden önce mutlaka Sermaye Piyasası Kurulu (SPK)
            lisanslı bir yatırım danışmanına başvurunuz. Sitemizde yer alan bilgilere
            dayanarak yapılan yatırımlardan doğabilecek zararlardan {siteConfig.name}
            sorumlu tutulamaz.
          </p>

          <h2>4. Fikri Mülkiyet Hakları</h2>
          <p>
            Bu sitedeki tüm içerikler (metinler, görseller, logolar, tasarımlar)
            {siteConfig.name}'e aittir ve telif hakları ile korunmaktadır.
            İzinsiz kopyalama, dağıtım veya yayın yasaktır.
          </p>

          <h2>5. Kullanıcı Sorumlulukları</h2>
          <p>Kullanıcılar;</p>
          <ul>
            <li>Siteyi yasalara uygun şekilde kullanmayı</li>
            <li>Yanıltıcı veya sahte bilgi paylaşmamayı</li>
            <li>Sitenin güvenliğini tehlikeye atacak eylemlerden kaçınmayı</li>
            <li>Diğer kullanıcıların haklarına saygı göstermeyi</li>
          </ul>
          <p>kabul ve taahhüt ederler.</p>

          <h2>6. Veri Doğruluğu</h2>
          <p>
            Sitemizde yayınlanan döviz kurları, altın fiyatları ve borsa verileri
            güvenilir kaynaklardan alınmaktadır. Ancak, anlık değişimler nedeniyle
            verilerin her an güncel olduğu garanti edilemez. Kritik finansal kararlar
            için resmi kaynakları kontrol ediniz.
          </p>

          <h2>7. Üçüncü Taraf Bağlantıları</h2>
          <p>
            Sitemizde üçüncü taraf web sitelerine bağlantılar bulunabilir.
            Bu sitelerin içerik ve gizlilik politikalarından sorumlu değiliz.
          </p>

          <h2>8. Sorumluluk Sınırlaması</h2>
          <p>
            {siteConfig.name}, sitede yayınlanan bilgilerin doğruluğu, güncelliği
            veya eksiksizliği konusunda hiçbir garanti vermemektedir. Sitedeki
            bilgilerin kullanımından doğabilecek doğrudan veya dolaylı zararlardan
            sorumlu tutulamaz.
          </p>

          <h2>9. Değişiklikler</h2>
          <p>
            Bu kullanım koşullarını önceden haber vermeksizin değiştirme hakkımızı
            saklı tutarız. Değişiklikler sitede yayınlandığı tarihten itibaren
            geçerli olacaktır.
          </p>

          <h2>10. Uygulanacak Hukuk</h2>
          <p>
            Bu kullanım koşulları Türkiye Cumhuriyeti kanunlarına tabidir.
            Uyuşmazlık halinde İstanbul Mahkemeleri ve İcra Daireleri yetkilidir.
          </p>

          <h2>11. İletişim</h2>
          <p>
            Kullanım koşullarıyla ilgili sorularınız için: {siteConfig.contact.email}
          </p>
        </div>
      </div>
    </div>
  );
}
