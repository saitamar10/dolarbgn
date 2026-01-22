// ========================================
// DOLARBUGUN - File-System Database
// Node.js fs ile JSON tabanlı veri yönetimi
// ========================================

import fs from 'fs';
import path from 'path';

// Haber veri tipi
export interface News {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  image: string;
  date: string;
  tags: string[];
}

// JSON dosyasının yolu
const DATA_FILE = path.join(process.cwd(), 'data', 'news.json');

/**
 * Tüm haberleri JSON dosyasından okur
 * En yeni haberler en üstte olacak şekilde sıralar
 */
export function getNews(): News[] {
  try {
    // Dosya yoksa boş array döndür
    if (!fs.existsSync(DATA_FILE)) {
      return [];
    }

    const fileContent = fs.readFileSync(DATA_FILE, 'utf-8');
    const news: News[] = JSON.parse(fileContent);

    // Tarihe göre sırala (en yeni en üstte)
    return news.sort((a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  } catch (error) {
    console.error('Haberler okunamadı:', error);
    return [];
  }
}

/**
 * Slug'a göre tek haber getirir
 */
export function getNewsBySlug(slug: string): News | null {
  const news = getNews();
  return news.find((item) => item.slug === slug) || null;
}

/**
 * ID'ye göre tek haber getirir
 */
export function getNewsById(id: string): News | null {
  const news = getNews();
  return news.find((item) => item.id === id) || null;
}

/**
 * Yeni haber kaydeder
 * Aynı slug varsa günceller, yoksa ekler
 */
export function saveNews(newArticle: News): boolean {
  try {
    // Mevcut haberleri oku
    let news = getNews();

    // Aynı slug var mı kontrol et
    const existingIndex = news.findIndex((item) => item.slug === newArticle.slug);

    if (existingIndex >= 0) {
      // Güncelle
      news[existingIndex] = newArticle;
    } else {
      // Yeni ekle
      news.unshift(newArticle); // En başa ekle
    }

    // data klasörü yoksa oluştur
    const dataDir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    // Dosyaya yaz
    fs.writeFileSync(DATA_FILE, JSON.stringify(news, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error('Haber kaydedilemedi:', error);
    return false;
  }
}

/**
 * Haberi siler
 */
export function deleteNews(id: string): boolean {
  try {
    let news = getNews();
    news = news.filter((item) => item.id !== id);
    fs.writeFileSync(DATA_FILE, JSON.stringify(news, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error('Haber silinemedi:', error);
    return false;
  }
}

/**
 * Toplam haber sayısını döndürür
 */
export function getNewsCount(): number {
  return getNews().length;
}

/**
 * Etiketlere göre haberleri filtreler
 */
export function getNewsByTag(tag: string): News[] {
  const news = getNews();
  return news.filter((item) =>
    item.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
  );
}

/**
 * Türkçe karakterleri ASCII'ye çevirir
 */
export function turkishToAscii(text: string): string {
  const charMap: Record<string, string> = {
    'ç': 'c', 'Ç': 'C',
    'ğ': 'g', 'Ğ': 'G',
    'ı': 'i', 'İ': 'I',
    'ö': 'o', 'Ö': 'O',
    'ş': 's', 'Ş': 'S',
    'ü': 'u', 'Ü': 'U',
  };
  return text.replace(/[çÇğĞıİöÖşŞüÜ]/g, (char) => charMap[char] || char);
}

/**
 * Metni URL-dostu slug formatına çevirir
 */
export function slugify(text: string): string {
  return turkishToAscii(text)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
