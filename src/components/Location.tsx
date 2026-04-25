import { MapPin, Building2, GraduationCap, Car, Factory, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const locations = [
  {
    icon: GraduationCap,
    name: "Velammal International School",
    distance: "1.5 Km",
  },
  {
    icon: Factory,
    name: "Mahindra World City IT Park",
    distance: "3 Km",
  },
  {
    icon: Car,
    name: "Ennore Bangalore Bypass Road",
    distance: "300 Metres",
  },
  {
    icon: Building2,
    name: "Great Sri City Sipcot",
    distance: "20 Min Drive",
  },
];

const schools = [
  "Velammal International School",
  "Sri Devi College",
  "Don Bosco High School",
  "RMKV College",
  "TJS College",
  "JNN Institute",
];

const Location = () => {
  return (
    <section id="location" className="section-padding bg-muted/30">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">
            Strategic Location
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4 text-foreground">
            Prime Connectivity
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Strategically located with excellent connectivity to major landmarks, 
            schools, and IT corridors
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Google Map Embed */}
          <div className="relative rounded-2xl overflow-hidden shadow-elevated aspect-square">
            <iframe
              title="Sumangali Plotza Location - Redhills, Janapanchatram, Chennai"
              src="https://www.google.com/maps?q=Janapanchatram+Junction+Redhills+Chennai&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="absolute bottom-4 left-4 right-4">
              <Button
                variant="hero"
                className="w-full"
                onClick={() => window.open("https://www.google.com/maps?q=Janapanchatram+Junction+Redhills+Chennai", "_blank")}
              >
                <MapPin className="mr-2 h-5 w-5" />
                Open in Google Maps
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Location Details */}
          <div className="space-y-8">
            {/* Distance Cards */}
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-bold text-foreground mb-6">
                Distance Nearby
              </h3>
              {locations.map((location) => (
                <div
                  key={location.name}
                  className="flex items-center gap-4 bg-card rounded-xl p-4 shadow-soft hover-lift"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <location.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{location.name}</h4>
                  </div>
                  <div className="bg-primary/10 text-primary font-semibold px-3 py-1 rounded-full text-sm">
                    {location.distance}
                  </div>
                </div>
              ))}
            </div>

            {/* Schools & Colleges */}
            <div className="bg-card rounded-2xl p-6 shadow-card">
              <h3 className="font-serif text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                Schools & Colleges Nearby
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {schools.map((school) => (
                  <div
                    key={school}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {school}
                  </div>
                ))}
              </div>
            </div>

            {/* Highlight */}
            <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-6 text-primary-foreground">
              <h3 className="font-bold text-lg mb-2">
                🎯 Amazing South Chennai Connectivity
              </h3>
              <p className="text-primary-foreground/90">
                Direct access to bypass road. Layout placed on bus going 
                Neduvarambakkam main road.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
