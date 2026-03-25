import { MapPin, Phone, Mail, Instagram, Factory } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ContactSection = () => {
  const { ref: leftRef, isVisible: leftVisible } = useScrollReveal();
  const { ref: rightRef, isVisible: rightVisible } = useScrollReveal({ delay: 150 });

  return (
    <section id="contato" className="relative py-20 sm:py-28 md:py-36 bg-background bg-texture-light bg-lines bg-diamond-light overflow-hidden">
      {/* Decorative organic shapes */}
      <div className="organic-shape bg-foreground w-[250px] h-[250px] top-20 -right-16 animate-[floatSlow_30s_ease-in-out_infinite]" style={{ position: 'absolute' }} />
      <div className="organic-shape bg-foreground w-[180px] h-[180px] bottom-20 left-[5%] animate-[driftRight_25s_ease-in-out_infinite]" style={{ position: 'absolute' }} />
      {/* Concentric rings */}
      <div className="bg-rings hidden md:block" style={{ position: 'absolute', bottom: '-100px', left: '-150px' }} />
      {/* Gradient orb */}
      <div className="gradient-orb w-[450px] h-[450px] top-10 left-1/3 animate-[pulseSubtle_14s_ease-in-out_infinite]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 md:px-12">
        <div className="grid md:grid-cols-2 gap-10 sm:gap-16 md:gap-24">
          {/* Left */}
          <div
            ref={leftRef}
            className={`transition-all duration-700 ${leftVisible ? "animate-fade-up" : "opacity-0"}`}
          >
            <p className="text-[14px] sm:text-[12px] md:text-[14px] font-body font-medium uppercase tracking-editorial text-muted-foreground mb-4 sm:mb-6 dot-accent">
              Contato
            </p>
            <h2 className="text-[2rem] sm:text-4xl md:text-5xl font-display font-light text-foreground leading-tight mb-6 sm:mb-8 title-accent">
              Fale Conosco
            </h2>
            <p className="text-muted-foreground font-body text-base sm:text-[16px] md:text-[18px] leading-relaxed mb-8 sm:mb-10">
              Entre em contato para conhecer nossos produtos, solicitar orçamentos personalizados ou agendar uma visita.
            </p>
            <a
              href="https://wa.me/555196180861"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow inline-flex items-center justify-center bg-foreground px-8 sm:px-10 py-4 text-[13px] sm:text-[12px] md:text-[14px] font-body font-medium uppercase tracking-editorial text-background hover:bg-foreground/85 transition-all duration-300 w-full sm:w-auto"
            >
              Falar no WhatsApp
            </a>
          </div>

          {/* Right */}
          <div
            ref={rightRef}
            className={`space-y-6 sm:space-y-8 font-body transition-all duration-700 ${rightVisible ? "animate-fade-up" : "opacity-0"}`}
          >
            <div className="flex items-start gap-4 sm:gap-5 pb-6 sm:pb-8 border-b border-border group hover:pl-1 transition-all duration-300">
              <Factory className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0 group-hover:text-foreground/70 transition-colors" strokeWidth={1.5} />
              <div className="text-base sm:text-[15px] md:text-[17px]">
                <p className="font-medium text-foreground mb-1 uppercase tracking-wide-custom text-[14px] sm:text-[12px] md:text-[14px]">Indústria Brasileira</p>
                <p className="text-muted-foreground">
                  Produção 100% nacional com qualidade,<br />
                  tecnologia e compromisso sustentável.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 sm:gap-5 pb-6 sm:pb-8 border-b border-border group hover:pl-1 transition-all duration-300">
              <MapPin className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0 group-hover:text-foreground/70 transition-colors" strokeWidth={1.5} />
              <div className="text-base sm:text-[15px] md:text-[17px]">
                <p className="font-medium text-foreground mb-1 uppercase tracking-wide-custom text-[14px] sm:text-[12px] md:text-[14px]">Endereço</p>
                <p className="text-muted-foreground">
                  Rua Vereador Mário Baganini, 225<br />
                  Santa Clara — Encantado/RS<br />
                  CEP: 95960-000
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 sm:gap-5 pb-6 sm:pb-8 border-b border-border group hover:pl-1 transition-all duration-300">
              <Phone className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0 group-hover:text-foreground/70 transition-colors" strokeWidth={1.5} />
              <div className="text-base sm:text-[15px] md:text-[17px]">
                <p className="font-medium text-foreground mb-1 uppercase tracking-wide-custom text-[14px] sm:text-[12px] md:text-[14px]">Telefone</p>
                <p className="text-muted-foreground">(51) 99618-0861</p>
              </div>
            </div>
            <div className="flex items-start gap-4 sm:gap-5 pb-6 sm:pb-8 border-b border-border group hover:pl-1 transition-all duration-300">
              <Mail className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0 group-hover:text-foreground/70 transition-colors" strokeWidth={1.5} />
              <div className="text-base sm:text-[15px] md:text-[17px]">
                <p className="font-medium text-foreground mb-1 uppercase tracking-wide-custom text-[14px] sm:text-[12px] md:text-[14px]">Email</p>
                <p className="text-muted-foreground">vendasestelar1@gmail.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4 sm:gap-5 group hover:pl-1 transition-all duration-300">
              <Instagram className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0 group-hover:text-foreground/70 transition-colors" strokeWidth={1.5} />
              <div className="text-base sm:text-[15px] md:text-[17px]">
                <p className="font-medium text-foreground mb-1 uppercase tracking-wide-custom text-[14px] sm:text-[12px] md:text-[14px]">Instagram</p>
                <a
                  href="https://www.instagram.com/estelartextil/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  @estelartextil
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
