import { headers } from "next/headers";
import { getTheme } from "../lib/getTheme";
import { AuthProvider } from "../lib/context/AuthContext";
import Navbar from "../components/layout/Navbar";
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
      <body>
        <AuthProvider brand={brand}>
          <Navbar brand={brand} theme={theme} displayName={displayName} />
          <main>{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}