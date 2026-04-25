import { MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { trackWhatsAppClick } from "@/lib/tracking";

const WHATSAPP_NUMBER = "919345298561";
const WHATSAPP_MESSAGE = "Hi, I'm interested in your DTCP plots in Redhills, Janapanchatram. Please share details.";

const FloatingWhatsApp = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(true), 3000);
    const hideTimer = setTimeout(() => setShowTooltip(false), 8000);
    return () => { clearTimeout(timer); clearTimeout(hideTimer); };
  }, []);

  const handleClick = () => {
    trackWhatsAppClick("floating_button");
  };

  return (
    <div className="fixed bottom-24 md:bottom-8 right-4 z-50 flex items-end gap-3">
      {/* Tooltip */}
      {showTooltip && (
        <div className="bg-card text-foreground shadow-elevated rounded-xl px-4 py-3 max-w-[200px] animate-fade-in border border-border">
          <p className="text-sm font-medium">💬 Get plot details instantly!</p>
          <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-card border-r border-b border-border rotate-[-45deg]" />
        </div>
      )}

      {/* Button */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className="whatsapp-btn w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.5)] hover:shadow-[0_4px_30px_rgba(37,211,102,0.7)] transition-all duration-300 hover:scale-110 animate-bounce"
        aria-label="Chat on WhatsApp"
        id="floating-whatsapp-button"
      >
        <MessageCircle className="h-8 w-8 text-white" />
      </a>
    </div>
  );
};

export default FloatingWhatsApp;
