import { useEffect } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, MessageCircle, Phone, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackWhatsAppClick, trackCallClick } from "@/lib/tracking";

const WHATSAPP_NUMBER = "919345298561";
const CALL_NUMBER = "044-47649464";

const ThankYou = () => {
  useEffect(() => {
    document.title = "Thank You | Sumangali Plotza – DTCP Plots in Redhills";
    // Push a pageview-style event so GTM can use it as a conversion trigger too.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).dataLayer = (window as any).dataLayer || [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).dataLayer.push({ event: "thank_you_page_view" });
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-4 py-16">
      <div className="max-w-xl w-full text-center bg-card border border-border rounded-2xl shadow-elevated p-8 md:p-12 form-success">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-primary" />
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3">
          Thank You!
        </h1>
        <p className="text-muted-foreground mb-2">
          Your enquiry has been received successfully.
        </p>
        <p className="text-muted-foreground mb-8">
          Our team will contact you shortly with details about our DTCP &amp; RERA approved
          plots in Redhills, Chennai.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("thank_you_page")}
            className="whatsapp-btn inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-md px-5 py-3"
          >
            <MessageCircle className="h-5 w-5" />
            Chat on WhatsApp
          </a>
          <a
            href={`tel:${CALL_NUMBER}`}
            onClick={() => trackCallClick("thank_you_page")}
            className="call-btn inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground hover:opacity-90 font-semibold rounded-md px-5 py-3"
          >
            <Phone className="h-5 w-5" />
            Call Us
          </a>
        </div>

        <div className="mt-8">
          <Button asChild variant="outline">
            <Link to="/">
              <Home className="mr-2 h-4 w-4" /> Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
};

export default ThankYou;
