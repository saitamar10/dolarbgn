/**
 * NewsAPI Fetch Cron Endpoint
 * NewsAPI'den haber çekip genişleterek kaydeder
 * GET /api/cron/fetch-news
 */

import { NextRequest, NextResponse } from 'next/server';
import { verifyCronSecret, cronUnauthorizedResponse } from '@/lib/middleware/auth';
import { fetchTurkeyEconomyNews, fetchNewsByCategory } from '@/lib/services/newsapi-service';
import { expandAndSaveMultipleArticles } from '@/lib/services/content-expander-service';
import { revalidatePath } from 'next/cache';

export async function GET(request: NextRequest) {
  // Güvenlik kontrolü
  if (!verifyCronSecret(request)) {
    console.warn('Unauthorized news fetch attempt:', new Date().toISOString());
    return cronUnauthorizedResponse();
  }

  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || 'all';
    const limit = parseInt(searchParams.get('limit') || '3');

    let articles;

    // Kategori bazlı veya genel haber çek
    if (category === 'all') {
      articles = await fetchTurkeyEconomyNews(limit * 2);
    } else {
      articles = await fetchNewsByCategory(
        category as 'doviz' | 'altin' | 'borsa' | 'kripto' | 'ekonomi',
        limit
      );
    }

    if (!articles || articles.length === 0) {
      return NextResponse.json({
        success: false,
        error: 'Haber bulunamadı',
        timestamp: new Date().toISOString()
      }, { status: 404 });
    }

    // Haberleri genişlet ve kaydet
    const result = await expandAndSaveMultipleArticles(articles, limit);

    // Cache'i temizle
    revalidatePath('/');
    revalidatePath('/doviz');
    revalidatePath('/altin');
    revalidatePath('/ekonomi');

    return NextResponse.json({
      success: true,
      message: `${result.success} haber başarıyla oluşturuldu`,
      timestamp: new Date().toISOString(),
      stats: {
        fetched: articles.length,
        processed: result.success,
        failed: result.failed
      }
    });
  } catch (error) {
    console.error('News fetch error:', error);
    return NextResponse.json({
      success: false,
      error: 'Haber çekme işlemi başarısız',
      details: String(error)
    }, { status: 500 });
  }
}
