import { useScrollReveal } from "@/hooks/useScrollReveal";

const AboutSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="sobre" className="py-24 md:py-36 bg-background">
      <div
        ref={ref}
        className={`mx-auto max-w-[1400px] px-6 md:px-12 grid md:grid-cols-2 gap-16 md:gap-24 items-start ${
          isVisible ? "animate-fade-up" : "opacity-0"
        }`}
      >
        <div>
          <p className="text-[11px] font-body font-medium uppercase tracking-editorial text-muted-foreground mb-6">
            Quem Somos
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-light text-foreground leading-tight">
            Estelar Têxtil
          </h2>
        </div>

        <div className="space-y-6 text-muted-foreground leading-relaxed font-body text-[15px]">
          <p>
            Somos uma empresa apaixonada por fibras, dedicada na busca constante da satisfação de nossos clientes. Agregamos valor aos nossos produtos por meio da qualidade, versatilidade, volume e preço competitivo.
          </p>
          <p>
            Somos referência no mercado de fibra de poliéster siliconada, produzindo travesseiros, enchimentos para almofadas, mantas e fibra siliconada com alta performance e durabilidade.
          </p>
          <p>
            Contamos com uma equipe treinada e qualificada, com anos de experiência na indústria têxtil, garantindo sempre o melhor resultado.
          </p>
          <p className="text-foreground font-medium italic font-display text-lg">
            "Convidamos você a conhecer nossos produtos e tornar-se um de nossos clientes de sucesso."
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
