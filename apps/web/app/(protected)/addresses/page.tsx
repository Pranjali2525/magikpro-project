import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import AddressClient from './AddressClient';

export default async function AddressesPage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  return <AddressClient theme={theme} brand={brand} />;
}