import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import ForgotPasswordForm from '../../../components/auth/ForgotPasswordForm';
import Link from 'next/link';

export default async function ForgotPasswordPage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  return (
      <>
      {/* Main Content */}
    
          <ForgotPasswordForm theme={theme} brand={brand} />
        
   </>
  );
}