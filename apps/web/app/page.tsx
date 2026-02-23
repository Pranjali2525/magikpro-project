import Navbar from "../components/layout/Navbar";
import { getTheme } from "../lib/getTheme";
import { headers } from "next/headers";

export default async function HomePage() {
  const headerList = await headers();
  const brand = headerList.get("x-brand") || "magikpro";
  const theme = getTheme(brand);

  const isMagikPro = brand === "magikpro";
  const displayName = isMagikPro ? "MagikPro" : "NutriNative";
  const primaryColor = isMagikPro ? "blue" : "emerald";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar brand={brand} theme={theme} displayName={displayName} />

      <main>
        <section className="min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            {/* Hero Content */}
            <div className="text-center max-w-4xl mx-auto">
              <h1
                className="text-5xl md:text-6xl font-bold mb-6"
                style={{ color: theme.primary }}
              >
                Welcome to {displayName}
              </h1>

              <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                {isMagikPro
                  ? "Discover innovative solutions for your digital transformation journey with our cutting-edge technology platform."
                  : "Embrace a healthier lifestyle with our natural, organic nutrition products designed for your wellbeing."}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button
                  className={`px-8 py-4 rounded-lg text-white font-semibold transition-all transform hover:scale-105 shadow-lg w-full sm:w-auto ${
                    isMagikPro
                      ? "bg-blue-600 hover:bg-blue-700 shadow-blue-200"
                      : "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200"
                  }`}
                >
                  {isMagikPro ? "Explore Products" : "Shop Now"}
                </button>

                <button
                  className={`px-8 py-4 ${isMagikPro ? "text-blue-600" : "text-green-600"} rounded-lg border-2 border-gray-300 font-semibold hover:border-gray-400 transition-all w-full sm:w-auto bg-white`}
                >
                  Learn More
                </button>
              </div>
            </div>

            {/* Feature Section */}
            <div className="grid md:grid-cols-3 gap-8 mt-24">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div
                    className={`w-12 h-12 ${
                      isMagikPro ? "bg-blue-100" : "bg-emerald-100"
                    } rounded-lg flex items-center justify-center mb-4`}
                  >
                    <div
                      className={`w-6 h-6 ${
                        isMagikPro ? "bg-blue-600" : "bg-emerald-600"
                      } rounded`}
                    ></div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Feature {item}</h3>
                  <p className="text-gray-600">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    do eiusmod tempor incididunt.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
