import { Navigation } from "@/components/navigation";
import { Brands } from "@/components/brands";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "Our Brands - Quanta Paper",
  description:
    "Explore our trusted brands across tissue, baby care, and household products",
};

export default function BrandsPage() {
  return (
    <main className="w-full">
      <Navigation />

      <section className="py-12 md:py-16 px-4 md:px-8 lg:px-12 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <p className="text-green-600 font-semibold text-sm tracking-widest uppercase mb-4">
              Our Portfolio
            </p>
            <h1 className="text-6xl md:text-7xl font-bold text-gray-900">
              Our Brands
            </h1>
            <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
              Trusted nationwide with a diverse range of quality products
            </p>
          </div>
        </div>
      </section>

      <Brands />
      <CTA />
      <Footer />
    </main>
  );
}
