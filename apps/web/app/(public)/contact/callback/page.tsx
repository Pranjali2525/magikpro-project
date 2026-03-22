// app/(public)/contact/callback/page.tsx
import { headers } from "next/headers";
import { getTheme } from "../../../../lib/getTheme";
import CallbackForm from "../../../../components/contact/CallbackForm";
import Link from "next/link";
import { ArrowLeft, PhoneCall, Clock, Leaf, Headphones, Sparkles } from "lucide-react";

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
  const brandColor = isMagikPro ? "#2563EB" : "#059669";

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/30 to-white pt-10 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/contact"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6 group"
        >
          <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Contact
        </Link>

        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-4">
            <PhoneCall size={16} className="text-green-600" />
            <span className="text-xs font-medium text-green-700">Quick Connect</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3 text-gray-900">
            Request a <span style={{ color: brandColor }}>Callback</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Leave your details and our wellness experts will call you back within 24 hours.
            Let's talk about natural, preservative-free living!
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-start gap-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <Clock size={20} style={{ color: brandColor }} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Quick Response</h3>
              <p className="text-xs text-gray-500">We'll call within 24 hours</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-start gap-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <Headphones size={20} style={{ color: brandColor }} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Expert Support</h3>
              <p className="text-xs text-gray-500">Trained wellness advisors</p>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl">
                <PhoneCall size={24} className="text-green-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Request Callback</h2>
                <p className="text-sm text-gray-500">We'll reach out at your convenience</p>
              </div>
            </div>
            
            <CallbackForm brandId={brandId} theme={theme} />
          </div>
        </div>

        {/* Working Hours Note */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-gray-500 bg-gray-50 px-4 py-2 rounded-full">
            <Clock size={12} />
            <span>Available Monday - Saturday, 10:00 AM - 7:00 PM</span>
          </div>
        </div>

        {/* Natural Promise */}
        <div className="mt-4 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-green-600 bg-green-50 px-4 py-2 rounded-full">
            <Leaf size={12} />
            <span>100% Natural • No Preservatives • Pure Ingredients</span>
          </div>
        </div>
      </div>
    </div>
  );
}