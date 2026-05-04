import WhatsAppButton from "../components/ui/WhatsAppButton";
import HeroSection from "../components/sections/HeroSection";
import BrandsCarousel from "../components/sections/BrandsCarousel";
import ServicesGrid from "../layout/ServicesGrid";
import LocationSection from "../components/sections/LocationSection";
import PhoneShowcase from "../layout/PhoneShowcase";
import FrogBot from "../layout/FrogBot";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#dce0e6] dark:bg-[#050505] text-zinc-900 dark:text-zinc-100 selection:bg-purple-500/30 transition-colors duration-500">
      <div className="pointer-events-none fixed inset-0 z-40 opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      {/* <WhatsAppButton /> */}
      <HeroSection />
      <BrandsCarousel />
      <div className="relative z-40 pb-20">
        <PhoneShowcase />
      </div>
      <ServicesGrid />
      <div className="h-16"></div>
      <LocationSection />
      <FrogBot />
    </main>
  );
}