import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="w-full">
      <Navigation />
      <Hero />
      <CTA />
      <Footer />
    </main>
  );
}
