import { Phone, Mail, MapPin, Clock, Globe, MessageCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactInfo = [
  { icon: Phone, title: "Phone", value: "044-4764 9464", link: "tel:044-47649464" },
  { icon: Mail, title: "Email", value: "sales@sathyaeliteproperties.com", link: "mailto:sales@sathyaeliteproperties.com" },
  { icon: Globe, title: "Website", value: "www.sathyaeliteproperties.com", link: "https://www.sathyaeliteproperties.com" },
  { icon: Clock, title: "Working Hours", value: "Mon - Sun: 9:00 AM - 7:00 PM", link: null },
];

const ContactPage = () => {
  const handleWhatsApp = () => {
    window.open(`https://wa.me/919345298561?text=${encodeURIComponent("Hi, I'm interested in Sumangali Plotza")}`, "_blank");
  };

  return (
    <>
      {/* Banner */}
      <section className="relative bg-primary py-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-secondary/40 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center text-primary-foreground">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Get In <span className="text-accent">Touch</span>
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Ready to invest in your dream property? Our team is here to assist you every step of the way
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Actions */}
            <div className="space-y-6">
              <div className="bg-card rounded-2xl p-8 shadow-elevated text-center">
                <h2 className="font-serif text-2xl font-bold mb-4 text-foreground">Get In Touch</h2>
                <p className="text-muted-foreground mb-6">Reach out to us via phone or WhatsApp for instant assistance</p>
                <div className="grid gap-4">
                  <Button
                    size="lg"
                    onClick={() => window.open("tel:044-47649464")}
                    className="w-full"
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    Call Us: 044-4764 9464
                  </Button>
                  <Button
                    type="button"
                    size="lg"
                    onClick={handleWhatsApp}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Instant WhatsApp
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contactInfo.map((info) => (
                  <div key={info.title} className="bg-card border border-border rounded-xl p-5 hover-lift">
                    <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center mb-3">
                      <info.icon className="h-5 w-5 text-accent" />
                    </div>
                    <h4 className="font-medium text-sm text-muted-foreground mb-1">{info.title}</h4>
                    {info.link ? (
                      <a href={info.link} className="text-foreground hover:text-accent transition-colors font-medium"
                        target={info.link.startsWith("http") ? "_blank" : undefined}
                        rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-foreground font-medium">{info.value}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Address & Legal */}
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg mb-2">Office Address</h4>
                    <p className="text-muted-foreground mb-4">
                      No.14, Srinivasa Nagar,<br />
                      Alapakkam Main Road, Maduravoyal,<br />
                      Chennai-95 (Opposite to R.R Mahal)
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open("https://maps.google.com?q=Sathya+Elite+Properties+Chennai", "_blank")}
                      className="border-primary text-primary hover:bg-primary/10"
                    >
                      <MapPin className="mr-2 h-4 w-4" /> View on Google Maps
                    </Button>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-6 border border-accent/20">
                <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" /> Legal & Approved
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
    </>
  );
};

export default ContactPage;
