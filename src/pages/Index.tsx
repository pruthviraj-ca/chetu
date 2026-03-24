import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import HeroSection from "@/components/HeroSection";
import ServicesOverview from "@/components/ServicesOverview";
import PortfolioPreview from "@/components/PortfolioPreview";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Avinya Infras | Premium Interior Design in Bengaluru</title>
        <meta
          name="description"
          content="Transform your space with Avinya Infras - Leading interior design consultants in Bengaluru. Residential, commercial & real estate development expertise."
        />
      </Helmet>
      
      <Navbar />
      <main>
        <HeroSection />
        <ServicesOverview />
        <PortfolioPreview />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Index;
