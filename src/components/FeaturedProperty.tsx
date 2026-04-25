import { useState } from "react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Ruler, Shield, Trees, ArrowRight, CheckCircle2, Download, MessageCircle, Calendar } from "lucide-react";

const FeaturedProperty = () => {
  const features = [
    "Gated Community",
    "Black Top Roads",
    "Avenue Trees",
    "EB Posts & Lights",
    "Water Taps",
    "CCTV Surveillance",
  ];

  const handleWhatsApp = () => {
    window.open(`https://wa.me/919345298561?text=${encodeURIComponent("Hi, I'm interested in Sumangali Plotza")}`, "_blank");
  };

  return (
    <section id="projects" className="section-padding bg-muted/50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-accent text-accent">
            🌟 Our Ongoing & Upcoming Projects
          </Badge>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Sumangali Plotza
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A premium gated community residential plot project located in a fast-developing area
            with excellent road connectivity
          </p>
        </div>

        {/* Available Plot Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {[
            { name: "Plot A-01", location: "East Facing, Row 1", price: "₹28.8L", size: "2,400 sq.ft", facing: "East", type: "Corner Plot" },
            { name: "Plot A-05", location: "East Facing, Row 1", price: "₹28.8L", size: "2,400 sq.ft", facing: "East", type: "Corner Plot" },
            { name: "Plot B-02", location: "West Facing, Row 2", price: "₹19.8L", size: "1,800 sq.ft", facing: "West", type: "Regular" },
            { name: "Plot B-08", location: "West Facing, Row 2", price: "₹19.8L", size: "1,800 sq.ft", facing: "West", type: "Regular" },
            { name: "Plot C-11", location: "North Facing, Row 3", price: "₹23L", size: "2,000 sq.ft", facing: "North", type: "Corner Plot" },
            { name: "Plot C-14", location: "North Facing, Row 3", price: "₹15.75L", size: "1,500 sq.ft", facing: "North", type: "Regular" },
          ].map((plot) => (
            <div key={plot.name} className="bg-card rounded-2xl border border-border/60 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
              <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-5 border-b border-border/40">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-serif text-xl font-bold text-foreground">{plot.name}</h3>
                  {plot.type === "Corner Plot" && (
                    <Badge className="bg-accent/15 text-accent border-accent/30 text-xs">⭐ Corner</Badge>
                  )}
                </div>
                <div className="flex items-center gap-1 text-muted-foreground text-sm">
                  <MapPin className="h-3.5 w-3.5" /> <span>{plot.location}</span>
                </div>
              </div>
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Price</p>
                    <p className="font-bold text-accent text-lg">{plot.price}</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Area</p>
                    <p className="font-bold text-foreground text-lg">{plot.size}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Ruler className="h-3.5 w-3.5" /> {plot.facing} Facing</span>
                  <span className="flex items-center gap-1"><Shield className="h-3.5 w-3.5" /> DTCP Approved</span>
                </div>
                <Button variant="hero" className="w-full" onClick={() => document.getElementById('plot-map')?.scrollIntoView({ behavior: 'smooth' })}>
                  View Details <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Property Details */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { icon: MapPin, title: "📍 Prime Location", desc: "Janapanchatram Junction Next Karanodai, Ponneri Taluk" },
            { icon: Ruler, title: "📐 Plot Sizes", desc: "454 Sq.ft to 2093 Sq.ft available" },
            { icon: Shield, title: "📜 Approvals", desc: "DTCP No: 227/2024 | TNRERA Approved" },
            { icon: Trees, title: "🏡 116+ Plots", desc: "Premium plots with park & amenities" },
          ].map((item) => (
            <div key={item.title} className="bg-card rounded-xl p-6 shadow-soft hover-lift">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <item.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="bg-card rounded-2xl p-8 shadow-card mb-8">
          <h3 className="font-serif text-2xl font-bold mb-6 text-center">Key Features</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-2 bg-muted/50 rounded-lg p-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/contact">
            <Button variant="hero" size="xl">
              <ArrowRight className="mr-2 h-5 w-5" /> Enquire Now
            </Button>
          </Link>
          <Button variant="outline" size="xl" onClick={() => window.open("/brochure.pdf", "_blank")}>
            <Download className="mr-2 h-5 w-5" /> Download Brochure
          </Button>
          <Button size="xl" onClick={handleWhatsApp} className="bg-green-600 hover:bg-green-700 text-white">
            <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp
          </Button>
          <Link to="/projects">
            <Button variant="outline" size="xl">
              View All Plots <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperty;
