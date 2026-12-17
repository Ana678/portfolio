import { LanguageProvider } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import BentoGrid from "@/components/BentoGrid";
import PortfolioSection from "@/components/PortfolioSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import GlassVase from "@/components/decorative/GlassVase";
import LoadingScreen from "@/components/LoadingScreen";

const Index = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen relative">
        <LoadingScreen />
        <Header />
        <main className="md:pl-24">
          <HeroSection />
          <AboutSection />
          <BentoGrid />
          <PortfolioSection />
          <ContactSection />
          <GlassVase />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default Index;
