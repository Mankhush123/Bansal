import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Leaf } from "lucide-react";
import logo from "@/assets/logo.jpeg";

export const Footer = () => {
  return (
    <footer className="bg-forest-dark text-primary-foreground">
      {/* Main Footer */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="space-y-4">
            <img src={logo} alt="BEGE Logo" className="h-16 w-auto bg-cream rounded-lg p-2" />
            <p className="text-cream/80 text-sm leading-relaxed">
              BEGE Pine Wood Pellet is a leading manufacturer of premium quality biomass fuel pellets, committed to sustainable energy solutions for a greener future.
            </p>
            <div className="flex items-center gap-2 text-cream">
              <Leaf size={18} />
              <span className="text-sm font-medium">Eco-Friendly Energy</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "About", "Size", "Transportation", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="text-cream/80 hover:text-cream transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-display font-semibold mb-6">Our Products</h4>
            <ul className="space-y-3 text-sm text-cream/80">
              <li>Pine Wood Pellets</li>
              <li>Biomass Briquettes</li>
              <li>Industrial Fuel Pellets</li>
              <li>Residential Heating Pellets</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-display font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="text-cream/80 text-sm">
                  Industrial Area, Samaypurbadli,<br />
                  New Delhi 110042
                </span>
              </li>
              <li>
                <a href="tel:+919876543210" className="flex items-center gap-3 text-cream/80 hover:text-cream transition-colors text-sm">
                  <Phone size={18} />
                  <span>+91 98110 86464</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@bansalecoenergy.com" className="flex items-center gap-3 text-cream/80 hover:text-cream transition-colors text-sm">
                  <Mail size={18} />
                  <span>info@bansalecoenergy.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/10">
        <div className="container py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/60 text-sm">
            © {new Date().getFullYear()} Bansal Eco Energy. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-cream/60">
            <Link to="/privacy" className="hover:text-cream transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-cream transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
