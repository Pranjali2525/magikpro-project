import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import AuthTabs from '../../../components/auth/AuthTabs';
import { AuthProvider } from '../../../lib/context/AuthContext';

export default async function LoginPage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  return (
    <>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
        <p className="text-gray-600">Sign in to continue to {theme.displayName}</p>
      </div>
      
      <AuthTabs theme={theme} initialTab="login" />
    </>
  );
}