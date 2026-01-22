// ========================================
// DOLARBUGUN - Header Bileşeni
// Logo ve Navigasyon
// ========================================

import Link from 'next/link';
import Ticker from './Ticker';

export default function Header() {
  const navItems = [
    { name: 'Ana Sayfa', href: '/' },
    { name: 'Döviz', href: '/doviz' },
    { name: 'Altın', href: '/altin' },
    { name: 'Borsa', href: '/borsa' },
    { name: 'Kripto', href: '/kripto' },
    { name: 'Ekonomi', href: '/ekonomi' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Üst Bar - Logo ve Navigasyon */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center">
              <span className="text-3xl font-black text-blue-800">DOLAR</span>
              <span className="text-3xl font-black text-red-600">BUGÜN</span>
            </div>
          </Link>

          {/* Navigasyon - Desktop */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-blue-800 font-medium transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Tarih */}
          <div className="hidden lg:block text-sm text-gray-500">
            {new Date().toLocaleDateString('tr-TR', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-gray-600 hover:text-blue-800">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Alt Bar - Borsa/Döviz Ticker */}
      <Ticker />
    </header>
  );
}
