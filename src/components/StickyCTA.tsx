import { Phone, MessageCircle } from "lucide-react";
import { trackCallClick, trackWhatsAppClick } from "@/lib/tracking";

const WHATSAPP_NUMBER = "919345298561";
const CALL_NUMBER = "044-47649464";
const WHATSAPP_MESSAGE = "Hi, I'm interested in your DTCP plots in Redhills, Janapanchatram. Please share details.";

const StickyCTA = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-secondary/95 backdrop-blur-lg border-t border-secondary-foreground/10 py-3 px-4 z-50 md:hidden">
      <div className="container mx-auto">
        <div className="flex items-center gap-3">
          <a
            href={`tel:${CALL_NUMBER}`}
            onClick={() => trackCallClick("sticky_cta")}
            id="cta-call-button"
            className="call-btn flex-1 inline-flex items-center justify-center gap-2 h-10 rounded-md border border-input bg-background text-foreground text-sm font-medium hover:bg-accent transition-colors"
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("sticky_cta")}
            id="cta-whatsapp-button"
            className="whatsapp-btn flex-[2] inline-flex items-center justify-center gap-2 h-12 rounded-md bg-green-500 hover:bg-green-600 text-white font-bold text-base transition-colors"
          >
            <MessageCircle className="h-5 w-5" />
            📲 WhatsApp Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default StickyCTA;
