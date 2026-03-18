import { useScrollReveal } from "@/hooks/useScrollReveal";

const AboutSection = () => {
  const { ref: leftRef, isVisible: leftVisible } = useScrollReveal();
  const { ref: rightRef, isVisible: rightVisible } = useScrollReveal({ delay: 150 });

  return (
    <section id="sobre" className="relative py-20 sm:py-28 md:py-36 bg-background bg-texture-light bg-lines bg-diamond-light section-divider overflow-hidden">
      {/* Decorative organic shapes */}
      <div className="organic-shape bg-foreground w-[300px] h-[300px] -top-20 -right-20 animate-[floatSlow_25s_ease-in-out_infinite]" style={{ position: 'absolute' }} />
      <div className="organic-shape bg-foreground w-[200px] h-[200px] bottom-10 -left-10" style={{ position: 'absolute' }} />
      {/* Concentric rings */}
      <div className="bg-rings hidden md:block" style={{ position: 'absolute', top: '50%', right: '-180px', transform: 'translateY(-50%)' }} />
      {/* Gradient orb */}
      <div className="gradient-orb w-[500px] h-[500px] -bottom-40 left-1/4 animate-[pulseSubtle_12s_ease-in-out_infinite]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 md:px-12 grid md:grid-cols-2 gap-10 sm:gap-16 md:gap-24 items-start">
        <div
          ref={leftRef}
          className={`transition-all duration-700 ${leftVisible ? "animate-fade-up" : "opacity-0"}`}
        >
          <p className="text-[13px] sm:text-[12px] md:text-[14px] font-body font-medium uppercase tracking-editorial text-muted-foreground mb-4 sm:mb-6 dot-accent">
            Quem Somos
          </p>
          <h2 className="text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl font-display font-light text-foreground leading-tight title-accent">
            Estelar Têxtil
          </h2>
        </div>

        <div
          ref={rightRef}
          className={`space-y-5 sm:space-y-6 text-muted-foreground leading-relaxed font-body text-[15px] sm:text-[16px] md:text-[17px] transition-all duration-700 ${rightVisible ? "animate-fade-up" : "opacity-0"}`}
        >
          <p>
            Somos uma empresa apaixonada por fibras, dedicada na busca constante da satisfação de nossos clientes. Agregamos valor aos nossos produtos por meio da qualidade, versatilidade, volume e preço competitivo.
          </p>
          <p>
            Somos referência no mercado de fibra de poliéster siliconada, produzindo travesseiros, enchimentos para almofadas, mantas e fibra siliconada com alta performance e durabilidade.
          </p>
          <p>
            Contamos com uma equipe treinada e qualificada, com anos de experiência na indústria têxtil, garantindo sempre o melhor resultado.
          </p>
          <p className="text-foreground font-medium italic font-display text-base sm:text-lg pt-2">
            "Convidamos você a conhecer nossos produtos e tornar-se um de nossos clientes de sucesso."
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
