// ========================================
// DOLARBUGUN - Site Yapılandırması
// Merkezi Ayarlar ve Konfigürasyon
// ========================================

export const siteConfig = {
  // Temel Bilgiler
  name: 'DolarBugün',
  url: 'https://dolarbugun.com',
  description: 'Türkiye\'nin en hızlı ekonomi haber sitesi. Anlık dolar, euro, altın kurları ve piyasa haberleri.',

  // Logo ve Görseller
  logo: '/images/logo.png',
  ogImage: '/images/og-image.jpg',
  favicon: '/favicon.ico',

  // İletişim Bilgileri
  contact: {
    email: 'info@dolarbugun.com',
    phone: '+90 212 XXX XX XX',
    address: 'İstanbul, Türkiye',
  },

  // Sosyal Medya
  social: {
    twitter: 'https://twitter.com/dolarbugun',
    facebook: 'https://facebook.com/dolarbugun',
    instagram: 'https://instagram.com/dolarbugun',
    youtube: 'https://youtube.com/@dolarbugun',
    linkedin: 'https://linkedin.com/company/dolarbugun',
  },

  // Varsayılan Yazar
  defaultAuthor: {
    name: 'DolarBugün Ekonomi',
    title: 'Ekonomi Editörü',
    avatar: '/images/authors/default-avatar.jpg',
  },

  // Cron Ayarları (saat formatı: HH:MM)
  cron: {
    morningNews: '09:00',
    noonNews: '13:00',
    eveningNews: '17:30',
    // Haberlerin otomatik yayınlanıp yayınlanmayacağı
    autoPublish: true,
  },

  // API Ayarları
  api: {
    // Kur verisi cache süresi (milisaniye)
    cacheDuration: 5 * 60 * 1000, // 5 dakika
    // RSS'de gösterilecek maksimum haber sayısı
    rssLimit: 50,
  },

  // SEO Ayarları
  seo: {
    titleTemplate: '%s | DolarBugün',
    defaultTitle: 'DolarBugün - Anlık Dolar, Euro, Altın Kurları ve Ekonomi Haberleri',
    defaultKeywords: [
      'dolar kuru',
      'euro kuru',
      'altın fiyatları',
      'borsa istanbul',
      'bist 100',
      'ekonomi haberleri',
      'döviz kurları',
      'anlık kurlar',
      'piyasa haberleri',
      'kripto para',
      'bitcoin',
    ],
  },

  // Kategoriler
  categories: [
    { name: 'Döviz', slug: 'doviz', description: 'Dolar, Euro ve döviz piyasası haberleri', icon: '💱' },
    { name: 'Altın', slug: 'altin', description: 'Altın fiyatları ve değerli maden haberleri', icon: '🥇' },
    { name: 'Borsa', slug: 'borsa', description: 'BIST ve dünya borsaları haberleri', icon: '📈' },
    { name: 'Kripto', slug: 'kripto', description: 'Bitcoin ve kripto para haberleri', icon: '₿' },
    { name: 'Ekonomi', slug: 'ekonomi', description: 'Türkiye ve dünya ekonomisi haberleri', icon: '🏦' },
  ],

  // Footer Linkleri
  footerLinks: {
    kurumsal: [
      { name: 'Hakkımızda', href: '/hakkimizda' },
      { name: 'İletişim', href: '/iletisim' },
      { name: 'Reklam', href: '/reklam' },
    ],
    yasal: [
      { name: 'Gizlilik Politikası', href: '/gizlilik-politikasi' },
      { name: 'Kullanım Koşulları', href: '/kullanim-kosullari' },
      { name: 'KVKK Aydınlatma Metni', href: '/kvkk' },
      { name: 'Çerez Politikası', href: '/cerez-politikasi' },
    ],
  },
};

export type SiteConfig = typeof siteConfig;
