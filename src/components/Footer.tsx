import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-display text-3xl font-bold">
              Avinya<span className="text-gold">Infras</span>
            </h3>
            <p className="text-warm-gray text-sm leading-relaxed">
              Transform your space with premium interior design solutions. We bring your vision to life with elegance and precision.
            </p>
            <div className="flex space-x-4 pt-4">
              <a href="#" className="text-warm-gray hover:text-gold transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-warm-gray hover:text-gold transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-warm-gray hover:text-gold transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display text-xl font-semibold text-gold">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "Services", "Portfolio", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="text-warm-gray hover:text-gold transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-display text-xl font-semibold text-gold">Services</h4>
            <ul className="space-y-3 text-sm text-warm-gray">
              <li>Residential Design</li>
              <li>Commercial Interiors</li>
              <li>Real Estate Consulting</li>
              <li>Renovation & Remodeling</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-display text-xl font-semibold text-gold">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-warm-gray text-sm">
                  Hosakerhalli, Bengaluru - 560085
                </span>
              </li>
              <li>
                <a href="tel:+919380718261" className="flex items-center space-x-3 text-warm-gray hover:text-gold transition-colors">
                  <Phone className="w-5 h-5 text-gold" />
                  <span className="text-sm">+91 93807 18261</span>
                </a>
              </li>
              <li>
                <a href="mailto:avinyainfras@gmail.com" className="flex items-center space-x-3 text-warm-gray hover:text-gold transition-colors">
                  <Mail className="w-5 h-5 text-gold" />
                  <span className="text-sm">avinyainfras@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-warm-gray/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-warm-gray text-sm">
            © {new Date().getFullYear()} Avinya Infras. All rights reserved.
          </p>
          <p className="text-warm-gray text-sm mt-2 md:mt-0">
            Business Head: <span className="text-gold">Chethan Halappa</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
