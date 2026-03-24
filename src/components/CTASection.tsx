import { Link } from "react-router-dom";
import { Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=2000&q=80")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-charcoal/90" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">Ready to Transform?</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-6">
            Let's Create Your Dream Space Together
          </h2>
          <p className="text-cream/80 text-lg mb-10">
            Schedule a free consultation with our design experts and take the first step 
            towards your perfect interior. No obligation, just inspiration.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-gold hover:bg-gold-light text-charcoal font-semibold text-lg px-8 py-6">
              <Link to="/contact">
                Get Free Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-cream/30 text-cream hover:bg-cream/10 text-lg px-8 py-6">
              <a href="tel:+919380718261">
                <Phone className="mr-2 w-5 h-5" />
                Call Now
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
