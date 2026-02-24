import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import AuthTabs from '../../../components/auth/AuthTabs';
import { AuthProvider } from '../../../lib/context/AuthContext';

export default async function SignupPage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  return (
    <>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
        <p className="text-gray-600">Join {theme.displayName} today</p>
      </div>
      
      <AuthTabs theme={theme} initialTab="signup" />
    </>
  );
}