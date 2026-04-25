import { 
  Shield, FileCheck, MapPin, CreditCard, BadgeCheck, HeadphonesIcon, Phone, MessageCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";

const reasons = [
  { icon: Shield, title: "DTCP & RERA Approved", description: "All our projects are legally approved with proper documentation" },
  { icon: FileCheck, title: "Clear Legal Documents", description: "Transparent and hassle-free documentation process" },
  { icon: MapPin, title: "Prime Locations", description: "Properties in high-growth areas with excellent connectivity" },
  { icon: CreditCard, title: "Easy Payment Options", description: "Flexible payment plans with zero hidden charges" },
  { icon: BadgeCheck, title: "Transparent Pricing", description: "No hidden costs, what you see is what you pay" },
  { icon: HeadphonesIcon, title: "After-Sales Support", description: "Dedicated support team for all your post-purchase needs" },
];

const WhyChooseUs = () => {
  const handleCall = () => { window.location.href = "tel:044-47649464"; };
  const handleWhatsApp = () => {
    window.open(`https://wa.me/919345298561?text=${encodeURIComponent("Hi, I'm interested in Sumangali Plotza")}`, "_blank");
  };

  return (
    <section id="why-choose-us" className="section-padding bg-card">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">Why Choose Us</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4 text-foreground">DTCP Approved Plots in Redhills – Your Trusted Real Estate Partner</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Looking for plots for sale in Redhills Chennai? Discover premium residential plots near Redhills with clear title, legal approval, and complete transparency.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reasons.map((reason, index) => (
            <div key={reason.title} className="bg-muted/30 border border-border rounded-2xl p-6 hover-lift group" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <reason.icon className="h-7 w-7 text-accent" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-foreground">{reason.title}</h3>
              <p className="text-muted-foreground text-sm">{reason.description}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="xl" onClick={handleWhatsApp} className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-bold shadow-lg">
            <MessageCircle className="mr-2 h-5 w-5" /> 📲 Get Details on WhatsApp
          </Button>
          <Button variant="outline" size="xl" onClick={handleCall} className="w-full sm:w-auto">
            <Phone className="mr-2 h-5 w-5" /> Call Now
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
