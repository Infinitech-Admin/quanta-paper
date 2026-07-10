"use client";

export function About() {
  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-br from-white via-white to-green-50"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="mb-8">
              <p className="text-green-600 font-semibold text-sm tracking-widest uppercase">
                Our Legacy
              </p>
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mt-4 leading-tight">
                Over 20 Years of Excellence
              </h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Since our founding, we&apos;ve been dedicated to providing
              high-quality, affordable, hygienic, and environment-friendly
              tissue products to families across the nation.
            </p>

            <div className="space-y-6 mb-10">
              <div className="border-l-4 border-green-600 pl-6 py-2">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  100% Eco-Friendly
                </h3>
                <p className="text-gray-600">
                  Ozone-friendly certified manufacturing process
                </p>
              </div>
              <div className="border-l-4 border-green-600 pl-6 py-2">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Premium Quality
                </h3>
                <p className="text-gray-600">
                  Rigorous quality standards in every product
                </p>
              </div>
              <div className="border-l-4 border-green-600 pl-6 py-2">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Hygienic & Safe
                </h3>
                <p className="text-gray-600">
                  Safe for families and the environment
                </p>
              </div>
            </div>

            <button
              className="px-8 py-3 rounded-lg text-white font-semibold transition-all hover:shadow-lg hover:scale-105"
              style={{ backgroundColor: "#16a34a" }}
            >
              Learn More
            </button>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-green-100 to-green-50 rounded-2xl transform rotate-3" />
            <img
              src="/sustainability.png"
              alt="Sustainability and eco-friendly products"
              className="relative w-full rounded-2xl shadow-2xl object-cover"
              style={{ aspectRatio: "4/5" }}
            />
            <div
              className="absolute -bottom-8 -right-8 w-36 h-36 rounded-full flex items-center justify-center text-white font-bold text-center shadow-2xl"
              style={{ backgroundColor: "#16a34a" }}
            >
              <div>
                <p className="text-5xl font-bold">20+</p>
                <p className="text-sm font-semibold">Years Strong</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
