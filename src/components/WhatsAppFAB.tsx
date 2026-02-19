import { MessageCircle } from "lucide-react";

const WhatsAppFAB = () => (
  <a
    href="https://wa.me/5511991597929"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 animate-pulse-glow group"
    aria-label="Fale Conosco pelo WhatsApp"
  >
    <MessageCircle className="text-card" size={28} fill="currentColor" />
    <span className="absolute right-full mr-3 bg-card text-foreground text-xs font-medium px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
      Fale Conosco
    </span>
  </a>
);

export default WhatsAppFAB;
