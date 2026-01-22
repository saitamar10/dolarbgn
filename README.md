# DolarBugün - Ekonomi Haber Sitesi

Türkiye'nin en hızlı ekonomi haber sitesi. Anlık dolar, euro, altın kurları ve piyasa haberleri.

## 🚀 Özellikler

- ✅ **Gerçek Zamanlı Kurlar**: exchangerate-api.com ve CoinGecko API entegrasyonu
- ✅ **Otomatik Haber Üretimi**: Sabah, öğle ve akşam zamanlanmış haberler
- ✅ **RSS Feed Desteği**: Tüm haberler ve kategori bazlı RSS
- ✅ **SEO Optimizasyonu**: Schema.org, OpenGraph, Twitter Cards
- ✅ **Responsive Tasarım**: Mobil uyumlu modern arayüz
- ✅ **Statik Sayfalar**: Hakkımızda, İletişim, KVKK, Gizlilik Politikası

## 📁 Proje Yapısı

```
dolarbugun/
├── app/
│   ├── api/
│   │   ├── cron/
│   │   │   ├── morning/route.ts    # Sabah haberi (09:00)
│   │   │   ├── noon/route.ts       # Öğle haberi (13:00)
│   │   │   └── evening/route.ts    # Akşam haberi (17:30)
│   │   └── generate/route.ts       # Manuel haber üretici
│   ├── feed/
│   │   └── [category]/route.ts     # Kategori bazlı RSS
│   ├── rss.xml/route.ts            # Ana RSS feed
│   ├── [category]/page.tsx         # Kategori sayfaları
│   ├── haber/[slug]/page.tsx       # Haber detay
│   ├── hakkimizda/page.tsx
│   ├── iletisim/page.tsx
│   ├── gizlilik-politikasi/page.tsx
│   ├── kvkk/page.tsx
│   ├── kullanim-kosullari/page.tsx
│   ├── cerez-politikasi/page.tsx
│   └── page.tsx                    # Anasayfa
├── components/
│   ├── Ticker.tsx                  # Kur şeridi
│   ├── ExchangeRatesWidget.tsx     # Kur widget
│   ├── HeadlineSlider.tsx          # Manşet slider
│   ├── ShareButtons.tsx            # Paylaşım butonları
│   └── ...
├── lib/
│   ├── exchange-service.ts         # Kur API servisi
│   ├── news-generator.ts           # Otomatik haber üretici
│   ├── db.ts                       # JSON veritabanı
│   └── seo-utils.ts               # SEO yardımcıları
├── config/
│   └── site.ts                     # Site yapılandırması
└── data/
    └── news.json                   # Haber veritabanı
```

## ⚙️ Kurulum

### 1. Bağımlılıkları Yükle
```bash
npm install
```

### 2. Environment Değişkenleri (.env.local)
```env
# Cron API Güvenlik Anahtarı
CRON_SECRET=your-secret-key-here

# Site URL (production için)
NEXT_PUBLIC_SITE_URL=https://dolarbugun.com
```

### 3. Geliştirme Sunucusu
```bash
npm run dev
```

### 4. Production Build
```bash
npm run build
npm start
```

## 📡 API Endpoints

### Kur Verileri
Kurlar otomatik olarak `lib/exchange-service.ts` üzerinden çekilir:
- **Kaynak**: exchangerate-api.com (Döviz), CoinGecko (Bitcoin)
- **Cache**: 5 dakika
- **Fallback**: Son bilinen değerler

### Cron Job API'leri
```bash
# Sabah haberi oluştur (09:00)
GET /api/cron/morning?secret=YOUR_SECRET

# Öğle haberi oluştur (13:00)
GET /api/cron/noon?secret=YOUR_SECRET

# Akşam haberi oluştur (17:30)
GET /api/cron/evening?secret=YOUR_SECRET
```

### RSS Feed'leri
```
/rss.xml           # Tüm haberler
/feed/doviz        # Döviz haberleri
/feed/altin        # Altın haberleri
/feed/borsa        # Borsa haberleri
/feed/kripto       # Kripto haberleri
/feed/ekonomi      # Ekonomi haberleri
```

## ⏰ Cron Job Yapılandırması

### Linux/macOS (crontab)
```bash
# Crontab düzenle
crontab -e

# Ekle:
0 9 * * * curl "https://dolarbugun.com/api/cron/morning?secret=YOUR_SECRET"
0 13 * * * curl "https://dolarbugun.com/api/cron/noon?secret=YOUR_SECRET"
30 17 * * * curl "https://dolarbugun.com/api/cron/evening?secret=YOUR_SECRET"
```

### Vercel Cron (vercel.json)
```json
{
  "crons": [
    {
      "path": "/api/cron/morning?secret=YOUR_SECRET",
      "schedule": "0 9 * * *"
    },
    {
      "path": "/api/cron/noon?secret=YOUR_SECRET",
      "schedule": "0 13 * * *"
    },
    {
      "path": "/api/cron/evening?secret=YOUR_SECRET",
      "schedule": "30 17 * * *"
    }
  ]
}
```

### GitHub Actions
```yaml
name: Generate News
on:
  schedule:
    - cron: '0 6 * * *'  # UTC (Türkiye 09:00)
    - cron: '0 10 * * *' # UTC (Türkiye 13:00)
    - cron: '30 14 * * *' # UTC (Türkiye 17:30)

jobs:
  generate:
    runs-on: ubuntu-latest
    steps:
      - name: Trigger Morning News
        if: github.event.schedule == '0 6 * * *'
        run: curl "${{ secrets.SITE_URL }}/api/cron/morning?secret=${{ secrets.CRON_SECRET }}"
      # ... diğer saatler için benzer
```

## 🔧 Yapılandırma

`config/site.ts` dosyasından site ayarlarını düzenleyebilirsiniz:

```typescript
export const siteConfig = {
  name: 'DolarBugün',
  url: 'https://dolarbugun.com',
  description: '...',
  contact: {
    email: 'info@dolarbugun.com',
    phone: '+90 212 XXX XX XX',
  },
  cron: {
    morningNews: '09:00',
    noonNews: '13:00',
    eveningNews: '17:30',
    autoPublish: true,
  },
  // ...
};
```

## 📊 Kur API Kaynakları

| Veri | Kaynak | Güncelleme |
|------|--------|------------|
| USD/TRY | exchangerate-api.com | 5 dk |
| EUR/TRY | exchangerate-api.com | 5 dk |
| GBP/TRY | exchangerate-api.com | 5 dk |
| Gram Altın | Hesaplama (Ons × USD) | 5 dk |
| BIST 100 | Simülasyon* | 5 dk |
| Bitcoin | CoinGecko | 5 dk |

*BIST 100 için gerçek API entegrasyonu eklenebilir.

## 🛠️ Geliştirme Notları

### Yeni Kategori Ekleme
1. `config/site.ts` → `categories` dizisine ekle
2. `app/feed/[category]/route.ts` → `categoryMap` objesine ekle
3. `app/[category]/page.tsx` → `categoryConfig` objesine ekle

### Haber Şablonu Düzenleme
`lib/news-generator.ts` dosyasındaki şablonları düzenleyebilirsiniz.

## 📄 Lisans

Bu proje özel kullanım içindir. Ticari kullanım için izin alınız.

## 📞 İletişim

- **E-posta**: info@dolarbugun.com
- **Web**: https://dolarbugun.com
