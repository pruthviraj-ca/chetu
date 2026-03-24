import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Home, Building2, Landmark, Hammer, CheckCircle, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Home,
    title: "Residential Interior Design",
    description: "Create your dream home with our personalized interior design solutions. We understand that your home is your sanctuary, and we work closely with you to bring your vision to life.",
    features: [
      "Complete home interior design",
      "Living room & bedroom design",
      "Kitchen & bathroom planning",
      "Custom furniture solutions",
      "Lighting & decor consultation",
      "Color scheme & material selection",
    ],
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    icon: Building2,
    title: "Commercial Interiors",
    description: "Transform your business space into an environment that reflects your brand identity and enhances productivity. From offices to retail stores, we design spaces that impress.",
    features: [
      "Office space planning",
      "Retail store design",
      "Restaurant & cafe interiors",
      "Showroom design",
      "Corporate branding integration",
      "Ergonomic workspace solutions",
    ],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    icon: Landmark,
    title: "Real Estate Development Consulting",
    description: "Partner with us to add value to your real estate projects. Our expert consultation helps developers create attractive, market-ready interiors that maximize property value.",
    features: [
      "Project feasibility analysis",
      "Interior concept development",
      "Material & cost optimization",
      "Model home design",
      "Buyer preference research",
      "End-to-end project management",
    ],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    icon: Hammer,
    title: "Renovation & Remodeling",
    description: "Breathe new life into your existing space with our renovation expertise. Whether it's a complete makeover or targeted improvements, we deliver transformative results.",
    features: [
      "Complete home renovation",
      "Kitchen remodeling",
      "Bathroom upgrades",
      "Space optimization",
      "Structural modifications",
      "Smart home integration",
    ],
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
];

const process = [
  { step: "01", title: "Consultation", desc: "Free initial meeting to understand your vision and requirements" },
  { step: "02", title: "Design Concept", desc: "We create detailed design concepts and 3D visualizations" },
  { step: "03", title: "Planning", desc: "Material selection, budgeting, and project timeline finalization" },
  { step: "04", title: "Execution", desc: "Our expert team brings the design to life with precision" },
  { step: "05", title: "Delivery", desc: "Final walkthrough and handover of your transformed space" },
];

const Services = () => {
  return (
    <>
      <Helmet>
        <title>Our Services | Avinya Infras - Interior Design Bengaluru</title>
        <meta
          name="description"
          content="Explore our interior design services - Residential, Commercial, Real Estate Development & Renovation. Transform your space with Avinya Infras Bengaluru."
        />
      </Helmet>
      
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-hero-gradient relative">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">What We Offer</p>
              <h1 className="font-display text-4xl md:text-6xl font-bold text-cream mb-6">
                Our Services
              </h1>
              <p className="text-cream/80 text-lg">
                From concept to completion, we provide comprehensive interior design solutions 
                tailored to your unique needs and aspirations.
              </p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 bg-luxury-gradient">
          <div className="container mx-auto px-4">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-12 items-center mb-24 last:mb-0`}
              >
                <div className="lg:w-1/2">
                  <div className="relative rounded-lg overflow-hidden shadow-xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-[400px] object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-gold p-3 rounded-full">
                      <service.icon className="w-6 h-6 text-charcoal" />
                    </div>
                  </div>
                </div>
                <div className="lg:w-1/2">
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm text-foreground">
                        <CheckCircle className="w-5 h-5 text-gold mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="bg-primary hover:bg-primary/90">
                    <Link to="/contact">
                      Get Quote
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">How We Work</p>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
                Our Process
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                A systematic approach to deliver exceptional results every time.
              </p>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start gap-8">
              {process.map((item, index) => (
                <div key={item.step} className="flex-1 text-center relative">
                  <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="font-display text-2xl font-bold text-charcoal">{item.step}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                  {index < process.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gold/30" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-charcoal">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-cream mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-cream/70 mb-8 max-w-xl mx-auto">
              Get in touch with us today for a free consultation and let's discuss how we can transform your space.
            </p>
            <Button asChild size="lg" className="bg-gold hover:bg-gold-light text-charcoal font-semibold">
              <Link to="/contact">
                Schedule Free Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Services;
