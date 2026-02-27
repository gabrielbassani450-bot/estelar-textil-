import { useScrollReveal } from "@/hooks/useScrollReveal";
import almofada1 from "@/assets/almofada1.png";
import almofada2 from "@/assets/almofada2.png";
import fibra500g from "@/assets/fibra-500g.png";
import fibra1kg from "@/assets/fibra-1kg.png";
import margaridaEmbalagem from "@/assets/margarida-embalagem.png";
import margaridaTravesseiro from "@/assets/margarida-travesseiro.png";
import travesseiroAgarradinho from "@/assets/travesseiro-agarradinho.jpg";
import manta from "@/assets/manta.jpg";
import manta2 from "@/assets/manta2.jpg";

interface ProductProps {
  title: string;
  subtitle?: string;
  description: string;
  benefits: string[];
  sizes: string;
  applications: string;
  images: string[];
  reverse?: boolean;
}

const ProductCard = ({ title, subtitle, description, benefits, sizes, applications, images, reverse }: ProductProps) => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`grid md:grid-cols-2 gap-8 md:gap-16 items-center py-16 md:py-20 ${isVisible ? `opacity-100 ${reverse ? "animate-fade-in-right" : "animate-fade-in-left"}` : "opacity-0"}`}
    >
      <div className={`space-y-6 ${reverse ? "md:order-2" : ""}`}>
        {subtitle && (
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground font-body">{subtitle}</p>
        )}
        <h3 className="text-2xl md:text-3xl font-display text-foreground">{title}</h3>
        <p className="text-muted-foreground leading-relaxed font-body">{description}</p>

        <div className="flex flex-wrap gap-2">
          {benefits.map((b) => (
            <span
              key={b}
              className="rounded-full bg-secondary px-4 py-1.5 text-xs font-medium text-secondary-foreground font-body"
            >
              {b}
            </span>
          ))}
        </div>

        <div className="space-y-2 text-sm text-muted-foreground font-body">
          <p><span className="font-medium text-foreground">Tamanhos:</span> {sizes}</p>
          <p><span className="font-medium text-foreground">Aplicações:</span> {applications}</p>
        </div>
      </div>

      <div className={`grid gap-4 ${images.length > 1 ? "grid-cols-2" : ""} ${reverse ? "md:order-1" : ""}`}>
        {images.map((img, i) => (
          <div key={i} className="rounded-2xl overflow-hidden shadow-md bg-card p-4 flex items-center justify-center">
            <img
              src={img}
              alt={title}
              className="w-full h-auto max-h-80 object-contain transition-transform duration-500 hover:scale-105"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const products: ProductProps[] = [
  {
    title: "Enchimento para Almofadas",
    description: "Enchimento em fibra de poliéster siliconada, revestida em tecido TNT. Fácil de limpar e com excelente estrutura para almofadas confortáveis.",
    benefits: ["Antialérgica", "Maciez", "Estrutura Confortável", "Fácil de Limpar", "Leve"],
    sizes: "45x45cm, 50x50cm e sob medida para indústria",
    applications: "Apoio corporal, sofás, camas, poltronas e áreas externas",
    images: [almofada1, almofada2],
  },
  {
    title: "Fibra Siliconada",
    subtitle: "Ideal para artesanato",
    description: "Fibra de poliéster siliconada em embalagem plástica. Perfeita para projetos criativos e artesanais.",
    benefits: ["Maciez", "Flexível", "Maleável", "Leveza", "Volume", "Higiênica"],
    sizes: "500g e 1kg",
    applications: "Bichos de pelúcia, patchwork, almofadas, enfeites, lembrancinhas, roupas de bebê, bonecas, tapeçaria, brinquedos, produtos para animais, decoração em geral",
    images: [fibra500g, fibra1kg],
    reverse: true,
  },
  {
    title: "Travesseiro Margarida",
    description: "Enchimento em fibra de poliéster siliconada e revestido em tecido poliéster. Com fibra 100% poliéster siliconizada. Ideal para apoiar a cabeça e pescoço, proporcionando uma posição neutra para cervical, melhorando o descanso, noites confortáveis e agradáveis.",
    benefits: ["Anti-alérgico", "Macio", "Lavável", "Leve"],
    sizes: "50x70cm",
    applications: "Apoio para cabeça e pescoço, posição neutra cervical, noites confortáveis",
    images: [margaridaEmbalagem, margaridaTravesseiro],
  },
  {
    title: "Travesseiro Agarradinho",
    description: "Enchimento em fibra de poliéster siliconada e revestido em tecido poliéster. Ideal para dormir abraçado, garantindo suporte corporal da cabeça aos pés, proporcionando sensação de aconchego, segurança e tranquilidade. O relaxamento corporal produz sensação de conforto auxiliando na redução do estresse e na qualidade do sono.",
    benefits: ["Anti-alérgico", "Maciez", "Confortável", "Lavável", "Aconchegante"],
    sizes: "0,40 x 1,40m",
    applications: "Dormir abraçado, suporte corporal completo, redução do estresse, qualidade do sono",
    images: [travesseiroAgarradinho],
    reverse: true,
  },
  {
    title: "Manta Poliéster Thermobonding",
    description: "A nossa Manta de Poliéster Thermobonding representa o ápice da inovação em não-tecidos. Desenvolvida através de um processo de fusão térmica de fibras, ela dispensa o uso de resinas, produtos químicos ou água, resultando em um material hipoalergênico e de alta performance. Melhora o acabamento e o caimento do tecido externo. Fácil de cortar, colar e costurar. Material limpo, não retém umidade nem odores. Excelente rendimento para uso profissional. Possibilidade de embalagem a vácuo.",
    benefits: ["Maciez", "Confortável", "Leve", "Flexível", "Conforto Térmico"],
    sizes: "Gramaturas de 80g/m² a 350g/m² | Largura até 3,20m | Tipos: Normal, R1 e R2",
    applications: "Patchwork, bonecas, bolsas, organizadores, jaquetas, coletes, edredons, artigos cama/mesa/banho, matelassê, pillow tops, estofados",
    images: [manta, manta2],
  },
];

const ProductsSection = () => (
  <section id="produtos" className="py-16 md:py-24 bg-card">
    <div className="container mx-auto px-4">
      <div className="text-center mb-8">
        <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground font-body mb-3">
          Nossos Produtos
        </p>
        <h2 className="text-3xl md:text-4xl font-display text-foreground">
          Qualidade em cada fibra
        </h2>
      </div>

      <div className="divide-y divide-border">
        {products.map((product, i) => (
          <ProductCard key={i} {...product} />
        ))}
      </div>
    </div>
  </section>
);

export default ProductsSection;
