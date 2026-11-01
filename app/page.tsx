import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PlatformStrip from "./components/PlatformStrip";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";
import CtaBox from "./components/CtaBox";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0f1017]">
      <Navbar />

      <main id="top" className="flex-1">
        <Hero />
        <PlatformStrip />
        <Features />
        <HowItWorks />
        <Pricing />
        <Testimonials />
        <Faq />
        <CtaBox />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
