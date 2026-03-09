import { Shield, Zap, Thermometer, Clock, Layers } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const differentials = [
  { icon: Shield, title: "Antialérgico", desc: "Produtos seguros para toda a família, livres de resinas e produtos químicos." },
  { icon: Zap, title: "Alta Performance", desc: "Fibras de poliéster siliconada com tecnologia para máxima durabilidade." },
  { icon: Thermometer, title: "Conforto Térmico", desc: "Regulação de temperatura para todas as estações do ano." },
  { icon: Clock, title: "Durabilidade", desc: "Produtos que mantêm qualidade e forma após múltiplas lavagens." },
  { icon: Layers, title: "Versatilidade", desc: "Aplicações diversas: do artesanato à indústria e confecção." },
];

const DifferentialCard = ({ icon: Icon, title, desc, index }: { icon: typeof Shield; title: string; desc: string; index: number }) => {
  const { ref, isVisible } = useScrollReveal({ delay: index * 100 });

  return (
    <div
      ref={ref}
      className={`bg-foreground p-6 sm:p-8 md:p-10 text-center space-y-4 sm:space-y-5 transition-all duration-500 hover:bg-foreground/90 group ${
        isVisible ? "animate-fade-up" : "opacity-0"
      }`}
    >
      <div className="mx-auto flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center border border-background/10 rounded-full transition-all duration-300 group-hover:border-background/20 group-hover:scale-105">
        <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-background/40 group-hover:text-background/70 transition-colors duration-300" strokeWidth={1.2} />
      </div>
      <h3 className="font-display text-lg sm:text-xl text-background font-light">{title}</h3>
      <p className="text-[12px] sm:text-[13px] text-background/50 leading-relaxed font-body">{desc}</p>
    </div>
  );
};

const DifferentialsSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();

  return (
    <section id="diferenciais" className="relative py-20 sm:py-28 md:py-36 bg-foreground bg-texture bg-diamond-dark overflow-hidden">
      {/* Gradient orbs for depth */}
      <div className="gradient-orb gradient-orb-light w-[500px] h-[500px] -top-32 -left-32 animate-[pulseSubtle_18s_ease-in-out_infinite]" />
      <div className="gradient-orb gradient-orb-light w-[350px] h-[350px] bottom-0 right-[10%] animate-[driftRight_22s_ease-in-out_infinite]" />
      {/* Thin decorative lines */}
      <div className="absolute top-[20%] left-0 w-24 h-px bg-gradient-to-r from-transparent via-background/[0.06] to-transparent hidden md:block" />
      <div className="absolute bottom-[25%] right-0 w-20 h-px bg-gradient-to-l from-transparent via-background/[0.05] to-transparent hidden md:block" />
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 md:px-12">
        <div
          ref={headerRef}
          className={`text-center mb-12 sm:mb-16 md:mb-20 transition-all duration-700 ${
            headerVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          <p className="text-[11px] font-body font-medium uppercase tracking-editorial text-background/40 mb-4 dot-accent-light">
            Por que escolher a Estelar
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-background title-accent title-accent-light-center">
            Nossos Diferenciais
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-background/10">
          {differentials.map(({ icon, title, desc }, i) => (
            <DifferentialCard key={i} icon={icon} title={title} desc={desc} index={i} />
          ))}
        </div>
      </div>
      </div>
    </section>
  );
};

export default DifferentialsSection;
