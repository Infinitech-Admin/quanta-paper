import { Navigation } from "@/components/navigation";
import { Features } from "@/components/features";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "Why Choose Us - Quanta Paper",
  description:
    "Discover what makes Quanta Paper the preferred choice for eco-friendly tissue solutions",
};

export default function FeaturesPage() {
  return (
    <main className="w-full">
      <Navigation />

      <section className="py-12 md:py-16 px-4 md:px-8 lg:px-12 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <p className="text-green-600 font-semibold text-sm tracking-widest uppercase mb-4">
              Our Advantages
            </p>
            <h1 className="text-6xl md:text-7xl font-bold text-gray-900">
              Why Choose Quanta Paper?
            </h1>
          </div>
        </div>
      </section>

      <Features />
      <CTA />
      <Footer />
    </main>
  );
}
