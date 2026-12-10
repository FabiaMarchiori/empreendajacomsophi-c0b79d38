import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import PainSection from "@/components/sections/PainSection";
import ModulesSection from "@/components/sections/ModulesSection";
import PlatformToolsSection from "@/components/sections/PlatformToolsSection";
import CategoriesShowcase from "@/components/sections/CategoriesShowcase";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import PricingSection from "@/components/sections/PricingSection";
import GuaranteeSection from "@/components/sections/GuaranteeSection";
import FAQSection from "@/components/sections/FAQSection";
import FinalCTASection from "@/components/sections/FinalCTASection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import "@/components/sales-intro.css";
import "@/components/sales-closing.css";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="overflow-x-hidden">
      <HeroSection />
      <ModulesSection />
      <PainSection />
      <PlatformToolsSection />
      <CategoriesShowcase />
      <TestimonialsSection />
      <PricingSection />
      <GuaranteeSection />
      <FAQSection />
      <FinalCTASection />
    </main>
    <Footer />
    <WhatsAppFloat />
  </div>
);

export default Index;
