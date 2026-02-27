import { MapPin, Phone, Mail, Instagram } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ContactSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="contato" className="py-24 md:py-32 bg-card">
      <div ref={ref} className={`container mx-auto px-4 ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground font-body mb-3">
            Fale Conosco
          </p>
          <h2 className="text-3xl md:text-4xl font-display text-foreground">
            Entre em Contato
          </h2>
        </div>

        <div className="max-w-2xl mx-auto space-y-8">
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="flex items-start gap-4 rounded-2xl bg-background p-6 border border-border">
              <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div className="font-body text-sm">
                <p className="font-medium text-foreground mb-1">Endereço</p>
                <p className="text-muted-foreground">
                  Rua Vereador Mário Baganini, 225<br />
                  Santa Clara — Encantado/RS<br />
                  CEP: 95960-000
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl bg-background p-6 border border-border">
              <Phone className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div className="font-body text-sm">
                <p className="font-medium text-foreground mb-1">Telefone</p>
                <p className="text-muted-foreground">(51) 99618-0861</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl bg-background p-6 border border-border">
              <Mail className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div className="font-body text-sm">
                <p className="font-medium text-foreground mb-1">Email</p>
                <p className="text-muted-foreground">vendasestelar1@gmail.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl bg-background p-6 border border-border">
              <Instagram className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div className="font-body text-sm">
                <p className="font-medium text-foreground mb-1">Instagram</p>
                <a
                  href="https://instagram.com/estelartex"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  @estelartex
                </a>
              </div>
            </div>
          </div>

          <div className="text-center pt-4">
            <a
              href="https://wa.link/ghngbe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-10 py-4 text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
