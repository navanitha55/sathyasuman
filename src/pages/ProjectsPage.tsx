import { useState, useEffect, useCallback } from "react";
import { plots, type PlotData } from "@/data/plotsData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Download, CalendarIcon, Clock, CheckCircle, Loader2, Upload, FileText, CreditCard, User, Phone, MapPin, IndianRupee } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import jsPDF from "jspdf";
import paymentQR from "@/assets/payment-qr.jpg";
import companyLogo from "@/assets/company-logo.jpeg";

const SITE_VISIT_SHEET_URL = "https://docs.google.com/spreadsheets/d/1mJM0EeDXkgjX1aJf0DhC-XHizb9SdegiaRqThEtWg1c/edit?usp=sharing";
const HOLD_DURATION = 48 * 60 * 60 * 1000;
const ONLINE_ADVANCE = 25000;
const OFFICE_ADVANCE = 100000;

const OfferBanner = ({ compact = false }: { compact?: boolean }) => (
  <div className="bg-gradient-to-r from-accent/10 via-accent/5 to-accent/10 border-2 border-accent/40 rounded-xl p-4 text-center space-y-2">
    <div className="flex items-center justify-center gap-2">
      <span className="text-accent text-lg">🎉</span>
      <h4 className={cn("font-serif font-bold text-accent", compact ? "text-sm" : "text-base")}>SPECIAL BOOKING OFFER</h4>
      <span className="text-accent text-lg">🎉</span>
    </div>
    <div className={cn("grid grid-cols-2 gap-3", compact && "gap-2")}>
      <div className="bg-card rounded-lg p-3 border border-accent/20">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Online Booking</p>
        <p className={cn("font-bold text-accent", compact ? "text-base" : "text-lg")}>Min ₹25,000</p>
        <p className="text-[10px] text-muted-foreground">Advance Only</p>
      </div>
      <div className="bg-card rounded-lg p-3 border border-border">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Direct Office</p>
        <p className={cn("font-bold text-foreground", compact ? "text-base" : "text-lg")}>Min ₹1,00,000</p>
        <p className="text-[10px] text-muted-foreground">Advance Required</p>
      </div>
    </div>
  </div>
);

interface HoldData {
  plotId: string;
  expiresAt: number;
  customerName: string;
  customerPhone: string;
}

const getHolds = (): HoldData[] => {
  try { return JSON.parse(localStorage.getItem("plotHolds") || "[]"); } catch { return []; }
};
const saveHolds = (h: HoldData[]) => localStorage.setItem("plotHolds", JSON.stringify(h));

const ProjectsPage = () => {
  const { toast } = useToast();
  const [selectedPlot, setSelectedPlot] = useState<PlotData | null>(null);
  const [showSiteVisit, setShowSiteVisit] = useState(false);
  const [showBookNow, setShowBookNow] = useState(false);
  const [showStatusPopup, setShowStatusPopup] = useState<PlotData | null>(null);
  const [holds, setHolds] = useState<HoldData[]>(getHolds);
  const [, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const current = getHolds();
      const valid = current.filter(r => r.expiresAt > now);
      if (valid.length !== current.length) {
        saveHolds(valid);
        setHolds(valid);
      }
      setTick(t => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const getEffectiveStatus = useCallback((plot: PlotData): PlotData["status"] => {
    if (plot.status === "booked" || plot.status === "registered") return plot.status;
    const hold = holds.find(r => r.plotId === plot.id);
    if (hold && hold.expiresAt > Date.now()) return "reserved";
    return "available";
  }, [holds]);

  const getHoldTimeRemaining = (plotId: string) => {
    const hold = holds.find(r => r.plotId === plotId);
    if (!hold) return null;
    const diff = hold.expiresAt - Date.now();
    if (diff <= 0) return null;
    const hrs = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    return `${hrs}h ${mins}m`;
  };

  const getHoldData = (plotId: string): HoldData | undefined => {
    return holds.find(r => r.plotId === plotId && r.expiresAt > Date.now());
  };

  const handlePlotClick = (plot: PlotData) => {
    const status = getEffectiveStatus(plot);
    if (status === "available") {
      setSelectedPlot(plot);
    } else {
      setShowStatusPopup(plot);
    }
  };

  const statusConfig: Record<string, { bg: string; text: string; label: string }> = {
    available: { bg: "bg-emerald-500 hover:bg-emerald-400", text: "text-white", label: "Available" },
    reserved: { bg: "bg-orange-400", text: "text-white", label: "On Hold" },
    booked: { bg: "bg-sky-400", text: "text-white", label: "Booked" },
    registered: { bg: "bg-red-500", text: "text-white", label: "Registered" },
  };

  // length and breadth now come directly from plot data

  const rows: PlotData[][] = [];
  const perRow = 12;
  for (let i = 0; i < plots.length; i += perRow) {
    rows.push(plots.slice(i, i + perRow));
  }

  const maskPhone = (phone: string) => "******" + phone.slice(-4);

  return (
    <>
      {/* Banner */}
      <section className="relative bg-primary py-16 text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-primary opacity-90" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-3">
            Select Your <span className="text-accent">Dream Plot</span>
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto mb-4">
            116 Premium DTCP & RERA Approved Plots — Theatre-Style Selection
          </p>
          <p className="text-accent font-serif text-xl italic">"Secure Your Future with Sumangali Plotza"</p>
        </div>
      </section>

      {/* Legend */}
      <section className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {Object.entries(statusConfig).map(([key, cfg]) => (
              <div key={key} className="flex items-center gap-2 text-sm">
                <span className={`w-5 h-5 rounded ${cfg.bg.split(" ")[0]} inline-block`} />
                <span className="text-foreground font-medium">{cfg.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Theatre Grid */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <div className="mx-auto max-w-md h-2 rounded-full bg-gradient-to-r from-transparent via-accent to-transparent mb-2" />
            <p className="text-xs text-muted-foreground uppercase tracking-widest">Main Road Facing</p>
          </div>

          <div className="space-y-2 max-w-5xl mx-auto">
            {rows.map((row, ri) => (
              <div key={ri} className="flex justify-center gap-1.5 md:gap-2">
                {row.map((plot) => {
                  const effStatus = getEffectiveStatus(plot);
                  const cfg = statusConfig[effStatus];
                  const holdTime = getHoldTimeRemaining(plot.id);

                  return (
                    <button
                      key={plot.id}
                      onClick={() => handlePlotClick(plot)}
                      className={cn(
                        "relative w-10 h-10 md:w-12 md:h-12 rounded-md text-[10px] md:text-xs font-bold transition-all duration-200 flex flex-col items-center justify-center cursor-pointer",
                        cfg.bg, cfg.text,
                        "shadow-sm hover:shadow-md hover:scale-110 active:scale-95"
                      )}
                      title={`${plot.plotNo} — ${plot.area} sqft — ${effStatus}`}
                    >
                      <span>{plot.id}</span>
                      {holdTime && (
                        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-foreground/80 text-background text-[6px] px-1 rounded whitespace-nowrap">
                          {holdTime}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 mt-10 text-sm">
            <div className="text-center">
              <span className="text-2xl font-bold text-primary">{plots.filter(p => getEffectiveStatus(p) === "available").length}</span>
              <p className="text-muted-foreground">Available</p>
            </div>
            <div className="text-center">
              <span className="text-2xl font-bold text-sky-500">{plots.filter(p => getEffectiveStatus(p) === "booked").length}</span>
              <p className="text-muted-foreground">Booked</p>
            </div>
            <div className="text-center">
              <span className="text-2xl font-bold text-red-500">{plots.filter(p => getEffectiveStatus(p) === "registered").length}</span>
              <p className="text-muted-foreground">Registered</p>
            </div>
            <div className="text-center">
              <span className="text-2xl font-bold text-orange-400">{holds.filter(r => r.expiresAt > Date.now()).length}</span>
              <p className="text-muted-foreground">On Hold</p>
            </div>
          </div>

          {/* Download Brochure */}
          <div className="text-center mt-10">
            <Button variant="hero" size="lg" onClick={() => window.open("/brochure.pdf", "_blank")}>
              <Download className="mr-2 h-5 w-5" /> Download Brochure
            </Button>
          </div>
        </div>
      </section>

      {/* Available Plot Detail Modal */}
      <Dialog open={!!selectedPlot && !showSiteVisit && !showBookNow} onOpenChange={(open) => !open && setSelectedPlot(null)}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          {selectedPlot && (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl text-primary flex items-center gap-2">
                  {selectedPlot.plotNo}
                  {selectedPlot.corner && <span className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-full">Corner</span>}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                {/* Plot Info Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Length", value: `${selectedPlot.length} ft` },
                    { label: "Breadth", value: `${selectedPlot.breadth} ft` },
                    { label: "Total Area", value: `${selectedPlot.area} sq.ft` },
                    { label: "Facing", value: selectedPlot.facing },
                    { label: "Price/sq.ft", value: `₹${selectedPlot.pricePerSqft.toLocaleString("en-IN")}` },
                    { label: "Total Price", value: `₹${selectedPlot.totalAmount.toLocaleString("en-IN")}` },
                  ].map(item => (
                    <div key={item.label} className="bg-muted/60 rounded-xl p-3 text-center">
                      <p className="text-[11px] text-muted-foreground">{item.label}</p>
                      <p className="font-bold text-foreground">{item.value}</p>
                    </div>
                  ))}
                </div>

                {/* Offer Banner */}
                <OfferBanner compact />

                {/* Quotation Breakdown */}
                <QuotationCard plot={selectedPlot} />

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Button
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    onClick={() => setShowSiteVisit(true)}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" /> Book Site Visit
                  </Button>
                  <Button variant="hero" onClick={() => setShowBookNow(true)}>
                    <CreditCard className="mr-2 h-4 w-4" /> Book Now
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Booked / Reserved / Registered Plot Status Popup */}
      <Dialog open={!!showStatusPopup} onOpenChange={(open) => !open && setShowStatusPopup(null)}>
        <DialogContent className="max-w-md">
          {showStatusPopup && (() => {
            const effStatus = getEffectiveStatus(showStatusPopup);
            const cfg = statusConfig[effStatus];
            const holdData = getHoldData(showStatusPopup.id);
            const holdTime = getHoldTimeRemaining(showStatusPopup.id);

            // For booked/registered we show placeholder data
            const customerName = holdData?.customerName || "Customer";
            const customerPhone = holdData?.customerPhone || "0000000000";

            return (
              <>
                <DialogHeader>
                  <DialogTitle className="font-serif text-2xl text-primary flex items-center gap-3">
                    {showStatusPopup.plotNo}
                    <span className={`${cfg.bg.split(" ")[0]} ${cfg.text} px-3 py-1 rounded-full text-xs font-semibold`}>
                      {cfg.label}
                    </span>
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  {/* Customer Card */}
                  <div className="bg-muted/40 rounded-xl p-5 space-y-3">
                    <h4 className="font-semibold text-sm text-primary flex items-center gap-2">
                      <User className="h-4 w-4" /> Customer Details
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-[11px] text-muted-foreground">Customer Name</p>
                        <p className="font-semibold text-foreground">{customerName}</p>
                      </div>
                      <div>
                        <p className="text-[11px] text-muted-foreground">Phone</p>
                        <p className="font-semibold text-foreground flex items-center gap-1">
                          <Phone className="h-3 w-3" /> {maskPhone(customerPhone)}
                        </p>
                      </div>
                    </div>
                    {holdTime && (
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 text-center">
                        <p className="text-xs text-orange-600 font-medium">Hold Time Remaining</p>
                        <p className="text-lg font-bold text-orange-500">{holdTime}</p>
                      </div>
                    )}
                  </div>

                  {/* Plot Info */}
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Plot Number", value: showStatusPopup.plotNo },
                      { label: "Plot Size", value: `${showStatusPopup.area} sq.ft` },
                      { label: "Facing", value: showStatusPopup.facing },
                      { label: "Project", value: "Sumangali Plotza" },
                    ].map(item => (
                      <div key={item.label} className="bg-muted/60 rounded-xl p-3 text-center">
                        <p className="text-[11px] text-muted-foreground">{item.label}</p>
                        <p className="font-bold text-foreground">{item.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Quotation */}
                  <QuotationCard plot={showStatusPopup} />
                </div>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>

      {/* Site Visit Modal */}
      <Dialog open={showSiteVisit} onOpenChange={(open) => { if (!open) setShowSiteVisit(false); }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl text-primary">
              Book Site Visit — {selectedPlot?.plotNo}
            </DialogTitle>
          </DialogHeader>
          <SiteVisitForm
            plotNo={selectedPlot?.plotNo || ""}
            onSuccess={() => {
              setShowSiteVisit(false);
              setSelectedPlot(null);
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Book Now Modal */}
      <Dialog open={showBookNow} onOpenChange={(open) => { if (!open) setShowBookNow(false); }}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl text-primary">
              Book Now — {selectedPlot?.plotNo}
            </DialogTitle>
          </DialogHeader>
          {selectedPlot && (
            <BookNowForm
              plot={selectedPlot}
              onSuccess={(name, phone) => {
                const newHold: HoldData = {
                  plotId: selectedPlot.id,
                  expiresAt: Date.now() + HOLD_DURATION,
                  customerName: name,
                  customerPhone: phone,
                };
                const updated = [...getHolds().filter(h => h.plotId !== selectedPlot.id), newHold];
                saveHolds(updated);
                setHolds(updated);
                setShowBookNow(false);
                setSelectedPlot(null);
                toast({
                  title: "🟠 Plot On Hold (2 Days)",
                  description: "Your plot is held for 48 hours. Our team will verify your payment.",
                });
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

/* ---- Quotation Card ---- */
const QuotationCard = ({ plot }: { plot: PlotData }) => {
  const total = plot.totalAmount;
  const stamp = Math.round(total * 0.07);
  const online = Math.round(total * 0.02);
  const docFee = 20000;
  const estimated = total + stamp + online + docFee;

  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <div className="bg-primary/10 px-4 py-2">
        <h4 className="font-semibold text-sm text-primary flex items-center gap-2">
          <IndianRupee className="h-4 w-4" /> Quotation Details
        </h4>
      </div>
      <div className="p-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Plot Number</span>
          <span className="font-semibold">{plot.plotNo}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Price Per Sq.ft</span>
          <span className="font-semibold">₹1,999</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Total Plot Size</span>
          <span className="font-semibold">{plot.area} sq.ft</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Land Amount</span>
          <span className="font-semibold">₹{total.toLocaleString("en-IN")}</span>
        </div>
        <div className="border-t border-border pt-2 mt-2">
          <p className="text-xs text-muted-foreground font-semibold mb-1">Registration Charges (Approx.)</p>
          <div className="flex justify-between"><span className="text-muted-foreground">Stamp Paper 7%</span><span>₹{stamp.toLocaleString("en-IN")}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Online Fees 2%</span><span>₹{online.toLocaleString("en-IN")}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Advocate & Document</span><span>₹20,000</span></div>
        </div>
        <div className="border-t-2 border-accent pt-2 flex justify-between font-bold text-primary">
          <span>Estimated Total</span>
          <span>₹{estimated.toLocaleString("en-IN")}</span>
        </div>
      </div>
    </div>
  );
};

/* ---- Site Visit Form ---- */
interface SiteVisitFormProps {
  plotNo: string;
  onSuccess: () => void;
}

const SiteVisitForm = ({ plotNo, onSuccess }: SiteVisitFormProps) => {
  const { toast } = useToast();
  const [date, setDate] = useState<Date>();
  const [timeSlot, setTimeSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const slots = ["Morning (9AM–12PM)", "Afternoon (12PM–3PM)", "Evening (3PM–6PM)"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || phone.length < 10 || !date || !timeSlot) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    try {
      const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
      const payload = {
        plotNumber: plotNo, name: name.trim(), phone: phone.trim(),
        date: format(date, "dd/MM/yyyy"), day: dayName, time: timeSlot,
      };
      await fetch(SITE_VISIT_SHEET_URL, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload), mode: "no-cors",
      });
      setSuccess(true);
    } catch {
      toast({ title: "Submission failed. Please try again.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-6 space-y-4">
        <CheckCircle className="h-12 w-12 text-emerald-500 mx-auto" />
        <h3 className="font-serif text-lg font-bold text-primary">Your Data Submitted Successfully.</h3>
        <p className="text-muted-foreground">Our Sales Team Will Contact You Shortly</p>
        <OfferBanner compact />
        <Button variant="outline" onClick={onSuccess}>Close</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1.5">Plot Number</label>
        <Input value={plotNo} disabled className="bg-muted/50" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1.5">Name *</label>
        <Input value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" required />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1.5">Phone Number *</label>
        <Input type="tel" value={phone} onChange={e => setPhone(e.target.value.replace(/[^0-9]/g, ""))} placeholder="10-digit number" maxLength={10} inputMode="numeric" required />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1.5">Select Date *</label>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}>
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date ? (<>{format(date, "PPP")} <span className="ml-1 text-accent font-semibold">({date.toLocaleDateString("en-US", { weekday: "long" })})</span></>) : "Pick a date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar mode="single" selected={date} onSelect={setDate} disabled={(d) => d < new Date()} initialFocus className="p-3 pointer-events-auto" />
          </PopoverContent>
        </Popover>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1.5">Time Slot *</label>
        <div className="grid grid-cols-3 gap-2">
          {slots.map(slot => (
            <button key={slot} type="button" onClick={() => setTimeSlot(slot)}
              className={cn("p-2 rounded-lg border text-xs font-medium transition-all",
                timeSlot === slot ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:border-primary/50"
              )}>
              <Clock className="h-3 w-3 mx-auto mb-1" />{slot.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>
      <Button type="submit" variant="hero" className="w-full" disabled={submitting}>
        {submitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : "Confirm Site Visit"}
      </Button>
    </form>
  );
};

/* ---- Book Now Form ---- */
interface BookNowFormProps {
  plot: PlotData;
  onSuccess: (name: string, phone: string) => void;
}

const BookNowForm = ({ plot, onSuccess }: BookNowFormProps) => {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [paidAmount, setPaidAmount] = useState("");

  const totalAmount = plot.totalAmount;
  const paidNum = parseInt(paidAmount) || 0;
  const remainingAmount = Math.max(0, ONLINE_ADVANCE - paidNum);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setScreenshot(file);
      const reader = new FileReader();
      reader.onloadend = () => setScreenshotPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const loadImageAsBase64 = (): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0);
        resolve(canvas.toDataURL("image/jpeg"));
      };
      img.onerror = () => resolve("");
      img.src = companyLogo;
    });
  };

  const generateReceipt = async () => {
    const doc = new jsPDF();
    const now = new Date();

    // Try to add logo
    const logoData = await loadImageAsBase64();
    if (logoData) {
      doc.addImage(logoData, "JPEG", 75, 8, 60, 30);
    }

    // Company Name
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0, 77, 36);
    doc.text("SATHYA ELITE PROPERTIES", 105, 45, { align: "center" });
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 100, 100);
    doc.text("Your Property Our Priority", 105, 51, { align: "center" });
    doc.text("ISO 9001:2015 | RERA No: TN/AGENT/0203/2025", 105, 56, { align: "center" });

    // Divider
    doc.setDrawColor(212, 175, 55);
    doc.setLineWidth(1);
    doc.line(20, 60, 190, 60);

    // Title
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0, 77, 36);
    doc.text("PAYMENT RECEIPT", 105, 70, { align: "center" });

    // Receipt Details
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);
    let y = 82;
    const addRow = (label: string, value: string) => {
      doc.setFont("helvetica", "bold");
      doc.text(label, 25, y);
      doc.setFont("helvetica", "normal");
      doc.text(`: ${value}`, 90, y);
      y += 9;
    };

    addRow("Customer Name", name.trim());
    addRow("Phone Number", phone.trim());
    addRow("Plot Number", plot.plotNo);
    addRow("Project Name", "Sumangali Plotza Phase 1");
    addRow("Payment Date", format(now, "dd/MM/yyyy"));
    addRow("Total Amount", `Rs. ${totalAmount.toLocaleString("en-IN")}`);
    addRow("Booking Type", "Online");
    addRow("Advance Amount", `Rs. ${ONLINE_ADVANCE.toLocaleString("en-IN")}`);
    addRow("Amount Paid", `Rs. ${paidNum.toLocaleString("en-IN")}`);
    addRow("Remaining Balance", `Rs. ${remainingAmount.toLocaleString("en-IN")}`);

    // Offer box in PDF
    y += 5;
    doc.setFillColor(255, 248, 220);
    doc.setDrawColor(212, 175, 55);
    doc.setLineWidth(0.5);
    doc.roundedRect(25, y, 160, 22, 3, 3, "FD");
    doc.setTextColor(180, 130, 0);
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text("SPECIAL BOOKING OFFER", 105, y + 7, { align: "center" });
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text("Online Booking: Min Advance Rs. 25,000  |  Direct Office: Min Advance Rs. 1,00,000", 105, y + 14, { align: "center" });
    y += 22;

    // Status bar
    y += 5;
    doc.setFillColor(255, 165, 0);
    doc.roundedRect(25, y, 160, 14, 3, 3, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("Payment Status: Under Verification", 105, y + 9, { align: "center" });

    // Footer
    y += 28;
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text("This is a system-generated receipt. Payment is subject to verification.", 105, y, { align: "center" });
    doc.text("Sathya Elite Properties Pvt Ltd | Contact: +91 XXXXXXXXXX", 105, y + 5, { align: "center" });

    doc.save(`Receipt_${plot.plotNo}_${format(now, "ddMMyyyy")}.pdf`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || phone.length < 10) {
      toast({ title: "Please fill Name and Phone", variant: "destructive" });
      return;
    }
    if (!screenshot) {
      toast({ title: "Please upload payment screenshot", variant: "destructive" });
      return;
    }
    if (!paidAmount || paidNum <= 0) {
      toast({ title: "Please enter paid amount", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    await generateReceipt();
    await new Promise(r => setTimeout(r, 500));
    setSubmitting(false);
    onSuccess(name.trim(), phone.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Offer Banner */}
      <OfferBanner compact />

      {/* Payment Info */}
      <div className="bg-muted/50 rounded-xl p-4 text-center space-y-2">
        <p className="text-sm font-medium text-foreground">Online Booking — Minimum Advance</p>
        <p className="text-3xl font-bold text-accent">₹{ONLINE_ADVANCE.toLocaleString("en-IN")}</p>
        <p className="text-xs text-muted-foreground">{plot.plotNo} — {plot.area} sq.ft | Total: ₹{totalAmount.toLocaleString("en-IN")}</p>
      </div>

      {/* QR Code */}
      <div className="text-center space-y-2">
        <p className="text-sm font-semibold text-foreground">Scan QR to Pay via UPI</p>
        <img src={paymentQR} alt="UPI QR Code" className="w-48 h-48 mx-auto rounded-xl border-2 border-accent/30 object-contain bg-white p-2" />
        <p className="text-xs text-muted-foreground">After payment, upload screenshot below</p>
      </div>

      {/* Name */}
      <div>
        <label className="block text-sm font-medium mb-1.5">Your Name *</label>
        <Input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" required />
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-medium mb-1.5">Phone Number *</label>
        <Input type="tel" value={phone} onChange={e => setPhone(e.target.value.replace(/[^0-9]/g, ""))} placeholder="10-digit number" maxLength={10} inputMode="numeric" required />
      </div>

      {/* Screenshot Upload */}
      <div>
        <label className="block text-sm font-medium mb-1.5">Payment Screenshot * (Required)</label>
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-xl p-4 cursor-pointer hover:border-accent/50 transition-colors bg-muted/30">
          <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
          {screenshotPreview ? (
            <img src={screenshotPreview} alt="Payment screenshot" className="max-h-40 rounded-lg object-contain" />
          ) : (
            <>
              <Upload className="h-8 w-8 text-muted-foreground mb-2" />
              <span className="text-sm text-muted-foreground">Tap to upload screenshot</span>
            </>
          )}
        </label>
      </div>

      {/* Paid Amount */}
      <div>
        <label className="block text-sm font-medium mb-1.5">Amount Paid *</label>
        <Input type="text" value={paidAmount} onChange={e => setPaidAmount(e.target.value.replace(/[^0-9]/g, ""))} placeholder="Enter paid amount" inputMode="numeric" required />
      </div>

      {/* Payment Summary */}
      {paidNum > 0 && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-2">
          <h4 className="text-sm font-semibold text-emerald-700">Payment Summary</h4>
          <div className="flex justify-between text-sm"><span className="text-muted-foreground">Booking Type</span><span className="font-semibold text-accent">Online</span></div>
          <div className="flex justify-between text-sm"><span className="text-muted-foreground">Advance Amount</span><span className="font-semibold">₹{ONLINE_ADVANCE.toLocaleString("en-IN")}</span></div>
          <div className="flex justify-between text-sm"><span className="text-muted-foreground">Paid Amount</span><span className="font-semibold text-emerald-600">₹{paidNum.toLocaleString("en-IN")}</span></div>
          <div className="flex justify-between text-sm border-t border-emerald-200 pt-2"><span className="font-semibold text-foreground">Remaining Amount</span><span className="font-bold text-red-500">₹{remainingAmount.toLocaleString("en-IN")}</span></div>
        </div>
      )}

      <Button type="submit" variant="hero" className="w-full" disabled={submitting}>
        {submitting ? (
          <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...</>
        ) : (
          <><FileText className="mr-2 h-4 w-4" /> Submit & Download Receipt</>
        )}
      </Button>

      <p className="text-[10px] text-muted-foreground text-center">
        After submission, your plot will be held for 48 hours while we verify payment. A downloadable receipt will be generated automatically.
      </p>
    </form>
  );
};

export default ProjectsPage;
