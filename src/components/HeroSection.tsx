import heroFabric from "@/assets/hero-fabric.png";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-warm-cream">
    {/* Background image */}
    <div className="absolute inset-0">
      <img
        src={heroFabric}
        alt="Tecido flutuante"
        className="w-full h-full object-cover opacity-60 animate-[slowDrift_20s_ease-in-out_infinite]"
        loading="eager"
        style={{
          animation: "slowDrift 20s ease-in-out infinite",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-warm-cream/40 via-transparent to-warm-cream/80" />
    </div>

    {/* Subtle geometric accents */}
    <div className="absolute top-1/4 right-[10%] w-px h-24 bg-gradient-to-b from-transparent via-foreground/[0.06] to-transparent hidden md:block" />
    <div className="absolute bottom-1/3 left-[8%] w-16 h-px bg-gradient-to-r from-transparent via-foreground/[0.06] to-transparent hidden md:block" />
    <div className="absolute top-[15%] left-[12%] w-px h-16 bg-gradient-to-b from-transparent via-foreground/[0.04] to-transparent hidden lg:block" />
    <div className="absolute bottom-[20%] right-[15%] w-12 h-px bg-gradient-to-r from-transparent via-foreground/[0.05] to-transparent hidden lg:block" />
    {/* Floating gradient orbs */}
    <div className="gradient-orb w-[600px] h-[600px] -top-40 -left-40 animate-[pulseSubtle_15s_ease-in-out_infinite]" />
    <div className="gradient-orb w-[400px] h-[400px] bottom-20 right-0 animate-[driftRight_20s_ease-in-out_infinite]" />

    {/* Content */}
    <div className="relative z-10 text-center px-5 sm:px-8 max-w-4xl mx-auto">
      <p className="text-[12px] sm:text-[12px] md:text-[14px] font-body font-medium uppercase tracking-editorial text-foreground/50 mb-6 sm:mb-8 animate-fade-in dot-accent">
        Decorando seu lar
      </p>
      <h1 className="text-[2.25rem] sm:text-5xl md:text-6xl lg:text-8xl font-display font-light text-foreground leading-[1.08] mb-6 sm:mb-8 animate-fade-up text-balance">
        Conforto e qualidade<br className="hidden sm:block" />
        <span className="italic"> em cada fibra</span>
      </h1>
      <p className="text-[15px] sm:text-[16px] md:text-[17px] font-body text-muted-foreground max-w-xl mx-auto leading-relaxed mb-10 sm:mb-12 animate-fade-up" style={{ animationDelay: "0.15s" }}>
        Referência em fibra de poliéster siliconada. Travesseiros, almofadas, mantas e fibra com alta performance e durabilidade.
      </p>
      <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
        <a
          href="#contato"
          className="btn-glow inline-flex items-center justify-center bg-foreground px-8 sm:px-10 py-4 text-[13px] sm:text-[12px] md:text-[13px] font-body font-medium uppercase tracking-editorial text-background hover:bg-foreground/85 transition-all duration-300"
        >
          Solicitar Orçamento
        </a>
        <a
          href="https://wa.link/ghngbe"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center border border-foreground/20 px-8 sm:px-10 py-4 text-[13px] sm:text-[12px] md:text-[13px] font-body font-medium uppercase tracking-editorial text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
        >
          Falar no WhatsApp
        </a>
      </div>
    </div>
  </section>
);

export default HeroSection;
