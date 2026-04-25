import { Sun, Droplets, RouteIcon, Camera, Home, Shield, Trees, Zap } from "lucide-react";

const amenities = [
  { icon: Shield, title: "Gated Community", description: "24/7 secured gated community with compound wall" },
  { icon: RouteIcon, title: "Black Top Roads", description: "Well-maintained internal roads with proper drainage" },
  { icon: Trees, title: "Avenue Trees", description: "Lush green avenue trees for a serene environment" },
  { icon: Zap, title: "Solar Street Lights", description: "Eco-friendly solar-powered street lighting" },
  { icon: Droplets, title: "Drinking Water", description: "Individual water taps for each plot" },
  { icon: Camera, title: "CCTV Surveillance", description: "Round-the-clock CCTV monitoring for safety" },
  { icon: Sun, title: "EB Posts & Lights", description: "Proper electricity board connections" },
  { icon: Home, title: "Ready to Build", description: "Immediate construction with clear title" },
];

const Amenities = () => {
  return (
    <section id="amenities" className="section-padding bg-primary text-primary-foreground">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">World-Class Features</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4">Premium Amenities</h2>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            Experience luxury living with our thoughtfully designed amenities
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {amenities.map((amenity, index) => (
            <div key={amenity.title} className="group bg-primary-foreground/5 hover:bg-primary-foreground/10 border border-primary-foreground/10 rounded-2xl p-6 transition-all duration-300 hover-lift" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-colors">
                <amenity.icon className="h-7 w-7 text-accent" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{amenity.title}</h3>
              <p className="text-primary-foreground/60 text-sm">{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;
