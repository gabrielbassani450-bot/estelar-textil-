import { useScrollReveal } from "@/hooks/useScrollReveal";

const AboutSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="sobre" className="py-24 md:py-32">
      <div
        ref={ref}
        className={`container mx-auto px-4 max-w-3xl text-center space-y-8 ${isVisible ? "opacity-100 animate-fade-in" : "opacity-0"}`}
      >
        <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground font-body">
          Sobre a Estelar
        </p>
        <h2 className="text-3xl md:text-4xl font-display text-foreground">
          Apaixonados por fibras
        </h2>
        <div className="space-y-5 text-muted-foreground leading-relaxed font-body text-base md:text-lg">
          <p>
            Somos uma empresa apaixonada por fibras, dedicada na busca constante da satisfação de nossos clientes. Agregamos valor aos nossos produtos por meio da qualidade, versatilidade, volume e preço competitivo.
          </p>
          <p>
            Somos referência no mercado de fibra de poliéster siliconada, produzindo travesseiros, enchimentos para almofadas, mantas e fibra siliconada com alta performance e durabilidade.
          </p>
          <p>
            Contamos com uma equipe treinada e qualificada, com anos de experiência na indústria têxtil, garantindo sempre o melhor resultado.
          </p>
          <p className="text-foreground font-medium italic">
            Convidamos você a conhecer nossos produtos e tornar-se um de nossos clientes de sucesso.
          </p>
          <p className="text-foreground font-medium">
            Cordialmente, Estelar Têxtil
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
