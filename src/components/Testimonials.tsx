import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Homeowner, Koramangala",
    content: "Avinya Infras transformed our apartment beyond our expectations. The attention to detail and quality of work was exceptional. Highly recommend!",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "CEO, TechStart India",
    content: "Our new office space perfectly reflects our brand identity. The team understood our vision and delivered a stunning workspace that inspires our team daily.",
    rating: 5,
  },
  {
    name: "Vikram Reddy",
    role: "Real Estate Developer",
    content: "Working with Avinya Infras on multiple projects has been a pleasure. Their professionalism and design expertise add significant value to our properties.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-luxury-gradient">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it – hear from our satisfied clients about 
            their experience working with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-lg shadow-lg relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-gold/20" />
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 italic leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="border-t border-border pt-4">
                <p className="font-display text-lg font-semibold text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
