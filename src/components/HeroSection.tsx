import heroFabric from "@/assets/hero-fabric.png";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-warm-cream">
    {/* Background image */}
    <div className="absolute inset-0">
      <img
        src={heroFabric}
        alt="Tecido flutuante"
        className="w-full h-full object-cover opacity-60"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-warm-cream/40 via-transparent to-warm-cream/80" />
    </div>

    {/* Content */}
    <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
      <p
        className="text-[11px] font-body font-medium uppercase tracking-editorial text-foreground/50 mb-8 opacity-0 animate-fade-in"
        style={{ animationDelay: "0.2s" }}
      >
        Decorando seu lar
      </p>
      <h1
        className="text-5xl md:text-6xl lg:text-8xl font-display font-light text-foreground leading-[1.1] mb-8 opacity-0 animate-fade-up"
        style={{ animationDelay: "0.4s" }}
      >
        Conforto e qualidade<br />
        <span className="italic">em cada fibra</span>
      </h1>
      <p
        className="text-[15px] font-body text-muted-foreground max-w-xl mx-auto leading-relaxed mb-12 opacity-0 animate-fade-up"
        style={{ animationDelay: "0.6s" }}
      >
        Referência em fibra de poliéster siliconada. Travesseiros, almofadas, mantas e fibra com alta performance e durabilidade.
      </p>
      <div
        className="flex flex-wrap justify-center gap-4 opacity-0 animate-fade-up"
        style={{ animationDelay: "0.8s" }}
      >
        <a
          href="#contato"
          className="inline-flex items-center bg-foreground px-10 py-4 text-[11px] font-body font-medium uppercase tracking-editorial text-background hover:bg-foreground/85 transition-all duration-300"
        >
          Solicitar Orçamento
        </a>
        <a
          href="https://wa.link/ghngbe"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center border border-foreground/20 px-10 py-4 text-[11px] font-body font-medium uppercase tracking-editorial text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
        >
          Falar no WhatsApp
        </a>
      </div>
    </div>

    {/* Scroll indicator */}
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in" style={{ animationDelay: "1.2s" }}>
      <span className="text-[10px] font-body uppercase tracking-editorial text-foreground/30">Scroll</span>
      <div className="w-px h-8 bg-foreground/20" />
    </div>
  </section>
);

export default HeroSection;
