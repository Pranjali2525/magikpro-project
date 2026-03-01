import { headers } from "next/headers";
import { getTheme } from "../lib/getTheme";
import { AuthProvider } from "../lib/context/AuthContext";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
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
          <Navbar brand={brand} theme={theme} displayName={displayName} />
          <main>{children}</main>
          <Footer brand={brand} theme={theme} displayName={displayName} />
          </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}