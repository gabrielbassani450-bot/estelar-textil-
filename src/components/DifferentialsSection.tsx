import { Shield, Zap, Thermometer, Clock, Layers } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const differentials = [
  { icon: Shield, title: "Antialérgico", desc: "Produtos seguros para toda a família, livres de resinas e produtos químicos." },
  { icon: Zap, title: "Alta Performance", desc: "Fibras de poliéster siliconada com tecnologia para máxima durabilidade." },
  { icon: Thermometer, title: "Conforto Térmico", desc: "Regulação de temperatura para todas as estações do ano." },
  { icon: Clock, title: "Durabilidade", desc: "Produtos que mantêm qualidade e forma após múltiplas lavagens." },
  { icon: Layers, title: "Versatilidade", desc: "Aplicações diversas: do artesanato à indústria e confecção." },
];

const DifferentialsSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="diferenciais" className="py-24 md:py-32">
      <div ref={ref} className={`container mx-auto px-4 ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground font-body mb-3">
            Por que escolher a Estelar
          </p>
          <h2 className="text-3xl md:text-4xl font-display text-foreground">
            Nossos Diferenciais
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {differentials.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={i}
              className="rounded-2xl bg-card border border-border p-8 text-center space-y-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display text-lg text-foreground">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-body">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DifferentialsSection;
