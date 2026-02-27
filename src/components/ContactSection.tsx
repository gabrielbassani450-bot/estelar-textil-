import { MapPin, Phone, Mail, Instagram } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ContactSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="contato" className="py-24 md:py-36 bg-background">
      <div
        ref={ref}
        className={`mx-auto max-w-[1400px] px-6 md:px-12 ${
          isVisible ? "animate-fade-up" : "opacity-0"
        }`}
      >
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Left */}
          <div>
            <p className="text-[11px] font-body font-medium uppercase tracking-editorial text-muted-foreground mb-6">
              Contato
            </p>
            <h2 className="text-4xl md:text-5xl font-display font-light text-foreground leading-tight mb-8">
              Fale Conosco
            </h2>
            <p className="text-muted-foreground font-body text-[15px] leading-relaxed mb-10">
              Entre em contato para conhecer nossos produtos, solicitar orçamentos personalizados ou agendar uma visita.
            </p>
            <a
              href="https://wa.link/ghngbe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-foreground px-10 py-4 text-[11px] font-body font-medium uppercase tracking-editorial text-background hover:bg-foreground/85 transition-all duration-300"
            >
              Falar no WhatsApp
            </a>
          </div>

          {/* Right */}
          <div className="space-y-8 font-body">
            <div className="flex items-start gap-5 pb-8 border-b border-border">
              <MapPin className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0" strokeWidth={1.5} />
              <div className="text-[14px]">
                <p className="font-medium text-foreground mb-1 uppercase tracking-wide-custom text-[11px]">Endereço</p>
                <p className="text-muted-foreground">
                  Rua Vereador Mário Baganini, 225<br />
                  Santa Clara — Encantado/RS<br />
                  CEP: 95960-000
                </p>
              </div>
            </div>
            <div className="flex items-start gap-5 pb-8 border-b border-border">
              <Phone className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0" strokeWidth={1.5} />
              <div className="text-[14px]">
                <p className="font-medium text-foreground mb-1 uppercase tracking-wide-custom text-[11px]">Telefone</p>
                <p className="text-muted-foreground">(51) 99618-0861</p>
              </div>
            </div>
            <div className="flex items-start gap-5 pb-8 border-b border-border">
              <Mail className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0" strokeWidth={1.5} />
              <div className="text-[14px]">
                <p className="font-medium text-foreground mb-1 uppercase tracking-wide-custom text-[11px]">Email</p>
                <p className="text-muted-foreground">vendasestelar1@gmail.com</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <Instagram className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0" strokeWidth={1.5} />
              <div className="text-[14px]">
                <p className="font-medium text-foreground mb-1 uppercase tracking-wide-custom text-[11px]">Instagram</p>
                <a
                  href="https://instagram.com/estelartex"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  @estelartex
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
