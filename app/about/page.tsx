import { Navigation } from "@/components/navigation";
import { About } from "@/components/about";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "About Us - Quanta Paper",
  description:
    "Learn about our 20+ years of excellence in eco-friendly tissue solutions",
};

export default function AboutPage() {
  return (
    <main className="w-full">
      <Navigation />
      <About />
      <CTA />
      <Footer />
    </main>
  );
}
