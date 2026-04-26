import FinalSection from "@/components/sections/FinalSection";
import Hero from "@/components/sections/Hero";
import ManualPrecision from "@/components/sections/ManualPrecision";
import WhyNotBasic from "@/components/sections/WhyNotBasic";
import Process from "@/components/sections/Process";
import PremiumService from "@/components/sections/PremiumService";
import WhoIsItFor from "@/components/sections/WhoIsItFor";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyNotBasic />
      <Process />
      <ManualPrecision />
      <PremiumService />
      <WhoIsItFor />
      <FinalSection />
    </>
  );
}
