import heroBed from "@/assets/hero-bed-new.jpeg";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-warm-cream">
    {/* Background image */}
    <div className="absolute inset-0">
      <img
        src={heroBed}
        alt="Cama com travesseiros e manta"
        className="w-full h-full object-cover object-[center_25%] sm:object-[center_30%] opacity-90"
        loading="eager"
      />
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
    <div className="relative z-10 text-center px-6 sm:px-8 max-w-3xl mx-auto -mt-36 sm:-mt-28">
      <h1 className="text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl font-display font-light text-foreground leading-[1.12] mb-5 sm:mb-7 animate-fade-up text-balance">
        Conforto e qualidade<br className="hidden sm:block" />
        <span> em cada fibra</span>
      </h1>
      <p className="text-base sm:text-[17px] md:text-[19px] font-body text-foreground/90 max-w-xl mx-auto leading-relaxed mb-8 sm:mb-10 animate-fade-up drop-shadow-[0_1px_2px_rgba(255,255,255,0.6)]" style={{ animationDelay: "0.15s" }}>
        Referência em fibra de poliéster siliconada. Travesseiros, enchimento para almofadas, mantas e fibra com alta performance e durabilidade.
      </p>
      <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 mt-14 sm:mt-20 animate-fade-up" style={{ animationDelay: "0.3s" }}>
        <a
          href="#contato"
          className="btn-glow inline-flex items-center justify-center bg-foreground px-8 sm:px-10 py-3.5 text-[12px] sm:text-[12px] md:text-[13px] font-body font-medium uppercase tracking-editorial text-background hover:bg-foreground/85 transition-all duration-300"
        >
          Solicitar Orçamento
        </a>
        <a
          href="https://wa.me/555196180861"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center border border-foreground/20 px-8 sm:px-10 py-3.5 text-[12px] sm:text-[12px] md:text-[13px] font-body font-medium uppercase tracking-editorial text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
        >
          Falar no WhatsApp
        </a>
      </div>
    </div>
  </section>
);

export default HeroSection;
