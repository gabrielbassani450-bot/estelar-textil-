import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-warm-dark py-16">
    <div className="mx-auto max-w-[1400px] px-6 md:px-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12 pb-12 border-b border-primary-foreground/10">
        <img src={logo} alt="Estelar Têxtil" className="h-10 brightness-0 invert opacity-80" />
        <nav className="flex flex-wrap justify-center gap-8">
          {["Sobre", "Produtos", "Diferenciais", "Contato"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[11px] font-body font-medium uppercase tracking-editorial text-primary-foreground/40 hover:text-primary-foreground/80 transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[12px] text-primary-foreground/30 font-body">
          © {new Date().getFullYear()} Estelar Têxtil — Decorando seu lar
        </p>
        <p className="text-[12px] text-primary-foreground/30 font-body">
          Encantado, RS — Brasil
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
