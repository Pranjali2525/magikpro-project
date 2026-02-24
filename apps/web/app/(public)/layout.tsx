import { headers } from 'next/headers';
import { getTheme } from '../../lib/getTheme';
import { AuthProvider } from '../../lib/context/AuthContext';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';

  return (
    <AuthProvider brand={brand}>
      <main>{children}</main>
    </AuthProvider>
  );
}