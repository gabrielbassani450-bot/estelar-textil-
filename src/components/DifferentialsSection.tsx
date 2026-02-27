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
    <section id="diferenciais" className="py-24 md:py-36 bg-foreground">
      <div
        ref={ref}
        className={`mx-auto max-w-[1400px] px-6 md:px-12 ${
          isVisible ? "animate-fade-up" : "opacity-0"
        }`}
      >
        <div className="text-center mb-20">
          <p className="text-[11px] font-body font-medium uppercase tracking-editorial text-background/40 mb-4">
            Por que escolher a Estelar
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-light text-background">
            Nossos Diferenciais
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-background/10">
          {differentials.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={i}
              className="bg-foreground p-8 md:p-10 text-center space-y-5 transition-all duration-500 hover:bg-foreground/90 group"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center">
                <Icon className="h-7 w-7 text-background/40 group-hover:text-background/70 transition-colors duration-300" strokeWidth={1.2} />
              </div>
              <h3 className="font-display text-xl text-background font-light">{title}</h3>
              <p className="text-[13px] text-background/50 leading-relaxed font-body">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DifferentialsSection;
