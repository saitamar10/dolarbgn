import { NextRequest, NextResponse } from 'next/server';
import { getNews, saveNews, deleteNews, getNewsById } from '@/lib/db';
import { requireAuth } from '@/lib/middleware/auth';
import { generateImageUrl } from '@/lib/services/image-service';

// GET - Tüm haberleri listele
export async function GET(request: NextRequest) {
  return requireAuth(request, async () => {
    try {
      const news = await getNews();
      return NextResponse.json({ news });
    } catch (error) {
      return NextResponse.json(
        { error: 'Haberler yüklenemedi' },
        { status: 500 }
      );
    }
  });
}

// POST - Yeni haber oluştur
export async function POST(request: NextRequest) {
  return requireAuth(request, async () => {
    try {
      const body = await request.json();
      const { title, summary, content, category, tags, image } = body;

      if (!title || !content) {
        return NextResponse.json(
          { error: 'Başlık ve içerik zorunludur' },
          { status: 400 }
        );
      }

      // Görsel URL'si yoksa otomatik oluştur
      const imageUrl = image || generateImageUrl(title, category || 'ekonomi');

      const news = await saveNews({
        title,
        summary: summary || title.substring(0, 150),
        content,
        category: category || 'ekonomi',
        tags: tags || [],
        image: imageUrl,
        viewCount: 0
      });

      return NextResponse.json({ success: true, news });
    } catch (error) {
      console.error('Haber oluşturma hatası:', error);
      return NextResponse.json(
        { error: 'Haber oluşturulamadı' },
        { status: 500 }
      );
    }
  });
}

// PUT - Haber güncelle
export async function PUT(request: NextRequest) {
  return requireAuth(request, async () => {
    try {
      const body = await request.json();
      const { id, title, summary, content, category, tags, image } = body;

      if (!id) {
        return NextResponse.json(
          { error: 'Haber ID gerekli' },
          { status: 400 }
        );
      }

      const existing = await getNewsById(id);
      if (!existing) {
        return NextResponse.json(
          { error: 'Haber bulunamadı' },
          { status: 404 }
        );
      }

      const news = await saveNews({
        ...existing,
        title: title || existing.title,
        summary: summary || existing.summary,
        content: content || existing.content,
        category: category || existing.category,
        tags: tags || existing.tags,
        image: image || existing.image
      });

      return NextResponse.json({ success: true, news });
    } catch (error) {
      console.error('Haber güncelleme hatası:', error);
      return NextResponse.json(
        { error: 'Haber güncellenemedi' },
        { status: 500 }
      );
    }
  });
}

// DELETE - Haber sil
export async function DELETE(request: NextRequest) {
  return requireAuth(request, async () => {
    try {
      const { searchParams } = new URL(request.url);
      const id = searchParams.get('id');

      if (!id) {
        return NextResponse.json(
          { error: 'Haber ID gerekli' },
          { status: 400 }
        );
      }

      await deleteNews(id);
      return NextResponse.json({ success: true });
    } catch (error) {
      console.error('Haber silme hatası:', error);
      return NextResponse.json(
        { error: 'Haber silinemedi' },
        { status: 500 }
      );
    }
  });
}
