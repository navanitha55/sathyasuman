import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Home, User, Phone, MapPin, UserCheck, CheckCircle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/logo.jpg";

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby6ihmeIGUSXt9CGod-Gm1Hh3lFsj2OJd2U5BE3qXkN-G8F3-Tc2fd5IWSEucd8-HZb/exec";

interface LeadCapturePopupProps {
  onAccessGranted: () => void;
}

const LeadCapturePopup = ({ onAccessGranted }: LeadCapturePopupProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    reference: "",
    location: "",
  });
  const { toast } = useToast();

  useEffect(() => {
    const hasAccess = localStorage.getItem("sumangali_plotza_access");
    if (!hasAccess) {
      // Show popup after 12 seconds
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 12000);
      return () => clearTimeout(timer);
    } else {
      onAccessGranted();
    }
  }, [onAccessGranted]);

  const handleNumberInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setFormData((prev) => ({ ...prev, number: val }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast({ title: "Name is required", variant: "destructive" });
      return false;
    }
    if (!formData.number.trim() || formData.number.length < 10) {
      toast({ title: "Valid 10-digit number required", variant: "destructive" });
      return false;
    }
    if (!formData.reference.trim()) {
      toast({ title: "Reference is required", variant: "destructive" });
      return false;
    }
    if (!formData.location.trim()) {
      toast({ title: "Location is required", variant: "destructive" });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const payload = {
        name: formData.name.trim(),
        number: formData.number.trim(),
        reference: formData.reference.trim(),
        location: formData.location.trim(),
        email: "",
        message: "Lead Capture - Website Registration",
      };

      const res = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (result.status === "success") {
        localStorage.setItem("sumangali_plotza_access", "true");
        localStorage.setItem("sumangali_plotza_user", JSON.stringify(formData));
        toast({
          title: "Welcome to Sumangali Plotza! 🏡",
          description: "You now have full access to explore our premium plots.",
        });
        setIsOpen(false);
        onAccessGranted();
      } else {
        throw new Error("Failed");
      }
    } catch {
      // Still grant access even if Google Sheet fails
      localStorage.setItem("sumangali_plotza_access", "true");
      localStorage.setItem("sumangali_plotza_user", JSON.stringify(formData));
      toast({
        title: "Welcome to Sumangali Plotza! 🏡",
        description: "You now have full access to explore our premium plots.",
      });
      setIsOpen(false);
      onAccessGranted();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent
        className="sm:max-w-md border-none shadow-2xl p-0 overflow-hidden [&>button]:hidden"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-primary via-primary to-secondary p-6 text-center">
          <img
            src={logo}
            alt="Sathya Elite Properties"
            className="w-20 h-20 rounded-2xl mx-auto mb-4 object-contain bg-white/90 p-1"
          />
          <DialogHeader className="space-y-2">
            <DialogTitle className="text-2xl font-serif text-primary-foreground">
              Welcome to Sumangali Plotza
            </DialogTitle>
            <DialogDescription className="text-primary-foreground/80 text-base">
              Register to explore DTCP & RERA approved premium plots
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              Full Name *
            </label>
            <Input
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="h-12 border-2 focus:border-primary"
              required
              maxLength={100}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              Mobile Number *
            </label>
            <Input
              type="tel"
              placeholder="10-digit mobile number"
              value={formData.number}
              onChange={handleNumberInput}
              className="h-12 border-2 focus:border-primary"
              maxLength={10}
              required
              inputMode="numeric"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-primary" />
              Reference *
            </label>
            <Input
              placeholder="How did you hear about us?"
              value={formData.reference}
              onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
              className="h-12 border-2 focus:border-primary"
              required
              maxLength={100}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              Location *
            </label>
            <Input
              placeholder="Your current location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="h-12 border-2 focus:border-primary"
              required
              maxLength={100}
            />
          </div>

          <Button
            type="submit"
            variant="hero"
            className="w-full h-14 text-lg font-semibold"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <CheckCircle className="mr-2 h-5 w-5" />
                Access Website
              </>
            )}
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            By registering, you agree to receive property updates via WhatsApp, SMS & Email.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default LeadCapturePopup;
