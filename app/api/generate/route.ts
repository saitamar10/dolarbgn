// ========================================
// DOLARBUGUN - Otomatik İçerik Üretici API
// Dolar kuruna göre dinamik haber oluşturur
// ========================================

import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { saveNews, slugify, News } from '@/lib/db';

// Haber şablonları
const TEMPLATES = [
  {
    title: (kur: string) => `Dolar ${kur} TL Seviyesini Gördü: Piyasalarda Son Durum`,
    summary: (kur: string) => `Amerikan Doları ${kur} TL seviyesine ulaştı. Uzmanlar Fed kararlarını yakından takip ediyor.`,
    content: (kur: string) => `
      <p>Dolar/TL kuru bugün <strong>${kur} TL</strong> seviyesine ulaşarak günün dikkat çeken hareketini gerçekleştirdi.</p>
      <h2>Piyasada Neler Oluyor?</h2>
      <p>Amerikan Merkez Bankası Fed'in faiz politikası ve küresel risk iştahı dolar kurunu doğrudan etkileyen faktörler arasında yer alıyor.</p>
      <h3>Uzman Görüşleri</h3>
      <p>Ekonomistler, kısa vadede doların ${(parseFloat(kur) * 0.98).toFixed(2)} - ${(parseFloat(kur) * 1.03).toFixed(2)} TL bandında hareket edebileceğini öngörüyor.</p>
      <blockquote>"Piyasalar Fed'in bir sonraki hamlesini bekliyor. Veriler kritik önem taşıyor." - Ekonomi Uzmanı</blockquote>
    `,
  },
  {
    title: (kur: string) => `Dolar Rekor Kırdı: ${kur} TL ile Tarihi Zirve`,
    summary: (kur: string) => `Dolar/TL paritesi ${kur} ile yeni rekor seviyeye ulaştı. Yatırımcılar temkinli.`,
    content: (kur: string) => `
      <p>Dolar/TL kuru <strong>${kur} TL</strong> ile tarihi zirvesini yeniledi.</p>
      <h2>Rekorun Arkasındaki Nedenler</h2>
      <p>Küresel dolar endeksindeki güçlenme ve gelişen piyasalardan sermaye çıkışı TL üzerinde baskı oluşturuyor.</p>
      <h3>Merkez Bankası Ne Yapacak?</h3>
      <p>TCMB'nin olası adımları piyasaların gündeminde. Faiz artırımı ihtimali değerlendiriliyor.</p>
    `,
  },
  {
    title: (kur: string) => `Fed Sonrası Dolar ${kur} TL'ye Geriledi`,
    summary: (kur: string) => `Federal Reserve'ün açıklamaları sonrası dolar ${kur} TL seviyesine indi.`,
    content: (kur: string) => `
      <p>Fed'in son kararının ardından dolar/TL <strong>${kur} TL</strong> seviyesinde dengelendi.</p>
      <h2>Fed Ne Mesaj Verdi?</h2>
      <p>Fed Başkanı'nın güvercin tonda açıklamaları doları baskıladı.</p>
      <h3>TL İçin Fırsat mı?</h3>
      <p>Analistler, bu seviyelerden alım fırsatı doğabileceğini belirtiyor.</p>
    `,
  },
  {
    title: (kur: string) => `Dolar/TL'de Kritik Hafta: Kur ${kur} Seviyesinde`,
    summary: (kur: string) => `Önemli veri açıklamaları öncesi dolar ${kur} TL'de seyrediyor.`,
    content: (kur: string) => `
      <p>Kritik hafta öncesinde dolar/TL <strong>${kur} TL</strong> seviyesinde işlem görüyor.</p>
      <h2>Bu Hafta Ne Bekleniyor?</h2>
      <ul>
        <li>ABD Enflasyon Verileri</li>
        <li>TCMB Faiz Kararı</li>
        <li>Euro Bölgesi PMI</li>
      </ul>
      <p>Tüm bu veriler dolar kurunu doğrudan etkileyebilir.</p>
    `,
  },
  {
    title: (kur: string) => `Enflasyon Endişesiyle Dolar ${kur} TL'yi Aştı`,
    summary: (kur: string) => `Yükselen enflasyon beklentileri doları ${kur} TL'nin üzerine taşıdı.`,
    content: (kur: string) => `
      <p>Enflasyon verileri öncesi dolar/TL <strong>${kur} TL</strong> seviyesini aştı.</p>
      <h2>Enflasyon Neden Önemli?</h2>
      <p>Yüksek enflasyon, TL'nin satın alma gücünü zayıflatarak dolar talebini artırıyor.</p>
      <h3>Yatırımcı Stratejisi</h3>
      <p>Portföy yöneticileri çeşitlendirme stratejisi izlemeyi öneriyor.</p>
    `,
  },
];

export async function GET(request: NextRequest) {
  try {
    // 1. Rastgele dolar kuru simüle et (34.00 - 35.00 arası)
    const dolarKuru = (34 + Math.random()).toFixed(2);

    // 2. Rastgele şablon seç
    const template = TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)];

    // 3. Haber içeriği oluştur
    const title = template.title(dolarKuru);
    const slug = slugify(title);
    const summary = template.summary(dolarKuru);
    const content = template.content(dolarKuru);

    // 4. Benzersiz ID oluştur
    const id = Date.now().toString();

    // 5. Resim adını başlıktan üret
    const image = `/images/${slug}.jpg`;

    // 6. Etiketler
    const tags = ['Dolar', 'Döviz', 'Piyasa', 'Fed'];

    // 7. Haber objesi
    const newArticle: News = {
      id,
      title,
      slug,
      summary,
      content,
      image,
      date: new Date().toISOString(),
      tags,
    };

    // 8. JSON dosyasına kaydet
    const saved = saveNews(newArticle);

    if (!saved) {
      return NextResponse.json(
        { success: false, error: 'Haber kaydedilemedi' },
        { status: 500 }
      );
    }

    // 9. Cache'i temizle
    revalidatePath('/');
    revalidatePath(`/haber/${slug}`);

    // 10. Başarılı yanıt
    return NextResponse.json({
      success: true,
      message: 'Haber başarıyla oluşturuldu',
      article: {
        id,
        title,
        slug,
        dolarKuru,
        url: `/haber/${slug}`,
      },
    });
  } catch (error) {
    console.error('Haber oluşturma hatası:', error);
    return NextResponse.json(
      { success: false, error: 'Bir hata oluştu' },
      { status: 500 }
    );
  }
}

// POST ile de çalışsın
export async function POST(request: NextRequest) {
  return GET(request);
}
