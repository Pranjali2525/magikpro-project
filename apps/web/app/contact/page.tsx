import { headers } from "next/headers";
import { getTheme } from "../../lib/getTheme";
import ContactForm from "../../components/contact/ContactForm";
import Link from "next/link";
import Navbar from "../../components/layout/Navbar";

const getBrandId = (brand: string) => {
  return brand === "magikpro"
    ? "69960b4bcf9512a705fec179"
    : "69960b5fcf9512a705fec17d";
};

export default async function ContactPage() {
  const headerList = await headers();
  const brand = headerList.get("x-brand") || "magikpro";
  const theme = getTheme(brand);
  const brandId = getBrandId(brand);
  const isMagikPro = brand === "magikpro";
  const displayName = brand === "magikpro" ? "MagikPro" : "NutriNative";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar brand={brand} theme={theme} displayName={displayName} />
      {/* Hero Section */}
      <section
        className={`pt-10 pb-12 ${
          isMagikPro ? "bg-blue-600" : "bg-emerald-600"
        } text-white`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl opacity-90 max-w-2xl">
            Get in touch with us. We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Link
              href="/contact"
              className={`p-6 rounded-xl text-center transition-all ${
                isMagikPro
                  ? "bg-blue-50 hover:bg-blue-100"
                  : "bg-emerald-50 hover:bg-emerald-100"
              }`}
            >
              <h3 className="text-lg font-semibold text-black mb-2">
                General Inquiry
              </h3>
              <p className="text-gray-600 text-sm">
                Have a question? Send us a message.
              </p>
            </Link>

            <Link
              href="/contact/distributor"
              className="p-6 bg-white rounded-xl text-center hover:shadow-md transition-all"
            >
              <h3 className="text-lg font-semibold text-black mb-2">
                Become a Distributor
              </h3>
              <p className="text-gray-600 text-sm">
                Interested in distributing our products?
              </p>
            </Link>

            <Link
              href="/contact/callback"
              className="p-6 bg-white rounded-xl text-center hover:shadow-md transition-all"
            >
              <h3 className="text-lg font-semibold text-black mb-2">
                Request Callback
              </h3>
              <p className="text-gray-600 text-sm">Get a call from our team.</p>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
              <ContactForm brandId={brandId} theme={theme} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
