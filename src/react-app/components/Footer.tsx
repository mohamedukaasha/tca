import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router";

const quickLinks = [
  { name: "Services", href: "/services" },
  { name: "About Us", href: "/about" },
  { name: "Why Choose Us", href: "/why-us" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Contact", href: "/contact" },
];

const services = [
  { name: "Engine Repair", slug: "engine-repair" },
  { name: "Body Work", slug: "body-work" },
  { name: "Transmission Service", slug: "transmission-service" },
  { name: "Electrical Systems", slug: "electrical-systems" },
  { name: "Routine Maintenance", slug: "routine-maintenance" },
  { name: "Performance Upgrades", slug: "performance-upgrades" },
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <Link to="/">
                <img src="/footer_logo.png" alt="Track Carr Automotive" className="h-12 w-auto object-contain" />
              </Link>
            </div>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We believe every vehicle deserves exceptional care, which is why we use only 
              the finest parts and equipment. From vintage classics to the latest models, 
              we have the expertise to keep your car running at peak performance.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm tracking-wider mb-6 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-primary" />
              Quick links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-400 text-sm hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-sm tracking-wider mb-6 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-primary" />
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    to={`/service/${service.slug}`}
                    className="text-gray-400 text-sm hover:text-primary transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm tracking-wider mb-6 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-primary" />
              Contact info
            </h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <span className="block text-white font-display text-xs tracking-wider mb-1">Address</span>
                1234 Auto Drive<br />
                Springfield, IL 62701
              </li>
              <li>
                <span className="block text-white font-display text-xs tracking-wider mb-1">Phone</span>
                <a href="tel:+15551234567" className="hover:text-primary transition-colors">
                  (555) 123-4567
                </a>
              </li>
              <li>
                <span className="block text-white font-display text-xs tracking-wider mb-1">Email</span>
                <a href="mailto:service@carrautomotive.com" className="hover:text-primary transition-colors">
                  service@carrautomotive.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Track Carr Automotive. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
