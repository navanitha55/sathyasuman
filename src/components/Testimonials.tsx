import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "Chennai",
    rating: 5,
    text: "Very genuine company with clear documents. The entire process was smooth and transparent. Highly recommended!",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Priya Sharma",
    location: "Bangalore",
    rating: 5,
    text: "Excellent support and smooth registration process. The team was very helpful throughout my property purchase journey.",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "Suresh Menon",
    location: "Hyderabad",
    rating: 5,
    text: "Best place to invest for future. The location and amenities are exactly as promised. Great value for money!",
    image: "https://randomuser.me/api/portraits/men/52.jpg"
  },
  {
    name: "Lakshmi Narayanan",
    location: "Chennai",
    rating: 5,
    text: "I was skeptical at first, but Sumangali Plotza exceeded my expectations. Legal documents were crystal clear.",
    image: "https://randomuser.me/api/portraits/women/65.jpg"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-padding bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">⭐ Testimonials</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4 text-foreground">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-card rounded-2xl p-6 md:p-8 shadow-card hover-lift relative">
              <Quote className="absolute top-6 right-6 h-10 w-10 text-accent/10" />
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-4">
                <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
