// ========================================
// DOLARBUGUN - KVKK Aydınlatma Metni
// ========================================

import { Metadata } from 'next';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'KVKK Aydınlatma Metni',
  description: '6698 Sayılı Kişisel Verilerin Korunması Kanunu kapsamında aydınlatma metni.',
  alternates: {
    canonical: `${siteConfig.url}/kvkk`,
  },
};

export default function KVKKPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-600 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold mb-2">KVKK Aydınlatma Metni</h1>
          <p className="text-blue-200">6698 Sayılı Kişisel Verilerin Korunması Kanunu</p>
        </div>
      </div>

      {/* İçerik */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 prose prose-lg max-w-none">
          <h2>1. Veri Sorumlusu</h2>
          <p>
            6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca,
            kişisel verileriniz; veri sorumlusu olarak <strong>{siteConfig.name}</strong>
            tarafından aşağıda açıklanan kapsamda işlenebilecektir.
          </p>

          <h2>2. Kişisel Verilerin Toplanma Yöntemi</h2>
          <p>Kişisel verileriniz;</p>
          <ul>
            <li>Web sitemizi ziyaret etmeniz sırasında otomatik olarak (çerezler aracılığıyla)</li>
            <li>İletişim formu doldurmanız halinde</li>
            <li>E-posta ile iletişime geçmeniz halinde</li>
          </ul>
          <p>yöntemleriyle toplanmaktadır.</p>

          <h2>3. İşlenen Kişisel Veriler</h2>
          <ul>
            <li><strong>Kimlik Bilgileri:</strong> Ad, soyad (iletişim formunda paylaşılması halinde)</li>
            <li><strong>İletişim Bilgileri:</strong> E-posta adresi</li>
            <li><strong>İşlem Güvenliği:</strong> IP adresi, log kayıtları, tarayıcı bilgileri</li>
            <li><strong>Pazarlama:</strong> Çerez verileri, tercihler</li>
          </ul>

          <h2>4. Kişisel Verilerin İşlenme Amaçları</h2>
          <p>Kişisel verileriniz aşağıdaki amaçlarla işlenmektedir:</p>
          <ul>
            <li>Web sitesi hizmetlerinin sunulması</li>
            <li>Kullanıcı deneyiminin iyileştirilmesi</li>
            <li>İstatistiksel analizlerin yapılması</li>
            <li>Yasal yükümlülüklerin yerine getirilmesi</li>
            <li>Bilgi güvenliğinin sağlanması</li>
          </ul>

          <h2>5. Kişisel Verilerin Aktarılması</h2>
          <p>
            Kişisel verileriniz, yukarıda belirtilen amaçların gerçekleştirilmesi doğrultusunda,
            hizmet aldığımız üçüncü taraf hizmet sağlayıcılarına (hosting, analitik vb.)
            ve yasal zorunluluk halinde kamu kurumlarına aktarılabilecektir.
          </p>

          <h2>6. Kişisel Verilerin Saklanma Süresi</h2>
          <p>
            Kişisel verileriniz, işleme amacının gerektirdiği süre boyunca ve
            yasal saklama süreleri dahilinde muhafaza edilecektir.
          </p>

          <h2>7. KVKK Kapsamındaki Haklarınız</h2>
          <p>KVKK'nın 11. maddesi uyarınca aşağıdaki haklara sahipsiniz:</p>
          <ul>
            <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
            <li>İşlenmişse buna ilişkin bilgi talep etme</li>
            <li>İşlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme</li>
            <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme</li>
            <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme</li>
            <li>KVKK'nın 7. maddesinde öngörülen şartlar çerçevesinde silinmesini isteme</li>
            <li>Düzeltme ve silme işlemlerinin aktarılan üçüncü kişilere bildirilmesini isteme</li>
            <li>İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme</li>
            <li>Kanuna aykırı olarak işlenmesi sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme</li>
          </ul>

          <h2>8. Başvuru</h2>
          <p>
            Yukarıda belirtilen haklarınızı kullanmak için aşağıdaki kanallardan
            bizimle iletişime geçebilirsiniz:
          </p>
          <ul>
            <li><strong>E-posta:</strong> {siteConfig.contact.email}</li>
            <li><strong>Adres:</strong> {siteConfig.contact.address}</li>
          </ul>
          <p>
            Başvurularınız, talebinizin niteliğine göre en kısa sürede ve
            en geç 30 (otuz) gün içinde ücretsiz olarak sonuçlandırılacaktır.
          </p>
        </div>
      </div>
    </div>
  );
}
