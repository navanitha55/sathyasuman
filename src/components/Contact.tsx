import { Phone, Mail, MapPin, Clock, Globe, MessageCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackCallClick, trackWhatsAppClick } from "@/lib/tracking";

const Contact = () => {
  const handleWhatsApp = () => {
    trackWhatsAppClick("contact_section");
    window.open(`https://wa.me/919345298561?text=${encodeURIComponent("Hi, I'm interested in Sumangali Plotza - DTCP plots in Redhills.")}`, "_blank");
  };
  const handleCall = () => {
    trackCallClick("contact_section");
    window.open("tel:044-47649464");
  };

  const contactInfo = [
    { icon: Phone, title: "Phone", value: "044-4764 9464", link: "tel:044-47649464" },
    { icon: Mail, title: "Email", value: "sales@sathyaeliteproperties.com", link: "mailto:sales@sathyaeliteproperties.com" },
    { icon: Globe, title: "Website", value: "www.sathyaeliteproperties.com", link: "https://www.sathyaeliteproperties.com" },
    { icon: Clock, title: "Working Hours", value: "Mon - Sun: 9:00 AM - 7:00 PM", link: null },
  ];

  return (
    <section id="contact" className="section-padding bg-secondary text-secondary-foreground">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">📞 Get in Touch</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4">Contact Us Today</h2>
          <p className="text-secondary-foreground/70 text-lg max-w-2xl mx-auto">
            Ready to invest in your dream property? Our team is here to assist you
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-card text-card-foreground rounded-2xl p-8 shadow-elevated text-center">
            <h3 className="font-serif text-2xl font-bold mb-6">Reach Out To Us</h3>
            <div className="grid gap-4">
              <Button size="lg" onClick={handleCall} className="w-full">
                <Phone className="mr-2 h-5 w-5" /> Call: 044-4764 9464
              </Button>
              <Button type="button" size="lg" onClick={handleWhatsApp} className="w-full bg-green-600 hover:bg-green-700 text-white">
                <MessageCircle className="mr-2 h-5 w-5" /> Instant WhatsApp
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((info) => (
                <div key={info.title} className="bg-secondary-foreground/5 border border-secondary-foreground/10 rounded-xl p-5 hover-lift">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center mb-3">
                    <info.icon className="h-5 w-5 text-accent" />
                  </div>
                  <h4 className="font-medium text-sm text-secondary-foreground/70 mb-1">{info.title}</h4>
                  {info.link ? (
                    <a href={info.link} className="text-secondary-foreground hover:text-accent transition-colors font-medium"
                      target={info.link.startsWith("http") ? "_blank" : undefined}
                      rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                    >{info.value}</a>
                  ) : (
                    <p className="text-secondary-foreground font-medium">{info.value}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="bg-secondary-foreground/5 border border-secondary-foreground/10 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-lg mb-2">Office Address</h4>
                  <p className="text-secondary-foreground/80 mb-4">
                    No.14, Srinivasa Nagar,<br />Alapakkam Main Road, Maduravoyal,<br />Chennai-95 (Opposite to R.R Mahal)
                  </p>
                  <Button variant="outline" size="sm" onClick={() => window.open("https://maps.google.com?q=Sathya+Elite+Properties+Chennai", "_blank")}
                    className="border-accent text-accent hover:bg-accent/10">
                    <MapPin className="mr-2 h-4 w-4" /> View on Google Maps
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-accent/20 to-primary/20 rounded-xl p-6 border border-accent/20">
              <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-accent" /> Legal & Approved
              </h4>
              <div className="space-y-2 text-sm">
                <p><span className="font-medium">RERA No:</span> TN/AGENT/0203/2025</p>
                <p><span className="font-medium">DTCP No:</span> 227/2024</p>
                <p><span className="font-medium">TNRERA No:</span> TNRERA/2/LO/3053/2025</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
