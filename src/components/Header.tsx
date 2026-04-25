import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.jpg";
import { trackWhatsAppClick, trackCallClick } from "@/lib/tracking";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  const handleWhatsApp = () => {
    trackWhatsAppClick("header");
    window.open(`https://wa.me/919345298561?text=${encodeURIComponent("Hi, I'm interested in Sumangali Plotza - DTCP plots in Redhills.")}`, "_blank");
  };

  return (
    <>
      {/* Top bar */}
      <div className="bg-secondary text-secondary-foreground py-2 px-4 hidden md:block">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:044-47649464" onClick={() => trackCallClick("header_topbar")} className="flex items-center gap-2 hover:text-accent transition-colors">
              <Phone className="h-4 w-4" />
              044-4764 9464
            </a>
            <a href="mailto:sales@sathyaeliteproperties.com" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Mail className="h-4 w-4" />
              sales@sathyaeliteproperties.com
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-secondary-foreground/70">RERA No: TN/AGENT/0203/2025</span>
            <button onClick={handleWhatsApp} className="flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors">
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </button>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-card/95 backdrop-blur-lg shadow-card py-2" : "bg-card py-3"
      }`}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 min-w-0">
            <img src={logo} alt="Sathya Elite Properties" className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl object-contain shrink-0" />
            <div className="min-w-0">
              <h1 className="font-serif text-base sm:text-lg font-bold text-foreground leading-tight truncate">
                Sumangali Plotza
              </h1>
              <p className="text-[10px] sm:text-xs text-accent font-medium truncate">Sathya Elite Properties</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "text-foreground/70 hover:text-primary hover:bg-primary/10"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={handleWhatsApp} className="border-green-500 text-green-600 hover:bg-green-50">
              <MessageCircle className="mr-2 h-4 w-4" />
              WhatsApp
            </Button>
            <Link to="/contact">
              <Button variant="hero" size="sm">Enquire Now</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 text-foreground">
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-card border-t border-border animate-slide-up">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground/70 hover:text-primary hover:bg-primary/10"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="flex gap-2 mt-3">
                <Button size="sm" onClick={handleWhatsApp} className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  WhatsApp
                </Button>
                <Link to="/contact" className="flex-1" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="hero" className="w-full">Enquire Now</Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
