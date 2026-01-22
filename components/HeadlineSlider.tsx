// ========================================
// DOLARBUGUN - Sürmanşet Bileşeni
// Klasik Haber Sitesi Manşet Tasarımı
// Tek Büyük Resim + Overlay Yazı + Alt Numara Şeridi
// ========================================

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Clock, Eye } from 'lucide-react';
import { News } from '@/lib/db';

interface HeadlineSliderProps {
  news: News[];
}

// Tarih formatlayıcı
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);

  if (diffMins < 60) {
    return `${diffMins} dakika önce`;
  } else if (diffHours < 24) {
    return `${diffHours} saat önce`;
  } else {
    return date.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
}

export default function HeadlineSlider({ news }: HeadlineSliderProps) {
  // İlk 10 haberi al
  const headlines = news.slice(0, 10);

  // Aktif haber state'i
  const [activeIndex, setActiveIndex] = useState(0);

  // Otomatik geçiş (5 saniyede bir)
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % headlines.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [headlines.length]);

  if (headlines.length === 0) {
    return (
      <div className="bg-gray-100 py-12 text-center">
        <p className="text-gray-500">Henüz haber bulunmuyor.</p>
      </div>
    );
  }

  const activeNews = headlines[activeIndex];

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-4">
        {/* ===== ANA MANŞET ALANI ===== */}
        <div className="relative rounded-xl overflow-hidden shadow-xl">
          {/* Tek Büyük Resim Container - Aspect Ratio 21:9 */}
          <Link href={`/haber/${activeNews.slug}`} className="block group">
            <div className="relative aspect-[21/9] md:aspect-[21/9] sm:aspect-[16/9]">
              {/* Arka Plan Resim */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-700"
                style={{
                  backgroundImage: `url(${activeNews.image})`,
                }}
              >
                {/* Placeholder gradient (resim yoksa) */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900" />

                {/* Placeholder içerik */}
                <div className="absolute inset-0 flex items-center justify-center text-white/10">
                  <svg className="w-40 h-40" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>

              {/* ===== GRADIENT OVERLAY (Alt Karartma) ===== */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

              {/* ===== KATEGORİ BADGE - Sol Üst ===== */}
              <div className="absolute top-4 left-4 z-20">
                <span className="px-4 py-2 bg-red-600 text-white text-sm font-bold uppercase rounded-lg shadow-lg">
                  {activeNews.tags[0] || 'Gündem'}
                </span>
              </div>

              {/* ===== YAZI İÇERİĞİ - Resmin Üzerinde ===== */}
              <div className="absolute bottom-16 left-0 right-0 p-6 md:p-10 z-20">
                {/* Başlık */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 leading-tight group-hover:text-blue-200 transition-colors drop-shadow-lg">
                  {activeNews.title}
                </h2>

                {/* Özet */}
                <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-4 line-clamp-2 max-w-4xl drop-shadow-md">
                  {activeNews.summary}
                </p>

                {/* Meta Bilgileri */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {formatDate(activeNews.date)}
                  </span>
                  <span className="w-1 h-1 bg-gray-400 rounded-full" />
                  <span className="flex items-center gap-1.5">
                    <Eye className="w-4 h-4" />
                    {Math.floor(Math.random() * 5000 + 1000).toLocaleString('tr-TR')} görüntüleme
                  </span>
                </div>
              </div>

              {/* ===== NUMARA ŞERİDİ - En Altta ===== */}
              <div className="absolute bottom-0 left-0 right-0 z-30">
                <div className="bg-black/60 backdrop-blur-sm px-4 py-3">
                  <div className="flex items-center justify-center gap-1 sm:gap-2">
                    {headlines.map((_, index) => (
                      <button
                        key={index}
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveIndex(index);
                        }}
                        className={`
                          w-8 h-8 sm:w-10 sm:h-10
                          flex items-center justify-center
                          rounded-full font-bold text-sm sm:text-base
                          transition-all duration-300
                          ${
                            activeIndex === index
                              ? 'bg-red-600 text-white scale-110 shadow-lg'
                              : 'bg-white/20 text-white hover:bg-white/40'
                          }
                        `}
                      >
                        {index + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* ===== ALT ETİKETLER ===== */}
        <div className="flex flex-wrap items-center gap-2 mt-4">
          <span className="text-sm text-gray-500 mr-2">Gündemdekiler:</span>
          {['Dolar', 'Euro', 'Altın', 'Borsa', 'Bitcoin', 'TCMB', 'Fed', 'Faiz'].map((tag) => (
            <Link
              key={tag}
              href={`/etiket/${tag.toLowerCase()}`}
              className="px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full hover:bg-blue-800 hover:text-white transition-colors"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
