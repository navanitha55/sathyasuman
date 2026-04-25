import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Clock, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.jpg";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Projects", href: "/projects" },
    
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  const handleWhatsApp = () => {
    window.open(`https://wa.me/919345298561?text=${encodeURIComponent("Hi, I'm interested in Sumangali Plotza")}`, "_blank");
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Youtube, href: "#", label: "Youtube" },
    { icon: MessageCircle, href: "#", label: "WhatsApp", onClick: handleWhatsApp, className: "hover:bg-green-600" },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground pb-20 md:pb-0">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Sathya Elite Properties" className="w-14 h-14 rounded-xl object-contain bg-white/10 p-1" />
              <div>
                <h3 className="font-serif text-xl font-bold">Sumangali Plotza</h3>
                <p className="text-sm text-accent">Sathya Elite Properties</p>
              </div>
            </div>
            <p className="text-secondary-foreground/70 mb-4 max-w-md">
              Your trusted partner in real estate. We specialize in premium DTCP & RERA
              approved residential plots with world-class amenities and strategic locations.
            </p>
            <p className="text-sm text-accent font-medium mb-4">"Your Property, Our Priority"</p>
            <div className="flex items-center gap-2 text-secondary-foreground/70">
              <Clock className="h-4 w-4 text-accent" />
              <span className="text-sm">Mon - Sun: 9:00 AM - 7:00 PM</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-secondary-foreground/70 hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:044-47649464" className="flex items-center gap-2 text-secondary-foreground/70 hover:text-accent transition-colors">
                  <Phone className="h-4 w-4" /> 044-4764 9464
                </a>
              </li>
              <li>
                <a href="mailto:sales@sathyaeliteproperties.com" className="flex items-center gap-2 text-secondary-foreground/70 hover:text-accent transition-colors">
                  <Mail className="h-4 w-4" /> sales@sathyaeliteproperties.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-secondary-foreground/70">
                <MapPin className="h-4 w-4 mt-1 shrink-0" />
                <span>No.14, Srinivasa Nagar, Alapakkam Main Road, Maduravoyal, Chennai-95</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-secondary-foreground/60">
            © {currentYear} Sumangali Plotza - Sathya Elite Properties. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                onClick={(e) => { if (social.onClick) { e.preventDefault(); social.onClick(); } }}
                aria-label={social.label}
                className={`w-10 h-10 bg-secondary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors ${social.className || ""}`}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
          <div className="text-sm text-secondary-foreground/60">RERA No: TN/AGENT/0203/2025</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
