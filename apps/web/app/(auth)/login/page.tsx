import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import LoginForm from '../../../components/auth/LoginForm';

export default async function LoginPage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  return (
    <>
      <LoginForm theme={theme} />
    </>
  );
}