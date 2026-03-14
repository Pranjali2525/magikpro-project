import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import { AuthProvider } from '../../../lib/context/AuthContext';
import SignupForm from '../../../components/auth/SignupForm';

export default async function SignupPage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  return (
    <>
      
      <SignupForm theme={theme} />
    </>
  );
}