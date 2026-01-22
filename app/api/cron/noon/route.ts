// ========================================
// DOLARBUGUN - Öğle Haber Üretici Cron API
// GET /api/cron/noon
// GÜVENLİ VERSİYON
// ========================================

import { NextRequest, NextResponse } from 'next/server';
import { generateNoonNews } from '@/lib/news-generator';
import { revalidatePath } from 'next/cache';
import { verifyCronSecret, cronUnauthorizedResponse } from '@/lib/middleware/auth';

export async function GET(request: NextRequest) {
  // Güvenlik kontrolü - zorunlu
  if (!verifyCronSecret(request)) {
    console.warn('Unauthorized cron access attempt:', new Date().toISOString());
    return cronUnauthorizedResponse();
  }

  try {
    // Öğle haberini oluştur
    const news = await generateNoonNews();

    // Cache'i temizle
    revalidatePath('/');
    revalidatePath('/doviz');
    revalidatePath(`/haber/${news.slug}`);

    return NextResponse.json({
      success: true,
      message: 'Öğle haberi başarıyla oluşturuldu',
      type: 'noon',
      timestamp: new Date().toISOString(),
      article: {
        id: news.id,
        title: news.title,
        slug: news.slug,
        url: `/haber/${news.slug}`,
        createdAt: news.date,
      },
    });
  } catch (error) {
    console.error('Öğle haberi oluşturma hatası:', error);
    return NextResponse.json(
      { success: false, error: 'Haber oluşturulamadı' },
      { status: 500 }
    );
  }
}
