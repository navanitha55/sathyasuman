import { Target, Eye, Award, Users, Building2, CheckCircle } from "lucide-react";

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "500+", label: "Happy Customers" },
  { value: "15+", label: "Projects Completed" },
  { value: "100%", label: "Legal Compliance" }
];

const values = [
  "Transparency in all dealings",
  "Customer-first approach",
  "Legal & RERA compliant properties",
  "Timely project delivery",
  "Professional after-sales support",
  "Value-driven investments"
];

const AboutUs = () => {
  return (
    <section id="about" className="section-padding bg-card">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">
            About Us
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4 text-foreground">
            Your Trusted Partner in Real Estate
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Company Profile */}
          <div>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              We are a trusted real estate company committed to delivering legally approved, 
              value-driven residential and commercial properties. With years of experience 
              and hundreds of satisfied customers, we help you invest safely and profitably.
            </p>
            <p className="text-muted-foreground mb-8">
              At PLOTZA PHASE 1, we believe that owning a piece of land is the 
              foundation of building dreams. That's why we focus on providing DTCP and 
              RERA approved plots in prime locations with excellent growth potential.
            </p>

            {/* Mission & Vision */}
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
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Eye className="h-6 w-6 text-primary" />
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

          {/* Stats & Values */}
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div 
                  key={stat.label}
                  className="bg-muted/30 border border-border rounded-xl p-6 text-center hover-lift"
                >
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Our Values */}
            <div className="bg-secondary text-secondary-foreground rounded-2xl p-6">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Our Core Values
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {values.map((value) => (
                  <div key={value} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-sm">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
