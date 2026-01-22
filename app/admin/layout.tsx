// ========================================
// DOLARBUGUN - Secure Admin Panel Layout
// ========================================

import { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  LayoutDashboard,
  Newspaper,
  Settings,
  Image,
  Clock,
  BarChart3,
  Menu,
  Users,
  LogOut,
  User
} from 'lucide-react';
import { getAuthFromCookies } from '@/lib/middleware/auth';

export const metadata: Metadata = {
  title: 'Admin Panel | DolarBugün',
  robots: 'noindex, nofollow',
};

// Force dynamic rendering for auth check
export const dynamic = 'force-dynamic';

async function AdminLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  // Auth check
  const auth = await getAuthFromCookies();

  if (!auth.isAuthenticated) {
    redirect('/admin/login');
  }

  const menuItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Haberler', href: '/admin/haberler', icon: Newspaper },
    { name: 'Görsel Ayarları', href: '/admin/gorseller', icon: Image },
    { name: 'Cron Ayarları', href: '/admin/cron', icon: Clock },
    { name: 'Kullanıcılar', href: '/admin/kullanicilar', icon: Users },
    { name: 'Site Ayarları', href: '/admin/ayarlar', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Bar */}
      <header className="bg-blue-800 text-white shadow-lg">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2 hover:bg-blue-700 rounded">
              <Menu className="w-6 h-6" />
            </button>
            <Link href="/admin" className="flex items-center gap-2">
              <BarChart3 className="w-8 h-8" />
              <span className="text-xl font-bold">DolarBugün Admin</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            {/* User Info */}
            <div className="hidden sm:flex items-center gap-2 text-sm">
              <User className="w-4 h-4" />
              <span>{auth.user?.name || auth.user?.email}</span>
            </div>

            {/* View Site */}
            <Link
              href="/"
              className="text-sm hover:underline hidden sm:block"
              target="_blank"
            >
              Siteyi Görüntüle →
            </Link>

            {/* Logout */}
            <form action="/api/auth/logout" method="POST">
              <button
                type="submit"
                className="flex items-center gap-1 px-3 py-1.5 bg-blue-700 hover:bg-blue-600 rounded text-sm transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Çıkış</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 bg-white shadow-lg min-h-[calc(100vh-60px)]">
          <nav className="p-4 space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-800 transition-colors"
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
          </nav>

          {/* User Card */}
          <div className="p-4 border-t mt-4">
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {auth.user?.name}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {auth.user?.email}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminLayoutContent>{children}</AdminLayoutContent>;
}
