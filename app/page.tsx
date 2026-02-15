"use client";

import { useState } from "react";
import BenefitsSection from "@/components/sections/BenefitsSection";
import DemoSection from "@/components/sections/DemoSection";
import FinalCTASection from "@/components/sections/FinalCTASection";
import HeroSection from "@/components/sections/HeroSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import PricingSection from "@/components/sections/PricingSection";
import ProblemSection from "@/components/sections/ProblemSection";
import SiteFooter from "@/components/sections/SiteFooter";
import SocialProofSection from "@/components/sections/SocialProofSection";

export default function Home() {
  const [autoStartToken, setAutoStartToken] = useState(0);

  const scrollToDemo = () => {
    setAutoStartToken((prev) => prev + 1);
    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <HeroSection onTestLive={scrollToDemo} />
      <ProblemSection />
      <HowItWorksSection />
      <DemoSection autoStartToken={autoStartToken} />
      <BenefitsSection />
      <SocialProofSection />
      <PricingSection />
      <FinalCTASection onTestLive={scrollToDemo} />
      <SiteFooter />
    </main>
  );
}
