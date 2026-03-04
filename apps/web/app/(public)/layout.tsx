import { headers } from 'next/headers';
import { getTheme } from '../../lib/getTheme';
import { AuthProvider } from '../../lib/context/AuthContext';
import { Toaster } from 'react-hot-toast';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';

  return (
    <AuthProvider brand={brand}>
      <main>{children}
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 2000,
            style: {
              background: '#1e293b',
              color: '#fff',
              borderRadius: '12px',
              fontSize: '14px',
            },
          }}
        />
      </main>
    </AuthProvider>
  );
}