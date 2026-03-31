import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import WishlistClient from './WishlistClient';
import { WishlistProvider } from '../../../lib/context/WishlistContext';

export default async function WishlistPage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  return (
    <WishlistProvider>
      <WishlistClient theme={theme} brand={brand} />
    </WishlistProvider>
  );
}