import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";

const categories = ["All", "Living Room", "Bedroom", "Kitchen", "Commercial", "Bathroom"];

const projects = [
  {
    title: "Modern Minimalist Living",
    category: "Living Room",
    location: "Koramangala, Bengaluru",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Executive Office Suite",
    category: "Commercial",
    location: "Indiranagar, Bengaluru",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Luxury Master Bedroom",
    category: "Bedroom",
    location: "Whitefield, Bengaluru",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Italian Kitchen Design",
    category: "Kitchen",
    location: "HSR Layout, Bengaluru",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Corporate Reception",
    category: "Commercial",
    location: "Electronic City, Bengaluru",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Boutique Restaurant",
    category: "Commercial",
    location: "MG Road, Bengaluru",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Contemporary Living Space",
    category: "Living Room",
    location: "JP Nagar, Bengaluru",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Spa-Inspired Bathroom",
    category: "Bathroom",
    location: "Jayanagar, Bengaluru",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Kids Bedroom Suite",
    category: "Bedroom",
    location: "Marathahalli, Bengaluru",
    image: "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Modular Kitchen",
    category: "Kitchen",
    location: "Sarjapur Road, Bengaluru",
    image: "https://images.unsplash.com/photo-1556909114-44e3e70034e2?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Cozy Reading Nook",
    category: "Living Room",
    location: "Bannerghatta, Bengaluru",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Modern Office Workspace",
    category: "Commercial",
    location: "Hebbal, Bengaluru",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
  },
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>Portfolio | Avinya Infras - Interior Design Projects Bengaluru</title>
        <meta
          name="description"
          content="Explore our portfolio of stunning interior design projects in Bengaluru. Living rooms, bedrooms, kitchens, and commercial spaces transformed by Avinya Infras."
        />
      </Helmet>
      
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-hero-gradient relative">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">Our Work</p>
              <h1 className="font-display text-4xl md:text-6xl font-bold text-cream mb-6">
                Portfolio
              </h1>
              <p className="text-cream/80 text-lg">
                Explore our collection of beautifully designed spaces that showcase 
                our commitment to excellence and attention to detail.
              </p>
            </div>
          </div>
        </section>

        {/* Filter */}
        <section className="py-8 bg-card border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === category
                      ? "bg-gold text-charcoal"
                      : "bg-muted text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-16 bg-luxury-gradient">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-lg aspect-[4/3] cursor-pointer shadow-lg"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent opacity-60 group-hover:opacity-95 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-gold text-sm uppercase tracking-wider mb-1">{project.category}</p>
                    <h3 className="font-display text-xl text-cream font-semibold mb-1">{project.title}</h3>
                    <p className="text-cream/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {project.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-charcoal">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-cream mb-4">
              Want to See Your Space Transformed?
            </h2>
            <p className="text-cream/70 mb-8 max-w-xl mx-auto">
              Let's discuss your project and create something extraordinary together.
            </p>
            <Button asChild size="lg" className="bg-gold hover:bg-gold-light text-charcoal font-semibold">
              <Link to="/contact">
                Start Your Project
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

export default Portfolio;
