import { headers } from "next/headers";
import { getTheme } from "../lib/getTheme";
import { AuthProvider } from "../lib/context/AuthContext";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import AnnouncementBar from "../components/announcements/AnnouncementBar"; 
import { CartProvider } from "../lib/context/CartContext";
import { WishlistProvider } from '../lib/context/WishlistContext';
import "./globals.css";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerList = await headers();
  const brand = headerList.get("x-brand") || "magikpro";
  const theme = getTheme(brand);
  const displayName = brand === 'magikpro' ? 'MagikPro' : 'NutriNative';

  return (
    <html lang="en">
      <body style={{ backgroundColor: '#f9fafb', margin: 0, padding: 0 }}>
        <AuthProvider brand={brand}>
          <CartProvider>
          <WishlistProvider>
            <div id="global-header" className="fixed top-0 left-0 right-0 z-50">
                  <AnnouncementBar brand={brand} />
                  <Navbar brand={brand} theme={theme} displayName={displayName} />
                </div>
          {/* <AnnouncementBar brand={brand} />
          <Navbar brand={brand} theme={theme} displayName={displayName} /> */}
          <main style={{ paddingTop: 'var(--global-header-height, 100px)' }}>{children}</main>
          <Footer brand={brand} theme={theme} displayName={displayName} />
          </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}