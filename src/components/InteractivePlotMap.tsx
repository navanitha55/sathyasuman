import { useState } from "react";
import { X, Loader2, Send, Square, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { plots, pp1, pp2, type PlotData } from "@/data/plotsData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby6ihmeIGUSXt9CGod-Gm1Hh3lFsj2OJd2U5BE3qXkN-G8F3-Tc2fd5IWSEucd8-HZb/exec";

type FilterType = "all" | "available" | "booked" | "registered" | "reserved";

const allPlots: PlotData[] = [...plots, pp1, pp2];

const InteractivePlotMap = () => {
  const { toast } = useToast();
  const [filter, setFilter] = useState<FilterType>("all");
  const [selectedPlot, setSelectedPlot] = useState<PlotData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: "", number: "", reference: "", location: "", email: "", message: "" });

  const filtered = filter === "all" ? allPlots : allPlots.filter(p => p.status === filter);

  const counts = {
    all: allPlots.length,
    available: allPlots.filter(p => p.status === "available").length,
    booked: allPlots.filter(p => p.status === "booked").length,
    registered: allPlots.filter(p => p.status === "registered").length,
  };

  const statusStyles = (status: PlotData["status"]) => {
    switch (status) {
      case "available": return "bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-600";
      case "booked": return "bg-amber-500 hover:bg-amber-400 text-white border-amber-600";
      case "registered": return "bg-red-500 text-white border-red-600 cursor-default";
      case "reserved": return "bg-orange-400 text-white border-orange-500 cursor-default";
    }
  };

  const handleNumberInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setFormData({ ...formData, number: val });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.number.trim() || formData.number.length < 10 || !formData.reference.trim() || !formData.location.trim()) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    try {
      const payload = {
        name: formData.name.trim(),
        number: formData.number.trim(),
        reference: formData.reference.trim(),
        location: formData.location.trim(),
        email: formData.email.trim(),
        message: `Plot enquiry: ${selectedPlot?.plotNo} (${selectedPlot?.area} sqft) | ${formData.message.trim()}`,
      };
      const res = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (result.status === "success") {
        toast({ title: "Enquiry Submitted! ✅", description: "Our team will contact you shortly." });
        setFormData({ name: "", number: "", reference: "", location: "", email: "", message: "" });
        setSelectedPlot(null);
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch {
      toast({ title: "Submission Failed ❌", description: "Please try again or call us.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const filters: { key: FilterType; label: string; color: string }[] = [
    { key: "all", label: "All", color: "bg-primary text-primary-foreground" },
    { key: "available", label: "Available", color: "bg-emerald-500 text-white" },
    { key: "booked", label: "Booked", color: "bg-amber-500 text-white" },
    { key: "registered", label: "Registered", color: "bg-red-500 text-white" },
  ];

  return (
    <section id="plot-map" className="section-padding bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">📋 Plot Selection</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4 text-foreground">
            Sumangali Plotza – Choose Your Plot
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Click on any plot to enquire or <Link to="/projects" className="text-accent hover:underline font-semibold">view detailed list</Link></p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          {[
            { label: "Available", color: "bg-emerald-500" },
            { label: "Booked", color: "bg-amber-500" },
            { label: "Sold", color: "bg-gray-400" },
          ].map(l => (
            <div key={l.label} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded ${l.color}`} />
              <span className="text-sm font-medium text-foreground">{l.label}</span>
            </div>
          ))}
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {filters.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 border-2 ${
                filter === f.key
                  ? `${f.color} border-transparent shadow-md scale-105`
                  : "bg-card text-foreground border-border hover:border-accent/40"
              }`}
            >
              {f.label} ({counts[f.key]})
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-2 sm:gap-3">
            {filtered.map(plot => (
              <button
                key={plot.id}
                onClick={() => setSelectedPlot(plot)}
                className={`aspect-square rounded-xl border-2 flex flex-col items-center justify-center font-bold text-sm sm:text-base transition-all duration-200 shadow-sm hover:shadow-lg hover:scale-105 ${statusStyles(plot.status)}`}
                title={`${plot.plotNo} – ${plot.area} sqft – ${plot.facing}`}
              >
                <span>{plot.id}</span>
                <span className="text-[9px] sm:text-[10px] font-normal opacity-80">{plot.area}sq</span>
              </button>
            ))}
          </div>
        </div>

        {/* Enquire Modal */}
        {selectedPlot && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedPlot(null)}>
            <div className="bg-card rounded-2xl shadow-2xl border border-border w-full max-w-md animate-fade-in overflow-hidden max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className={`p-5 text-white ${
                selectedPlot.status === "available" ? "bg-emerald-600"
                  : selectedPlot.status === "booked" ? "bg-amber-600" : "bg-gray-500"
              }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">{selectedPlot.plotNo}</h3>
                    <span className="capitalize text-sm opacity-90">{selectedPlot.status}</span>
                  </div>
                  <button onClick={() => setSelectedPlot(null)} className="p-1.5 hover:bg-white/20 rounded-full transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-muted/50 rounded-xl p-3 text-center">
                    <Square className="h-5 w-5 mx-auto text-accent mb-1" />
                    <p className="text-xs text-muted-foreground">Area</p>
                    <p className="font-bold text-lg text-foreground">{selectedPlot.area} sqft</p>
                  </div>
                  <div className="bg-muted/50 rounded-xl p-3 text-center">
                    <MapPin className="h-5 w-5 mx-auto text-accent mb-1" />
                    <p className="text-xs text-muted-foreground">Facing</p>
                    <p className="font-bold text-lg text-foreground">{selectedPlot.facing}</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3 pt-2 border-t border-border">
                  <h4 className="font-semibold text-foreground">Enquire About This Plot</h4>
                  <Input placeholder="Your Name *" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required maxLength={100} />
                  <Input type="tel" placeholder="Mobile Number *" value={formData.number} onChange={handleNumberInput} required maxLength={10} inputMode="numeric" />
                  <Input placeholder="Reference *" value={formData.reference} onChange={e => setFormData({ ...formData, reference: e.target.value })} required maxLength={100} />
                  <Input placeholder="Your Location *" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} required maxLength={100} />
                  <Input type="email" placeholder="Email (optional)" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} maxLength={255} />
                  <Textarea placeholder="Message (optional)" value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} rows={2} maxLength={1000} />
                  <Button type="submit" variant="hero" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : <><Send className="mr-2 h-4 w-4" /> Submit Enquiry</>}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default InteractivePlotMap;
