import "./globals.css";
import { headers } from "next/headers";
import { getTheme } from "../lib/getTheme";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerList = await headers();
  const brand = headerList.get("x-brand") || "magikpro";

  const theme = getTheme(brand);

  return (
    <html lang="en">
      <body
        style={
          {
            "--primary": theme.primary,
            "--secondary": theme.secondary,
          } as React.CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}
