import { useParams, Link } from "react-router-dom";
import { getPlotById } from "@/data/plotsData";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Ruler, Shield, Square, Compass, IndianRupee, Tag } from "lucide-react";
import { cn } from "@/lib/utils";

const ONLINE_ADVANCE = 25000;
const OFFICE_ADVANCE = 100000;

const OfferBanner = () => (
  <div className="bg-gradient-to-r from-accent/10 via-accent/5 to-accent/10 border-2 border-accent/40 rounded-xl p-5 text-center space-y-3">
    <div className="flex items-center justify-center gap-2">
      <span className="text-accent text-lg">🎉</span>
      <h4 className="font-serif font-bold text-accent text-base">SPECIAL BOOKING OFFER</h4>
      <span className="text-accent text-lg">🎉</span>
    </div>
    <div className="grid grid-cols-2 gap-3">
      <div className="bg-card rounded-lg p-3 border border-accent/20">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Online Booking</p>
        <p className="font-bold text-accent text-lg">Min ₹25,000</p>
        <p className="text-[10px] text-muted-foreground">Advance Only</p>
      </div>
      <div className="bg-card rounded-lg p-3 border border-border">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Direct Office</p>
        <p className="font-bold text-foreground text-lg">Min ₹1,00,000</p>
        <p className="text-[10px] text-muted-foreground">Advance Required</p>
      </div>
    </div>
  </div>
);

const PlotDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const plot = getPlotById(id || "");

  if (!plot) {
    return (
      <div className="section-padding text-center">
        <h1 className="font-serif text-3xl font-bold mb-4">Plot Not Found</h1>
        <Link to="/projects">
          <Button variant="hero">Back to Projects</Button>
        </Link>
      </div>
    );
  }

  const totalPrice = plot.totalAmount;
  const offerPrice = totalPrice * 0.9;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available": return "bg-emerald-500 text-white";
      case "booked": return "bg-sky-400 text-white";
      case "registered": return "bg-red-500 text-white";
      case "reserved": return "bg-orange-400 text-white";
      default: return "";
    }
  };

  return (
    <>
      {/* Header */}
      <section className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <Link to="/projects" className="inline-flex items-center gap-2 text-accent hover:text-accent/80 mb-4 transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to All Plots
          </Link>
          <div className="flex items-center gap-4">
            <h1 className="font-serif text-4xl md:text-5xl font-bold">{plot.plotNo}</h1>
            <span className={`px-4 py-1.5 rounded-full text-sm font-semibold capitalize ${getStatusColor(plot.status)}`}>
              {plot.status}
            </span>
            {plot.corner && <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">⭐ Corner Plot</span>}
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Plot Details */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <h2 className="font-serif text-2xl font-bold mb-6 text-foreground">Plot Details</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { icon: Square, label: "Total Area", value: `${plot.area} sq.ft` },
                    { icon: Ruler, label: "Length", value: `${plot.length} ft` },
                    { icon: Ruler, label: "Breadth", value: `${plot.breadth} ft` },
                    { icon: Compass, label: "Facing", value: plot.facing },
                    { icon: Shield, label: "Status", value: plot.status },
                    { icon: MapPin, label: "Location", value: "Ponneri Taluk" },
                  ].map((item) => (
                    <div key={item.label} className="bg-muted/50 rounded-xl p-4 text-center">
                      <item.icon className="h-6 w-6 text-accent mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                      <p className="font-bold text-lg text-foreground capitalize">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing */}
              {totalPrice > 0 && (
                <div className="bg-card rounded-2xl p-8 shadow-card">
                  <h2 className="font-serif text-2xl font-bold mb-6 text-foreground">Pricing</h2>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-muted/50 rounded-xl p-5 text-center">
                      <IndianRupee className="h-6 w-6 text-primary mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground">Per Sq.ft</p>
                      <p className="font-bold text-xl text-foreground">₹{plot.pricePerSqft}</p>
                    </div>
                    <div className="bg-muted/50 rounded-xl p-5 text-center">
                      <p className="text-xs text-muted-foreground mb-2">Total Price</p>
                      <p className="font-bold text-xl text-foreground line-through opacity-60">₹{(totalPrice / 100000).toFixed(1)}L</p>
                    </div>
                    <div className="bg-accent/10 border-2 border-accent rounded-xl p-5 text-center">
                      <Tag className="h-6 w-6 text-accent mx-auto mb-2" />
                      <p className="text-xs text-accent font-semibold">Offer Price</p>
                      <p className="font-bold text-2xl text-accent">₹{(offerPrice / 100000).toFixed(1)}L</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Offer Banner */}
              <OfferBanner />

              {/* Approvals */}
              <div className="bg-primary text-primary-foreground rounded-2xl p-8">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-accent" /> Legal & Approved
                </h3>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium text-accent">RERA No:</span> TN/AGENT/0203/2025</p>
                  <p><span className="font-medium text-accent">DTCP No:</span> 227/2024</p>
                  <p><span className="font-medium text-accent">TNRERA No:</span> TNRERA/2/LO/3053/2025</p>
                </div>
              </div>
            </div>

            {/* Contact CTA instead of inline form */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-2xl p-6 shadow-elevated sticky top-24 space-y-4">
                <h3 className="font-serif text-xl font-bold text-foreground">Interested in {plot.plotNo}?</h3>
                <p className="text-muted-foreground text-sm">Contact our team for more details about this plot.</p>
                <Button size="lg" className="w-full" onClick={() => window.open("tel:044-47649464")}>
                  📞 Call Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full"
                  onClick={() => window.open(`https://wa.me/919345298561?text=${encodeURIComponent(`Hi, I'm interested in ${plot.plotNo} (${plot.area} sqft, ${plot.facing} facing)`)}`, "_blank")}
                >
                  💬 WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PlotDetailPage;
