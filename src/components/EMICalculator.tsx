import { useState, useMemo } from "react";
import { Calculator, IndianRupee, Calendar, Percent, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

const EMICalculator = () => {
  const [principal, setPrincipal] = useState(1000000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(15);

  const { emi, totalAmount, totalInterest } = useMemo(() => {
    const monthlyRate = rate / 12 / 100;
    const months = tenure * 12;
    
    if (monthlyRate === 0) {
      const emi = principal / months;
      return {
        emi: Math.round(emi),
        totalAmount: principal,
        totalInterest: 0
      };
    }
    
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / 
                (Math.pow(1 + monthlyRate, months) - 1);
    const totalAmount = emi * months;
    const totalInterest = totalAmount - principal;
    
    return {
      emi: Math.round(emi),
      totalAmount: Math.round(totalAmount),
      totalInterest: Math.round(totalInterest)
    };
  }, [principal, rate, tenure]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="emi-calculator" className="section-padding bg-gradient-to-br from-secondary via-secondary to-secondary/90 text-secondary-foreground">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">
            💸 Affordable Pricing
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Easy EMI Calculator
          </h2>
          <p className="text-secondary-foreground/70 text-lg max-w-2xl mx-auto">
            Own your dream land with flexible payment options and zero hidden charges
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Calculator Inputs */}
          <div className="bg-secondary-foreground/5 border border-secondary-foreground/10 rounded-2xl p-6 md:p-8">
            <h3 className="font-serif text-xl font-bold mb-6 flex items-center gap-2">
              <Calculator className="h-5 w-5 text-primary" />
              Calculate Your EMI
            </h3>

            {/* Principal Amount */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-medium flex items-center gap-2">
                  <IndianRupee className="h-4 w-4 text-primary" />
                  Loan Amount
                </label>
                <span className="text-primary font-semibold">{formatCurrency(principal)}</span>
              </div>
              <Slider
                value={[principal]}
                onValueChange={(value) => setPrincipal(value[0])}
                min={100000}
                max={10000000}
                step={50000}
                className="mb-2"
              />
              <div className="flex justify-between text-xs text-secondary-foreground/60">
                <span>₹1L</span>
                <span>₹1Cr</span>
              </div>
            </div>

            {/* Interest Rate */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Percent className="h-4 w-4 text-primary" />
                  Interest Rate (% p.a.)
                </label>
                <span className="text-primary font-semibold">{rate}%</span>
              </div>
              <Slider
                value={[rate]}
                onValueChange={(value) => setRate(value[0])}
                min={5}
                max={15}
                step={0.1}
                className="mb-2"
              />
              <div className="flex justify-between text-xs text-secondary-foreground/60">
                <span>5%</span>
                <span>15%</span>
              </div>
            </div>

            {/* Loan Tenure */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  Loan Tenure (Years)
                </label>
                <span className="text-primary font-semibold">{tenure} Years</span>
              </div>
              <Slider
                value={[tenure]}
                onValueChange={(value) => setTenure(value[0])}
                min={1}
                max={30}
                step={1}
                className="mb-2"
              />
              <div className="flex justify-between text-xs text-secondary-foreground/60">
                <span>1 Year</span>
                <span>30 Years</span>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-6">
            {/* EMI Display */}
            <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-6 md:p-8 text-primary-foreground text-center">
              <p className="text-sm uppercase tracking-wider mb-2 text-primary-foreground/80">
                Your Monthly EMI
              </p>
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {formatCurrency(emi)}
              </div>
              <p className="text-sm text-primary-foreground/80">per month</p>
            </div>

            {/* Breakdown */}
            <div className="bg-secondary-foreground/5 border border-secondary-foreground/10 rounded-2xl p-6">
              <h4 className="font-semibold mb-4">Payment Breakdown</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-secondary-foreground/10">
                  <span className="text-secondary-foreground/70">Principal Amount</span>
                  <span className="font-semibold">{formatCurrency(principal)}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-secondary-foreground/10">
                  <span className="text-secondary-foreground/70">Total Interest</span>
                  <span className="font-semibold text-accent">{formatCurrency(totalInterest)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-secondary-foreground/70">Total Amount Payable</span>
                  <span className="font-bold text-lg">{formatCurrency(totalAmount)}</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <Button 
              variant="hero" 
              size="xl" 
              className="w-full"
              onClick={scrollToContact}
            >
              Get Best Price
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EMICalculator;
