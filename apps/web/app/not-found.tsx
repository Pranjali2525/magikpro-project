import { headers } from 'next/headers';
import { getTheme } from '../lib/getTheme';
import NotFoundContent from '../components/ui/NotFoundContent';

export default async function NotFound() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  return (
    <NotFoundContent theme={theme} brand={brand} />
  );
}