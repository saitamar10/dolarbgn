// ========================================
// DOLARBUGUN - Global Error Handler
// ========================================

'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gray-50">
      <div className="text-center px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Bir Hata Oluştu
        </h2>
        <p className="text-gray-600 mb-6">
          Sayfa yüklenirken bir sorun oluştu.
        </p>
        <button
          onClick={() => reset()}
          className="px-6 py-3 bg-blue-800 text-white font-medium rounded-lg hover:bg-blue-900 transition-colors"
        >
          Tekrar Dene
        </button>
      </div>
    </div>
  );
}
