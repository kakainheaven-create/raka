import { MessageCircle, Phone } from "lucide-react";
import { WHATSAPP_LINK, TEL_LINK } from "@/lib/site-data";

export default function FloatingActions() {
  return (
    <div
      data-testid="floating-actions"
      className="fixed bottom-5 right-5 z-40 flex flex-col gap-3"
    >
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="floating-whatsapp-btn"
        aria-label="WhatsApp"
        className="group relative h-14 w-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-xl transition-all hover:scale-110"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping" />
        <MessageCircle className="h-6 w-6 relative" />
      </a>
      <a
        href={TEL_LINK}
        data-testid="floating-call-btn"
        aria-label="Call"
        className="h-14 w-14 rounded-full bg-[#FF6B1A] hover:bg-[#e95e12] text-white flex items-center justify-center shadow-xl transition-all hover:scale-110"
      >
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}
