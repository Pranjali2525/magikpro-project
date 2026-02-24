import { headers } from 'next/headers';
import { getTheme } from '../../lib/getTheme';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import AuthGuard from './AuthGuard';

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);
  const isMagikPro = brand === 'magikpro';

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      {/* Back to Home */}
      <div className="absolute top-6 left-6 z-10">
        <Link
          href="/"
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm"
        >
          <ArrowLeft size={18} />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Brand Logo */}
      <div className="absolute top-6 right-6 z-10">
        <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
          <div 
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: theme.primary }}
          >
            <span className="text-white font-bold text-sm">
              {isMagikPro ? 'M' : 'N'}
            </span>
          </div>
          <span className="font-semibold text-gray-900">{theme.displayName}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-screen px-4 py-12">
        <div className="w-full max-w-md">
          <AuthGuard>
          {children}
          </AuthGuard>
        </div>
      </div>
    </div>
  );
}