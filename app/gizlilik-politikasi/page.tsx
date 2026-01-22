// ========================================
// DOLARBUGUN - Gizlilik Politikası Sayfası
// ========================================

import { Metadata } from 'next';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Gizlilik Politikası',
  description: `${siteConfig.name} gizlilik politikası. Kişisel verilerinizin nasıl toplandığı, kullanıldığı ve korunduğu hakkında bilgi.`,
  alternates: {
    canonical: `${siteConfig.url}/gizlilik-politikasi`,
  },
};

export default function GizlilikPolitikasiPage() {
  const lastUpdated = '21 Ocak 2025';

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-600 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold mb-2">Gizlilik Politikası</h1>
          <p className="text-blue-200">Son güncelleme: {lastUpdated}</p>
        </div>
      </div>

      {/* İçerik */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 prose prose-lg max-w-none">
          <h2>1. Giriş</h2>
          <p>
            <strong>{siteConfig.name}</strong> olarak, kullanıcılarımızın gizliliğine saygı duyuyor
            ve kişisel verilerinizi korumayı taahhüt ediyoruz. Bu Gizlilik Politikası,
            web sitemizi kullandığınızda kişisel verilerinizin nasıl toplandığını,
            kullanıldığını ve korunduğunu açıklamaktadır.
          </p>

          <h2>2. Toplanan Veriler</h2>
          <p>Sitemizi ziyaret ettiğinizde aşağıdaki bilgileri toplayabiliriz:</p>
          <ul>
            <li><strong>Otomatik olarak toplanan veriler:</strong> IP adresi, tarayıcı türü, ziyaret edilen sayfalar, ziyaret süresi, tıklama verileri</li>
            <li><strong>Çerezler:</strong> Oturum çerezleri, tercih çerezleri, analitik çerezleri</li>
            <li><strong>İletişim formları:</strong> Ad, e-posta adresi, mesaj içeriği (yalnızca gönüllü olarak sağlandığında)</li>
          </ul>

          <h2>3. Verilerin Kullanım Amaçları</h2>
          <p>Topladığımız verileri şu amaçlarla kullanıyoruz:</p>
          <ul>
            <li>Web sitesinin işleyişini sağlamak ve iyileştirmek</li>
            <li>Kullanıcı deneyimini kişiselleştirmek</li>
            <li>Site trafiğini analiz etmek</li>
            <li>Güvenlik önlemleri almak</li>
            <li>İletişim taleplerine yanıt vermek</li>
          </ul>

          <h2>4. Üçüncü Taraf Hizmetler</h2>
          <p>Sitemizde aşağıdaki üçüncü taraf hizmetleri kullanılabilir:</p>
          <ul>
            <li><strong>Google Analytics:</strong> Site trafiği analizi</li>
            <li><strong>Google AdSense:</strong> Reklam gösterimi (varsa)</li>
            <li><strong>Sosyal medya eklentileri:</strong> Paylaşım butonları</li>
          </ul>

          <h2>5. Çerezler</h2>
          <p>
            Çerezler, web sitemizin düzgün çalışması ve deneyiminizi iyileştirmek için kullanılır.
            Tarayıcı ayarlarınızdan çerezleri devre dışı bırakabilirsiniz, ancak bu durumda
            sitenin bazı özellikleri düzgün çalışmayabilir.
          </p>

          <h2>6. Veri Güvenliği</h2>
          <p>
            Kişisel verilerinizi korumak için endüstri standardı güvenlik önlemleri uyguluyoruz.
            Ancak, internet üzerinden veri aktarımının %100 güvenli olmadığını unutmayınız.
          </p>

          <h2>7. Haklarınız</h2>
          <p>KVKK kapsamında aşağıdaki haklara sahipsiniz:</p>
          <ul>
            <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
            <li>İşlenmişse bilgi talep etme</li>
            <li>Verilerin düzeltilmesini veya silinmesini isteme</li>
            <li>İşlemenin kısıtlanmasını isteme</li>
            <li>Veri taşınabilirliği hakkı</li>
          </ul>

          <h2>8. İletişim</h2>
          <p>
            Gizlilik politikamızla ilgili sorularınız için bizimle iletişime geçebilirsiniz:
          </p>
          <ul>
            <li><strong>E-posta:</strong> {siteConfig.contact.email}</li>
            <li><strong>Adres:</strong> {siteConfig.contact.address}</li>
          </ul>

          <h2>9. Değişiklikler</h2>
          <p>
            Bu gizlilik politikasını zaman zaman güncelleyebiliriz.
            Önemli değişiklikler yapıldığında sitemizde duyuru yapılacaktır.
          </p>
        </div>
      </div>
    </div>
  );
}
