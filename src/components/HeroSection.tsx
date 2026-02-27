import heroBed from "@/assets/hero-bed.jpg";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
    {/* Organic shapes */}
    <div className="absolute top-20 left-0 w-64 h-64 rounded-full bg-accent/40 blur-3xl -translate-x-1/2" />
    <div className="absolute bottom-20 right-0 w-80 h-80 rounded-full bg-secondary/50 blur-3xl translate-x-1/3" />
    <div className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full bg-warm-blush/30 blur-2xl" />

    <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
      <div className="space-y-8 opacity-0 animate-fade-in">
        <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground font-body">
          Decorando seu lar
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display leading-tight text-foreground text-balance">
          Conforto e qualidade que transformam seu lar
        </h1>
        <p className="text-lg text-muted-foreground max-w-md leading-relaxed font-body">
          Referência em fibra de poliéster siliconada. Travesseiros, almofadas, mantas e fibra com alta performance e durabilidade.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#contato"
            className="inline-flex items-center rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
          >
            Solicitar Orçamento
          </a>
          <a
            href="https://wa.link/ghngbe"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-border bg-card px-8 py-3.5 text-sm font-medium text-foreground transition-all hover:bg-muted"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
      <div className="relative opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          <img
            src={heroBed}
            alt="Ambiente aconchegante com produtos Estelar Têxtil"
            className="w-full h-[400px] md:h-[520px] object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent" />
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
