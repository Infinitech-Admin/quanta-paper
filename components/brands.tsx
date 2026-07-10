"use client";

export function Brands() {
  const brands = [
    {
      name: "Sweet Baby",
      description: "Premium baby care products",
      color: "#fca5a5",
    },
    {
      name: "Gentle Touch",
      description: "Soft tissue for sensitive skin",
      color: "#fbcfe8",
    },
    {
      name: "EcoHome",
      description: "Sustainable household products",
      color: "#60a5fa",
    },
    {
      name: "Green Care",
      description: "Eco-friendly cleaning supplies",
      color: "#34d399",
    },
  ];

  return (
    <section
      id="brands"
      className="py-24 px-4 md:px-8 lg:px-12 bg-gradient-to-br from-gray-900 via-gray-800 to-green-900"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-20">
          <p className="text-green-400 font-semibold text-sm tracking-widest uppercase mb-4">
            Our Portfolio
          </p>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Trusted Brands Nationwide
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            From premium baby care to eco-friendly home solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <div
                className="h-48 flex items-center justify-center relative overflow-hidden"
                style={{ backgroundColor: brand.color }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20 group-hover:to-black/40 transition" />
                <div className="relative text-center">
                  <div className="text-5xl font-bold text-white/30 mb-2">
                    {String.fromCharCode(65 + index)}
                  </div>
                </div>
              </div>
              <div className="bg-white p-8 relative">
                <h3 className="font-bold text-2xl mb-2 text-gray-900 group-hover:text-green-600 transition">
                  {brand.name}
                </h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {brand.description}
                </p>
                <button
                  className="w-full text-sm font-bold py-3 rounded-lg transition-all text-white"
                  style={{
                    backgroundColor: "#16a34a",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#15803d";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#16a34a";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  Explore Brand
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
