import { headers } from "next/headers";
import { getTheme } from "../../../../lib/getTheme";
import DistributorForm from "../../../../components/contact/DistributorForm";
import Link from "next/link";
import { ArrowLeft, Leaf, Package, Users, Sparkles } from "lucide-react";

const getBrandId = (brand: string) => {
  return brand === "magikpro"
    ? "69960b4bcf9512a705fec179"
    : "69960b5fcf9512a705fec17d";
};

export default async function DistributorPage() {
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
            <Leaf size={16} className="text-green-600" />
            <span className="text-xs font-medium text-green-700">Join Our Natural Network</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3 text-gray-900">
            Become a <span style={{ color: brandColor }}>Distributor</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Partner with us to bring natural, preservative-free products to your community.
            Grow your business while promoting healthy living.
          </p>
        </div>

        {/* Benefits Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { icon: <Users size={20} />, title: "Growing Network", desc: "Join 1000+ successful distributors" },
            { icon: <Package size={20} />, title: "Quality Products", desc: "100% natural, no preservatives" },
            { icon: <Sparkles size={20} />, title: "Support System", desc: "Training & marketing support" },
          ].map((benefit, idx) => (
            <div key={idx} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-center">
              <div className="inline-flex p-2 bg-green-50 rounded-lg mb-2" style={{ color: brandColor }}>
                {benefit.icon}
              </div>
              <h3 className="font-semibold text-gray-800 text-sm">{benefit.title}</h3>
              <p className="text-xs text-gray-500 mt-1">{benefit.desc}</p>
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl">
                <Users size={24} className="text-green-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Distributor Application</h2>
                <p className="text-sm text-gray-500">Fill the form to get started</p>
              </div>
            </div>
            
            <DistributorForm brandId={brandId} theme={theme} />
          </div>
        </div>

        {/* Natural Promise Note */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-green-600 bg-green-50 px-4 py-2 rounded-full">
            <Leaf size={12} />
            <span>100% Natural Products • No Preservatives • Eco-Friendly Packaging</span>
          </div>
        </div>
      </div>
    </div>
  );
}