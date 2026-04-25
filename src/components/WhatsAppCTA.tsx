import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackWhatsAppClick } from "@/lib/tracking";

const WHATSAPP_NUMBER = "919345298561";
const WHATSAPP_MESSAGE = "Hi, I'm interested in your DTCP plots in Redhills, Janapanchatram. Please share details.";

interface WhatsAppCTAProps {
  text?: string;
  variant?: "section" | "inline" | "compact";
  className?: string;
}

const WhatsAppCTA = ({ text = "📲 WhatsApp Now for Price & Location", variant = "section", className = "" }: WhatsAppCTAProps) => {
  const handleClick = () => {
    trackWhatsAppClick("section_cta");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`, "_blank");
  };

  if (variant === "compact") {
    return (
      <Button
        onClick={handleClick}
        className={`bg-green-600 hover:bg-green-700 text-white font-bold ${className}`}
        size="lg"
      >
        <MessageCircle className="mr-2 h-5 w-5" /> {text}
      </Button>
    );
  }

  if (variant === "inline") {
    return (
      <div className={`py-6 px-4 ${className}`}>
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            onClick={handleClick}
            size="xl"
            className="bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg hover:shadow-xl w-full sm:w-auto animate-pulse hover:animate-none"
          >
            <MessageCircle className="mr-2 h-6 w-6" /> {text}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-green-600/10 border-y border-green-600/20 py-6 px-4 ${className}`}>
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
        <span className="text-foreground font-semibold text-lg">💬 Get Instant Details on WhatsApp</span>
        <Button
          onClick={handleClick}
          size="lg"
          className="bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg hover:shadow-xl"
        >
          <MessageCircle className="mr-2 h-5 w-5" /> {text}
        </Button>
      </div>
    </div>
  );
};

export default WhatsAppCTA;
