import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import DashboardSection from "@/components/DashboardSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <DashboardSection />
      {/* Footer */}
      <footer className="py-12 border-t border-navy-lighter">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground font-body text-sm">
            © 2024 Anavaya — AI Judge. Ensuring justice through intelligent prioritization.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
