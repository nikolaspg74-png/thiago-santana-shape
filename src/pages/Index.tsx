import Hero from "@/components/Hero";
import About from "@/components/About";
import TransformationCarousel from "@/components/TransformationCarousel";
import TrainerGallery from "@/components/TrainerGallery";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";

const Index = () => {
  return (
    <div className="min-h-screen">
      <ThemeToggle />
      <Hero />
      <About />
      <TransformationCarousel />
      <TrainerGallery />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
