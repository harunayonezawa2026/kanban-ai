import type { Preset } from "@/lib/presets/types";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import Reviews from "./sections/Reviews";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function LandingPage({ preset }: { preset: Preset }) {
  return (
    <main>
      <Hero preset={preset} />
      <About preset={preset} />
      <Services preset={preset} />
      <Reviews preset={preset} />
      <Contact preset={preset} />
      <Footer preset={preset} />
    </main>
  );
}
