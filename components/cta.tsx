"use client";

export function CTA() {
  return (
    <section
      className="py-32 px-4 md:px-8 lg:px-12 text-white relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
      }}
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-5xl text-center relative z-10">
        <p className="text-green-100 font-semibold text-sm tracking-widest uppercase mb-6">
          Take Action Today
        </p>
        <h2 className="text-6xl md:text-7xl font-bold mb-8 leading-tight">
          Experience Premium Quality
        </h2>
        <p className="text-xl md:text-2xl mb-12 text-green-50 max-w-3xl mx-auto leading-relaxed">
          Discover the Quanta Paper difference. Trusted by families nationwide
          for over 20 years of excellence, affordability, and environmental
          care.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button
            className="px-12 py-4 rounded-lg font-bold text-lg transition-all hover:shadow-2xl hover:scale-105"
            style={{ backgroundColor: "white", color: "#16a34a" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#f0fdf4")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "white")
            }
          >
            Shop Our Collections
          </button>
          <button
            className="px-12 py-4 rounded-lg font-bold text-lg border-2 border-white transition-all hover:bg-white/10 hover:shadow-xl"
            style={{ color: "white", borderColor: "white" }}
          >
            Learn Our Story
          </button>
        </div>
      </div>
    </section>
  );
}
