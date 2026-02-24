import { headers } from 'next/headers';
import { AuthProvider } from '../../lib/context/AuthContext';
import AuthGuard from '../../components/auth/AuthGuard';

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';

  return (
    <AuthProvider brand={brand}>
      <main>
        <AuthGuard>
          {children}
        </AuthGuard>
      </main>
    </AuthProvider>
  );
}