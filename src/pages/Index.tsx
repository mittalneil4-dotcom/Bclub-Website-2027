import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import WingsSection from "@/components/WingsSection";
import ICCSection from "@/components/ICCSection";
import SponsorsSection from "@/components/SponsorsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <WingsSection />
      <ICCSection />
      <SponsorsSection />
      <Footer />
    </div>
  );
};

export default Index;
