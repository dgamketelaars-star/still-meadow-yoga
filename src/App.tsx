import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Classes from "@/components/Classes";
import Schedule from "@/components/Schedule";
import Testimonials from "@/components/Testimonials";
import Booking, { type Slot } from "@/components/Booking";
import Footer from "@/components/Footer";

const App = () => {
  const [slot, setSlot] = useState<Slot | null>(null);

  const pick = (s: Slot) => {
    setSlot(s);
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => document.getElementById("name")?.focus({ preventScroll: true }), 500);
  };

  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground transition-transform focus:translate-y-0">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Classes />
        <Schedule onPick={pick} />
        <Testimonials />
        <Booking slot={slot} onSlotChange={setSlot} />
      </main>
      <Footer />
    </>
  );
};

export default App;
