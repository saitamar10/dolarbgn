// ========================================
// DOLARBUGUN - Akşam Haber Üretici Cron API
// GET /api/cron/evening
// GÜVENLİ VERSİYON
// ========================================

import { NextRequest, NextResponse } from 'next/server';
import { generateEveningNews } from '@/lib/news-generator';
import { revalidatePath } from 'next/cache';
import { verifyCronSecret, cronUnauthorizedResponse } from '@/lib/middleware/auth';

export async function GET(request: NextRequest) {
  // Güvenlik kontrolü - zorunlu
  if (!verifyCronSecret(request)) {
    console.warn('Unauthorized cron access attempt:', new Date().toISOString());
    return cronUnauthorizedResponse();
  }

  try {
    // Akşam/kapanış haberini oluştur
    const news = await generateEveningNews();

    // Cache'i temizle
    revalidatePath('/');
    revalidatePath('/doviz');
    revalidatePath(`/haber/${news.slug}`);

    return NextResponse.json({
      success: true,
      message: 'Akşam haberi başarıyla oluşturuldu',
      type: 'evening',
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
    console.error('Akşam haberi oluşturma hatası:', error);
    return NextResponse.json(
      { success: false, error: 'Haber oluşturulamadı' },
      { status: 500 }
    );
  }
}
