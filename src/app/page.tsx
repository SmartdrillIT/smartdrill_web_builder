import HeroSection from "../components/sections/HeroSection";
import ServicesGrid from "../layout/ServicesGrid";
import LocationSection from "../components/sections/LocationSection";
import PhoneShowcase from "../layout/PhoneShowcase";
import AnniversaryBalloons from "../components/ui/AnniversaryBalloons"; 

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#dce0e6] dark:bg-[#050505] text-zinc-900 dark:text-zinc-100 selection:bg-orange-500/30 transition-colors duration-500">
      <AnniversaryBalloons />
      <div className="pointer-events-none fixed inset-0 z-40 opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      <HeroSection />
      <div className="relative z-40 pb-20">
        <PhoneShowcase />
      </div>
      <ServicesGrid />
      <div className="h-16" />
      <LocationSection />
    </main>
  );
}