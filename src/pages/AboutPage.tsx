import { Target, Eye, Award, CheckCircle } from "lucide-react";
import logo from "@/assets/logo.jpg";

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "500+", label: "Happy Customers" },
  { value: "15+", label: "Projects Completed" },
  { value: "100%", label: "Legal Compliance" },
];

const values = [
  "Transparency in all dealings",
  "Customer-first approach",
  "Legal & RERA compliant properties",
  "Timely project delivery",
  "Professional after-sales support",
  "Value-driven investments",
];

const teamMembers = [
  { name: "Mr. S. Sathya", designation: "Director", initials: "SS" },
  { name: "Mrs. S. Priya", designation: "Director", initials: "SP" },
  { name: "Mr. H. Joshva Fernandes", designation: "General Manager", initials: "JF" },
  { name: "Mr. R. Kumar", designation: "General Manager", initials: "RK" },
];

const AboutPage = () => {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-secondary text-secondary-foreground py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <img src={logo} alt="Sathya Elite Properties" className="w-24 h-24 rounded-2xl mx-auto mb-6 object-contain bg-white/90 p-2" />
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            About <span className="text-accent">Sathya Elite Properties</span>
          </h1>
          <p className="text-lg text-secondary-foreground/80 max-w-2xl mx-auto">
            Your trusted partner in building dreams through premium real estate investments
          </p>
          <div className="mt-6 inline-block bg-accent/20 border border-accent/30 rounded-full px-6 py-2">
            <span className="text-accent font-semibold">ISO 9001:2015 | RERA: TN/AGENT/0203/2025</span>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding bg-card">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-accent font-semibold uppercase tracking-wider text-sm">Our Story</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mt-3 mb-6 text-foreground">
                Building Trust, One Plot at a Time
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We are a trusted real estate company committed to delivering legally approved,
                value-driven residential properties. With years of experience and hundreds of
                satisfied customers, we help you invest safely and profitably.
              </p>
              <p className="text-muted-foreground mb-8">
                At Sumangali Plotza, we believe that owning a piece of land is the foundation
                of building dreams. That's why we focus on providing DTCP and RERA approved plots
                in prime locations with excellent growth potential.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-2">Our Mission</h3>
                    <p className="text-muted-foreground">
                      To provide transparent, affordable, and high-quality real estate solutions
                      that create long-term value for our customers.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                    <Eye className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-2">Our Vision</h3>
                    <p className="text-muted-foreground">
                      To become a leading real estate brand built on trust, transparency,
                      and sustainable growth.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center hover-lift">
                    <div className="text-3xl md:text-4xl font-bold text-accent mb-2">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
              <div className="bg-primary text-primary-foreground rounded-2xl p-6">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <Award className="h-5 w-5 text-accent" /> Our Core Values
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {values.map((value) => (
                    <div key={value} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                      <span className="text-sm">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default AboutPage;
