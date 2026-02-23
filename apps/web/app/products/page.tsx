import Navbar from "../../components/layout/Navbar";
import { getTheme } from "../../lib/getTheme";
import { headers } from "next/headers";

export default async function ProductsPage() {
  const headerList = await headers();
  const brand = headerList.get("x-brand") || "magikpro";
  const theme = getTheme(brand);
  const displayName = brand === 'magikpro' ? 'MagikPro' : 'NutriNative';

  return (
    <div>
      <Navbar 
        brand={brand}
        theme={theme}
        displayName={displayName}
      />
      
      <div className="pt-20 md:pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-6">Products Page</h1>
        <p className="text-gray-600">Your products content here...</p>
      </div>
    </div>
  );
}