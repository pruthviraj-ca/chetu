import { Link } from "react-router-dom";
import { ArrowRight, Award, Users, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-hero-gradient opacity-95" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=80")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gold uppercase tracking-[0.3em] text-sm md:text-base mb-6 animate-fade-in">
            Premium Interior Design
          </p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-cream leading-tight mb-6 animate-fade-up">
            Transform Your Space.
            <br />
            <span className="text-gold">Designed. Managed. Delivered.</span>
          </h1>
          <p className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light animate-fade-up" style={{ animationDelay: "0.2s" }}>
            We create stunning interiors for homes, offices, and commercial spaces. 
            Your vision, our expertise – delivered with excellence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <Button asChild size="lg" className="bg-gold hover:bg-gold-light text-charcoal font-semibold text-lg px-8 py-6">
              <Link to="/contact">
                Get Free Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-cream/30 text-cream hover:bg-cream/10 text-lg px-8 py-6">
              <Link to="/portfolio" style={{ color: "hsl(40deg 100% 50%)" }}>View Our Work</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.6s" }}>
            <div className="text-center">
              <Award className="w-8 h-8 text-gold mx-auto mb-3" />
              <p className="text-3xl md:text-4xl font-display font-bold text-cream">10+</p>
              <p className="text-cream/60 text-sm uppercase tracking-wider mt-1">Years Experience</p>
            </div>
            <div className="text-center">
              <Users className="w-8 h-8 text-gold mx-auto mb-3" />
              <p className="text-3xl md:text-4xl font-display font-bold text-cream">500+</p>
              <p className="text-cream/60 text-sm uppercase tracking-wider mt-1">Happy Clients</p>
            </div>
            <div className="text-center">
              <Clock className="w-8 h-8 text-gold mx-auto mb-3" />
              <p className="text-3xl md:text-4xl font-display font-bold text-cream">100%</p>
              <p className="text-cream/60 text-sm uppercase tracking-wider mt-1">On-Time Delivery</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cream/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-gold rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
