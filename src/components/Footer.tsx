import React from "react";
import logo from "@/assets/estelar-logo.png";

const Footer = React.forwardRef<HTMLElement>((_, ref) => (
  <footer ref={ref} className="bg-foreground py-12 sm:py-16">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8 md:px-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 mb-10 sm:mb-12 pb-10 sm:pb-12 border-b border-background/10">
        <img src={logo} alt="Estelar Têxtil" className="h-10 sm:h-12 brightness-0 invert opacity-80" />
        <nav className="flex flex-wrap justify-center gap-6 sm:gap-8">
          {["Sobre", "Produtos", "Diferenciais", "Contato"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[13px] sm:text-[12px] md:text-[14px] font-body font-medium uppercase tracking-editorial text-background/40 hover:text-background/80 transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
      {/* Decorative separator */}
      <div className="flex items-center justify-center gap-3 mb-8">
        <div className="w-8 h-px bg-background/10" />
        <div className="w-1 h-1 rounded-full bg-background/15" />
        <div className="w-8 h-px bg-background/10" />
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
        <p className="text-[13px] sm:text-[13px] md:text-[14px] text-background/30 font-body">
          © {new Date().getFullYear()} Estelar Têxtil — Decorando seu lar
        </p>
        <p className="text-[13px] sm:text-[13px] md:text-[14px] text-background/30 font-body">
          Encantado, RS — Brasil
        </p>
      </div>
      <div className="mt-6 text-center">
        <p className="text-[12px] sm:text-[12px] md:text-[13px] text-background/20 font-body">
          Desenvolvido por <a href="https://silencode.com.br" target="_blank" rel="noopener noreferrer" className="text-background/30 hover:text-background/50 transition-colors duration-300">Silencode</a>
        </p>
      </div>
    </div>
  </footer>
));

Footer.displayName = "Footer";

export default Footer;
