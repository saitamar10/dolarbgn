# DolarBugun - Dokümantasyon

## 📋 Proje Özeti

DolarBugun, Vercel uyumlu, serverless mimariye sahip tam teşekküllü bir ekonomi haber portalıdır. Next.js 14 (App Router) ile geliştirilmiş olup, anlık döviz kurları, altın fiyatları ve otomatik haber üretimi özelliklerine sahiptir.

---

## 🏗️ Mimari

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (Next.js 14)                    │
│  ├── Anasayfa (Canlı kurlar, Manşet slider, Haberler)       │
│  ├── Haber Detay (SEO, Schema.org, Paylaşım butonları)      │
│  ├── Kategori Sayfaları (Döviz, Altın, Borsa, Kripto)       │
│  └── Admin Panel (Güvenli, JWT korumalı)                    │
├─────────────────────────────────────────────────────────────┤
│                     API ROUTES (Serverless)                  │
│  ├── /api/auth/* (Login, Logout, Session)                   │
│  ├── /api/admin/news (CRUD işlemleri)                       │
│  ├── /api/cron/* (Otomatik haber üretimi - güvenli)         │
│  └── /api/rates (Güncel kurlar)                             │
├─────────────────────────────────────────────────────────────┤
│                     SERVİSLER (lib/services/)                │
│  ├── exchange-rate-service.ts (Döviz kurları)               │
│  ├── gold-price-service.ts (Altın fiyatları - DOĞRU FORMÜL) │
│  ├── image-service.ts (Unsplash - API anahtarsız)           │
│  └── admin-auth-service.ts (JWT + bcrypt)                   │
├─────────────────────────────────────────────────────────────┤
│                     VERİ KATMANI (JSON dosyaları)            │
│  ├── data/news.json (Haberler)                              │
│  ├── data/users.json (Admin kullanıcılar)                   │
│  ├── data/settings.json (Site ayarları)                     │
│  └── data/rates-cache.json (Kur önbelleği)                  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔐 Güvenlik

### Admin Panel Güvenliği
- **JWT Token**: `jose` kütüphanesi ile Edge-uyumlu JWT
- **Şifre Hash**: `bcryptjs` ile güvenli hash'leme
- **Rate Limiting**: 5 başarısız deneme = 15 dakika kilitleme
- **HttpOnly Cookie**: XSS koruması
- **Session Süresi**: 24 saat (Beni hatırla: 7 gün)

### Cron Güvenliği
- **Secret Token**: `CRON_SECRET` environment variable zorunlu
- **Header Kontrolü**: `Authorization: Bearer {secret}`
- **Vercel Cron**: Sadece Vercel'in scheduled functions tetikleyebilir

---

## ⚙️ Environment Değişkenleri

`.env.local` dosyasını oluşturun:

```env
# Admin Authentication (ZORUNLU)
ADMIN_JWT_SECRET=en-az-32-karakter-guvenli-bir-anahtar-buraya

# Cron Security (ZORUNLU - Production için)
CRON_SECRET=benzersiz-cron-guvenlik-anahtari

# Site URL
NEXT_PUBLIC_SITE_URL=https://dolarbugun.com

# Environment
NODE_ENV=production
```

---

## 📊 Altın Fiyatı Hesaplama (DOĞRU FORMÜL)

```typescript
// lib/services/gold-price-service.ts

// Troy ounce to gram
const TROY_OUNCE_TO_GRAM = 31.1035;

// DOĞRU FORMÜL:
gramAltin = (onsAltinFiyati * usdTry) / 31.1035

// Altın paraları (22 ayar, %2 prim dahil):
ceyrek = gramAltin * 1.75 * 1.02
yarim  = gramAltin * 3.5 * 1.02
tam    = gramAltin * 7.0 * 1.02
```

---

## 🖼️ Görsel Servisi (API Anahtarsız)

Haberler için otomatik görsel ataması Unsplash Source API ile yapılır:

```typescript
// lib/services/image-service.ts

// Kategori bazlı anahtar kelimeler
const CATEGORY_KEYWORDS = {
  doviz: 'dollar,money,currency,finance',
  altin: 'gold,bullion,precious,metal',
  borsa: 'stock,market,trading,chart',
  kripto: 'bitcoin,cryptocurrency,blockchain',
  ekonomi: 'economy,bank,finance,business'
};

// URL formatı
https://source.unsplash.com/1200x630/?{keywords}
```

---

## ⏰ Vercel Cron Jobs

`vercel.json` dosyası:

```json
{
  "crons": [
    {
      "path": "/api/cron/morning",
      "schedule": "0 6 * * *"
    },
    {
      "path": "/api/cron/noon",
      "schedule": "0 10 * * *"
    },
    {
      "path": "/api/cron/evening",
      "schedule": "30 14 * * *"
    }
  ]
}
```

| Cron | UTC Saati | TR Saati | Açıklama |
|------|-----------|----------|----------|
| morning | 06:00 | 09:00 | Sabah piyasa raporu |
| noon | 10:00 | 13:00 | Öğle piyasa güncellemesi |
| evening | 14:30 | 17:30 | Kapanış özeti |

---

## 👤 Admin Panel

### Giriş
- **URL**: `/admin/login`
- **Varsayılan Email**: `info@dolarbugun.com`
- **Varsayılan Şifre**: `admin123` (İLK GİRİŞTE DEĞİŞTİRİN!)

### Bölümler
| Sayfa | URL | Açıklama |
|-------|-----|----------|
| Dashboard | `/admin` | Genel istatistikler |
| Haberler | `/admin/haberler` | Haber listesi, ekleme, düzenleme |
| Yeni Haber | `/admin/haberler/yeni` | Haber oluşturma formu |
| Cron Ayarları | `/admin/cron` | Otomatik haber ayarları |
| Site Ayarları | `/admin/ayarlar` | Genel site ayarları |
| Kullanıcılar | `/admin/kullanicilar` | Admin yönetimi |

---

## 📡 API Endpoints

### Auth
| Endpoint | Method | Açıklama |
|----------|--------|----------|
| `/api/auth/login` | POST | Admin girişi |
| `/api/auth/logout` | POST/GET | Çıkış |
| `/api/auth/session` | GET | Oturum kontrolü |

### Admin (JWT Korumalı)
| Endpoint | Method | Açıklama |
|----------|--------|----------|
| `/api/admin/news` | GET | Tüm haberleri listele |
| `/api/admin/news` | POST | Yeni haber oluştur |
| `/api/admin/news` | PUT | Haber güncelle |
| `/api/admin/news?id=xxx` | DELETE | Haber sil |

### Cron (Secret Korumalı)
| Endpoint | Method | Açıklama |
|----------|--------|----------|
| `/api/cron/morning` | GET | Sabah haberi üret |
| `/api/cron/noon` | GET | Öğle haberi üret |
| `/api/cron/evening` | GET | Akşam haberi üret |

### Public
| Endpoint | Method | Açıklama |
|----------|--------|----------|
| `/rss.xml` | GET | Ana RSS feed |
| `/feed/doviz` | GET | Döviz haberleri RSS |
| `/feed/altin` | GET | Altın haberleri RSS |
| `/sitemap.xml` | GET | Sitemap |

---

## 🔗 Paylaşım Butonları

Her haber sayfasında 5 platform desteği:

| Platform | URL Formatı |
|----------|-------------|
| WhatsApp | `https://api.whatsapp.com/send?text={title}+-+{url}` |
| X (Twitter) | `https://twitter.com/share?url={url}&text={title}` |
| Facebook | `https://www.facebook.com/sharer/sharer.php?u={url}` |
| LinkedIn | `https://www.linkedin.com/sharing/share-offsite/?url={url}` |
| Telegram | `https://t.me/share/url?url={url}&text={title}` |

---

## 🚀 Deployment (Vercel)

### 1. Environment Variables Ekle
Vercel Dashboard > Settings > Environment Variables:
- `ADMIN_JWT_SECRET`
- `CRON_SECRET`
- `NEXT_PUBLIC_SITE_URL`

### 2. Deploy
```bash
vercel --prod
```

### 3. İlk Admin Şifresini Değiştir
1. `/admin/login` adresine gidin
2. `info@dolarbugun.com` / `admin123` ile giriş yapın
3. Şifrenizi değiştirin

### 4. Cron Jobs Test
Vercel Dashboard > Cron Jobs sekmesinden manuel tetikleyin.

---

## 📁 Dosya Yapısı

```
dolarbugun/
├── app/
│   ├── admin/
│   │   ├── login/page.tsx      # Giriş sayfası
│   │   ├── haberler/           # Haber yönetimi
│   │   ├── layout.tsx          # Güvenli layout
│   │   └── page.tsx            # Dashboard
│   ├── api/
│   │   ├── auth/               # Auth endpoints
│   │   ├── admin/news/         # Haber CRUD
│   │   └── cron/               # Otomatik haber
│   ├── haber/[slug]/page.tsx   # Haber detay
│   ├── page.tsx                # Anasayfa (Portal)
│   └── layout.tsx              # Ana layout
├── components/
│   ├── ShareButtons.tsx        # Paylaşım butonları
│   ├── HeadlineSlider.tsx      # Manşet slider
│   └── ExchangeRatesWidget.tsx # Kur widget
├── lib/
│   ├── services/
│   │   ├── exchange-rate-service.ts
│   │   ├── gold-price-service.ts
│   │   ├── image-service.ts
│   │   └── admin-auth-service.ts
│   ├── middleware/
│   │   └── auth.ts             # JWT middleware
│   └── db.ts                   # JSON database
├── data/
│   ├── news.json               # Haberler
│   ├── users.json              # Admin kullanıcılar
│   ├── settings.json           # Site ayarları
│   └── rates-cache.json        # Kur önbelleği
├── vercel.json                 # Cron jobs
└── .env.example                # Environment template
```

---

## 🔧 Sorun Giderme

### Admin panele erişilemiyor
1. `.env.local` dosyasında `ADMIN_JWT_SECRET` tanımlı mı kontrol edin
2. Cookie'leri temizleyip tekrar giriş yapın

### Cron çalışmıyor
1. `CRON_SECRET` environment variable'ı kontrol edin
2. Vercel Dashboard > Cron Jobs sekmesinden loglara bakın
3. Manuel test: `curl -H "Authorization: Bearer YOUR_SECRET" https://yoursite.com/api/cron/morning`

### Altın fiyatları yanlış
1. `lib/services/gold-price-service.ts` dosyasını kontrol edin
2. Formül: `gramAltin = (onsUsd * usdTry) / 31.1035`

### Görseller yüklenmiyor
1. Unsplash Source API geçici olarak çalışmıyor olabilir
2. Fallback görsel URL'lerini kontrol edin

---

## 📈 Performans İpuçları

1. **SSR Cache**: `revalidate` değerlerini artırın (örn: 300 saniye)
2. **Image Optimization**: Next.js Image component kullanın
3. **Rate Cache**: Kur verilerini 5-10 dakika cache'leyin
4. **Lazy Loading**: Sayfa altı bileşenlerini lazy load edin

---

## 📞 Destek

- **Email**: info@dolarbugun.com
- **GitHub Issues**: [Repository Issues](https://github.com/dolarbugun/issues)

---

*Son güncelleme: Ocak 2025*
