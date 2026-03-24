import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Phone, Mail, MapPin, MessageCircle, Clock, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    propertyType: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Create WhatsApp message with form data
    const message = `Hi! I'm interested in your interior design services.

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Property Type: ${formData.propertyType}
Message: ${formData.message}`;

    const whatsappUrl = `https://wa.me/919380718261?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, "_blank");
    
    toast({
      title: "Redirecting to WhatsApp",
      description: "Your inquiry details have been prepared. Complete the conversation on WhatsApp.",
    });

    setIsSubmitting(false);
    setFormData({ name: "", phone: "", email: "", propertyType: "", message: "" });
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Avinya Infras - Interior Design Bengaluru</title>
        <meta
          name="description"
          content="Get in touch with Avinya Infras for a free interior design consultation. Call +91 93807 18261 or visit us in Hosakerhalli, Bengaluru."
        />
      </Helmet>
      
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-hero-gradient relative">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">Get In Touch</p>
              <h1 className="font-display text-4xl md:text-6xl font-bold text-cream mb-6">
                Contact Us
              </h1>
              <p className="text-cream/80 text-lg">
                Ready to transform your space? Get in touch with us today for a free consultation 
                and let's bring your vision to life.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-20 bg-luxury-gradient">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div>
                <h2 className="font-display text-3xl font-bold text-foreground mb-8">
                  Let's Start a Conversation
                </h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Whether you have a question about our services, pricing, or want to discuss 
                  your project, our team is ready to answer all your questions.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-gold/10 p-3 rounded-full">
                      <Phone className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                      <a href="tel:+919380718261" className="text-muted-foreground hover:text-gold transition-colors">
                        +91 93807 18261
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-gold/10 p-3 rounded-full">
                      <Mail className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Email</h3>
                      <a href="mailto:avinyainfras@gmail.com" className="text-muted-foreground hover:text-gold transition-colors">
                        avinyainfras@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-gold/10 p-3 rounded-full">
                      <MapPin className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Address</h3>
                      <p className="text-muted-foreground">
                        Hosakerhalli, Bengaluru - 560085<br />
                        Karnataka, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-gold/10 p-3 rounded-full">
                      <Clock className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Business Hours</h3>
                      <p className="text-muted-foreground">
                        Monday - Saturday: 9:00 AM - 7:00 PM<br />
                        Sunday: By Appointment
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="mt-10 flex flex-col sm:flex-row gap-4">
                  <Button asChild className="bg-[#25D366] hover:bg-[#128C7E] text-white">
                    <a href="https://wa.me/919380718261?text=Hello!%20I'm%20interested%20in%20your%20interior%20design%20services." target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 w-5 h-5" />
                      Chat on WhatsApp
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    <a href="tel:+919380718261">
                      <Phone className="mr-2 w-5 h-5" />
                      Call Now
                    </a>
                  </Button>
                </div>

                {/* Business Head */}
                <div className="mt-10 p-6 bg-card rounded-lg border border-border">
                  <p className="text-sm text-muted-foreground mb-2">Business Head</p>
                  <h3 className="font-display text-2xl font-bold text-foreground">Chethan Halappa</h3>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-card p-8 rounded-lg shadow-lg">
                <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                  Book Free Consultation
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="bg-background"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="bg-background"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="propertyType">Property Type *</Label>
                    <select
                      id="propertyType"
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={handleChange}
                      required
                      className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                    >
                      <option value="">Select property type</option>
                      <option value="Apartment">Apartment</option>
                      <option value="Villa/House">Villa / House</option>
                      <option value="Office">Office Space</option>
                      <option value="Retail">Retail / Showroom</option>
                      <option value="Restaurant">Restaurant / Cafe</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Your Message *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your project..."
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="bg-background"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gold hover:bg-gold-dark text-charcoal font-semibold py-6"
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        Send via WhatsApp
                        <Send className="ml-2 w-5 h-5" />
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting this form, you'll be redirected to WhatsApp to complete your inquiry.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="h-[400px] bg-muted">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.037449988619!2d77.5449089!3d12.8937929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3f8c4a77b9c7%3A0x7b9f35f5f6f8f8f8!2sHosakerhalli%2C%20Bengaluru%2C%20Karnataka%20560085!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Avinya Infras Location"
          />
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Contact;
