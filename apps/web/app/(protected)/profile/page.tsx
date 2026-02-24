import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import ProfileClient from './ProfileClient';

export default async function ProfilePage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  return <ProfileClient theme={theme} brand={brand} />;
}