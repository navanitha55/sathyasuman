import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Gift, Clock, Star, Percent, Zap, Calendar } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";

const offers = [
  {
    icon: Zap,
    title: "Online Booking Special Offer",
    description: "Book your plot online and get exclusive discount on registration charges",
    badge: "🔥 Hot Deal",
    highlight: true,
  },
  {
    icon: Calendar,
    title: "Same Day Site Visit Offer",
    description: "Visit our site today and get additional discount on selected plots",
    badge: "⚡ Limited Time",
    highlight: true,
  },
  {
    icon: Gift,
    title: "Festive Season Bonus",
    description: "Special pricing during festival season with free registration assistance",
    badge: "🎁 Bonus",
    highlight: false,
  },
  {
    icon: Percent,
    title: "Early Bird Discount",
    description: "First 20 bookings get 10% off on total plot value",
    badge: "🏷️ Save Big",
    highlight: false,
  },
];

const OffersPage = () => {
  return (
    <>
      {/* Banner - Diagonal Split */}
      <section className="relative bg-accent py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent via-accent to-primary" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary transform skew-x-12 translate-x-20 hidden lg:block" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
            <span className="text-white font-semibold">🎉 Exclusive Offers</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Unbeatable <span className="text-primary-foreground">Deals</span>
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8">
            Don't miss these limited-time offers on premium residential plots
          </p>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 max-w-lg mx-auto border border-white/30">
            <p className="text-3xl font-serif font-bold text-white mb-2">
              "Offer Miss Pannadhiga!"
            </p>
            <p className="text-white/80">Limited time offers - Act now before plots run out!</p>
          </div>
        </div>
      </section>

      {/* Offer Cards */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {offers.map((offer) => (
              <div
                key={offer.title}
                className={`rounded-2xl p-8 border-2 hover-lift transition-all ${
                  offer.highlight
                    ? "bg-gradient-to-br from-primary/5 to-accent/5 border-accent shadow-gold"
                    : "bg-card border-border shadow-card"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${
                    offer.highlight ? "bg-accent/20" : "bg-primary/10"
                  }`}>
                    <offer.icon className={`h-7 w-7 ${offer.highlight ? "text-accent" : "text-primary"}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-accent/20 text-accent-foreground px-3 py-0.5 rounded-full text-xs font-semibold">
                        {offer.badge}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-2">{offer.title}</h3>
                    <p className="text-muted-foreground">{offer.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA + Enquiry */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-primary text-primary-foreground rounded-2xl p-8">
              <h2 className="font-serif text-3xl font-bold mb-4">Claim Your Offer Now</h2>
              <p className="text-primary-foreground/80 mb-6">
                Fill out the form and our team will contact you with the best available offer
                tailored to your needs.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Star className="h-5 w-5 text-accent" />
                  <span>Premium DTCP & RERA approved plots</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-accent" />
                  <span>Limited time offers - Act fast!</span>
                </div>
                <div className="flex items-center gap-3">
                  <Gift className="h-5 w-5 text-accent" />
                  <span>Additional festive bonuses available</span>
                </div>
              </div>
              <div className="mt-8">
                <Link to="/projects">
                  <Button size="xl" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    View All Plots <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="bg-card rounded-2xl p-8 shadow-elevated">
              <h3 className="font-serif text-2xl font-bold mb-4 text-foreground">Get Offer Details</h3>
              <EnquiryForm extraMessage="Interested in special offers" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OffersPage;
