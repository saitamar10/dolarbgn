// ========================================
// DOLARBUGUN - 404 Sayfa Bulunamadı
// ========================================

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gray-50">
      <div className="text-center px-4">
        <h1 className="text-9xl font-black text-gray-200">404</h1>
        <h2 className="text-2xl font-bold text-gray-900 mt-4">
          Sayfa Bulunamadı
        </h2>
        <p className="text-gray-600 mt-2 max-w-md mx-auto">
          Aradığınız sayfa taşınmış, silinmiş veya hiç var olmamış olabilir.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-6 py-3 bg-blue-800 text-white font-medium rounded-lg hover:bg-blue-900 transition-colors"
          >
            Ana Sayfaya Dön
          </Link>
          <Link
            href="/haberler"
            className="px-6 py-3 bg-gray-200 text-gray-800 font-medium rounded-lg hover:bg-gray-300 transition-colors"
          >
            Haberlere Göz At
          </Link>
        </div>
      </div>
    </div>
  );
}
