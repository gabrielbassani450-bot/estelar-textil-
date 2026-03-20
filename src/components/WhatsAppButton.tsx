import React from "react";
import { MessageCircle } from "lucide-react";

const WhatsAppButton = React.forwardRef<HTMLAnchorElement>((_, ref) => (
  <a
    ref={ref}
    href="https://wa.me/555196180861"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Falar no WhatsApp"
    className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#25D366] shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_28px_rgba(37,211,102,0.5)] animate-fade-in"
    style={{ animationDelay: "1s" }}
  >
    <MessageCircle className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
  </a>
));

WhatsAppButton.displayName = "WhatsAppButton";

export default WhatsAppButton;
