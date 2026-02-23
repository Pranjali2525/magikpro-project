import { headers } from "next/headers";
import { getTheme } from "../../../lib/getTheme";
import CallbackForm from "../../../components/contact/CallbackForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "../../../components/layout/Navbar";

const getBrandId = (brand: string) => {
  return brand === "magikpro"
    ? "69960b4bcf9512a705fec179"
    : "69960b5fcf9512a705fec17d";
};

export default async function CallbackPage() {
  const headerList = await headers();
  const brand = headerList.get("x-brand") || "magikpro";
  const theme = getTheme(brand);
  const brandId = getBrandId(brand);
  const isMagikPro = brand === "magikpro";
  const displayName = brand === "magikpro" ? "MagikPro" : "NutriNative";

  return (
    <>
      <Navbar brand={brand} theme={theme} displayName={displayName} />
      <div className="min-h-screen bg-gray-50 py-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/contact"
            className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Contact
          </Link>

          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2">Request a Callback</h1>
              <p className="text-gray-600">
                Leave your details and we'll call you back within 24 hours.
              </p>
            </div>

            <CallbackForm brandId={brandId} theme={theme} />
          </div>
        </div>
      </div>
    </>
  );
}
