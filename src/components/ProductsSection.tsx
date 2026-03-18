import { useScrollReveal } from "@/hooks/useScrollReveal";
import almofada1 from "@/assets/almofada1.png";
import almofada2 from "@/assets/almofada2.png";
import fibra500g from "@/assets/fibra-500g.png";
import fibra1kg from "@/assets/fibra-1kg.png";
import margaridaEmbalagem from "@/assets/margarida-embalagem.png";
import margaridaTravesseiro from "@/assets/margarida-travesseiro.png";
import travesseiroAgarradinho from "@/assets/travesseiro-agarradinho.png";
import manta from "@/assets/manta.png";
import manta2 from "@/assets/manta2.png";

interface ProductSectionProps {
  title: string;
  subtitle?: string;
  description: string;
  benefits: string[];
  details: { label: string; value: string }[];
  images: string[];
  reverse?: boolean;
  bgDark?: boolean;
  isFirst?: boolean;
  isLast?: boolean;
}

const ProductBlock = ({
  title,
  subtitle,
  description,
  benefits,
  details,
  images,
  reverse,
  bgDark,
  isFirst,
  isLast,
}: ProductSectionProps) => {
  const { ref: imgRef, isVisible: imgVisible } = useScrollReveal();
  const { ref: textRef, isVisible: textVisible } = useScrollReveal({ delay: 100 });

  return (
    <section className={`relative overflow-hidden ${bgDark ? "bg-warm-blush bg-texture bg-diamond-dark" : "bg-card bg-lines bg-diamond-light"}`}>
      {/* Gradient transition overlays between light/dark sections */}
      {!isFirst && (
        <div className={`absolute top-0 left-0 right-0 h-20 sm:h-28 z-[1] pointer-events-none ${
          bgDark 
            ? "bg-gradient-to-b from-card to-transparent" 
            : "bg-gradient-to-b from-warm-blush to-transparent"
        }`} />
      )}
      {!isLast && (
        <div className={`absolute bottom-0 left-0 right-0 h-20 sm:h-28 z-[1] pointer-events-none ${
          bgDark 
            ? "bg-gradient-to-t from-card to-transparent" 
            : "bg-gradient-to-t from-warm-blush to-transparent"
        }`} />
      )}
      <div
        className="mx-auto max-w-[1400px] grid md:grid-cols-2 min-h-[500px] lg:min-h-[600px]"
      >
        {/* Image Side */}
        <div
          ref={imgRef}
          className={`relative flex items-center justify-center p-6 sm:p-10 md:p-16 ${
            reverse ? "md:order-2" : ""
          } ${bgDark ? "bg-warm-blush/80" : "bg-secondary"} transition-all duration-700 ${
            imgVisible ? (reverse ? "animate-slide-right" : "animate-slide-left") : "opacity-0"
          }`}
        >
          <div className={`grid gap-4 sm:gap-6 ${images.length > 1 ? "grid-cols-2" : ""} w-full max-w-lg`}>
            {images.map((img, i) => (
              <div key={i} className="flex items-center justify-center group">
                <img
                  src={img}
                  alt={title}
                  className="w-full h-auto max-h-[280px] sm:max-h-[350px] object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Text Side */}
        <div
          ref={textRef}
          className={`relative z-10 flex flex-col justify-center px-5 sm:px-8 md:px-16 py-12 sm:py-16 ${
            reverse ? "md:order-1" : ""
          } transition-all duration-700 ${textVisible ? "animate-fade-up" : "opacity-0"}`}
        >
          {subtitle && (
            <p className={`text-[13px] sm:text-[12px] md:text-[14px] font-body font-medium uppercase tracking-editorial mb-3 sm:mb-4 ${
              bgDark ? "text-foreground/50" : "text-muted-foreground"
            }`}>
              {subtitle}
            </p>
          )}
          <h3 className={`text-[1.625rem] sm:text-3xl md:text-4xl font-display font-light mb-5 sm:mb-6 title-accent ${
            bgDark ? "text-foreground title-accent" : "text-foreground"
          }`}>
            {title}
          </h3>
          <p className={`leading-relaxed font-body text-[15px] sm:text-[15px] md:text-[17px] mb-6 sm:mb-8 mt-2 ${
            bgDark ? "text-foreground/70" : "text-muted-foreground"
          }`}>
            {description}
          </p>

          {/* Benefits */}
          <div className="relative z-10 flex flex-wrap gap-2 mb-6 sm:mb-8">
            {benefits.map((b) => (
              <span
                key={b}
                className={`px-3 sm:px-4 py-1.5 text-[12px] sm:text-[12px] md:text-[14px] font-body font-medium uppercase tracking-wide-custom border transition-all duration-300 cursor-default ${
                  bgDark
                    ? "border-foreground/20 text-foreground/80 bg-warm-blush hover:bg-foreground hover:text-background hover:border-foreground"
                    : "border-foreground/15 text-foreground/70 bg-card hover:bg-foreground hover:text-background hover:border-foreground"
                }`}
              >
                {b}
              </span>
            ))}
          </div>

          {/* Details */}
          <div className={`space-y-2.5 sm:space-y-3 text-[14px] sm:text-[14px] md:text-[16px] font-body border-t pt-5 sm:pt-6 ${
            bgDark ? "border-foreground/10" : "border-border"
          }`}>
            {details.map((d) => (
              <div key={d.label} className="flex flex-col sm:flex-row sm:gap-2">
                <span className={`font-semibold uppercase tracking-wide-custom shrink-0 ${
                  bgDark ? "text-foreground/60" : "text-foreground"
                }`}>{d.label}:</span>
                <span className={bgDark ? "text-foreground/50" : "text-muted-foreground"}>
                  {d.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const products: ProductSectionProps[] = [
  {
    title: "Enchimento para Almofadas",
    subtitle: "Produtos",
    description:
      "Enchimento em fibra de poliéster siliconada, revestida em tecido TNT. Fácil de limpar e com excelente estrutura para almofadas confortáveis.",
    benefits: ["Antialérgica", "Maciez", "Estrutura Confortável", "Fácil de Limpar", "Leve"],
    details: [
      { label: "Tamanhos", value: "45x45cm, 50x50cm e sob medida para indústria" },
      { label: "Aplicações", value: "Apoio corporal, sofás, camas, poltronas e áreas externas" },
    ],
    images: [almofada1, almofada2],
  },
  {
    title: "Fibra Siliconada",
    subtitle: "Ideal para artesanato",
    description:
      "Fibra de poliéster siliconada em embalagem plástica. Perfeita para projetos criativos e artesanais.",
    benefits: ["Maciez", "Flexível", "Maleável", "Leveza", "Volume", "Higiênica"],
    details: [
      { label: "Tamanhos", value: "500g e 1kg" },
      {
        label: "Aplicações",
        value:
          "Bichos de pelúcia, patchwork, almofadas, enfeites, lembrancinhas, roupas de bebê, bonecas, tapeçaria, brinquedos, produtos para animais, decoração em geral",
      },
    ],
    images: [fibra500g, fibra1kg],
    reverse: true,
    bgDark: true,
  },
  {
    title: "Travesseiro Margarida",
    subtitle: "Linha de travesseiros",
    description:
      "Enchimento em fibra de poliéster siliconada e revestido em tecido poliéster. Com fibra 100% poliéster siliconizada. Ideal para apoiar a cabeça e pescoço, proporcionando uma posição neutra para cervical, melhorando o descanso, noites confortáveis e agradáveis.",
    benefits: ["Anti-alérgico", "Macio", "Lavável", "Leve"],
    details: [
      { label: "Tamanho", value: "50x70cm" },
      {
        label: "Indicação",
        value: "Apoio para cabeça e pescoço, posição neutra cervical, noites confortáveis",
      },
    ],
    images: [margaridaEmbalagem, margaridaTravesseiro],
  },
  {
    title: "Travesseiro Agarradinho",
    subtitle: "Linha de travesseiros",
    description:
      "Enchimento em fibra de poliéster siliconada e revestido em tecido poliéster. Ideal para dormir abraçado, garantindo suporte corporal da cabeça aos pés, proporcionando sensação de aconchego, segurança e tranquilidade. O relaxamento corporal produz sensação de conforto auxiliando na redução do estresse e na qualidade do sono.",
    benefits: ["Anti-alérgico", "Maciez", "Confortável", "Lavável", "Aconchegante"],
    details: [
      { label: "Tamanho", value: "0,40 x 1,40m" },
      {
        label: "Finalidade",
        value: "Dormir abraçado, suporte corporal completo, redução do estresse, qualidade do sono",
      },
    ],
    images: [travesseiroAgarradinho],
    reverse: true,
    bgDark: true,
  },
  {
    title: "Manta Poliéster Thermobonding",
    subtitle: "Inovação têxtil",
    description:
      "A nossa Manta de Poliéster Thermobonding representa o ápice da inovação em não-tecidos. Desenvolvida através de um processo de fusão térmica de fibras, ela dispensa o uso de resinas, produtos químicos ou água, resultando em um material hipoalergênico e de alta performance. Melhora o acabamento e o caimento do tecido externo. Fácil de cortar, colar e costurar. Material limpo, não retém umidade nem odores. Excelente rendimento para uso profissional.",
    benefits: ["Maciez", "Confortável", "Leve", "Flexível", "Conforto Térmico"],
    details: [
      { label: "Gramaturas", value: "De 80g/m² a 350g/m² (personalizável)" },
      { label: "Largura", value: "Até 3,20 metros (personalizável)" },
      { label: "Tipos", value: "Normal, R1 e R2" },
      {
        label: "Aplicações",
        value:
          "Patchwork, bonecas, bolsas, organizadores, jaquetas, coletes, edredons, artigos cama/mesa/banho, matelassê, pillow tops, estofados",
      },
    ],
    images: [manta, manta2],
  },
];

const ProductsSection = () => (
  <div id="produtos">
    {products.map((product, i) => (
      <ProductBlock key={i} {...product} isFirst={i === 0} isLast={i === products.length - 1} />
    ))}
  </div>
);

export default ProductsSection;
