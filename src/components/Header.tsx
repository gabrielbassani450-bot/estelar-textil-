import { useState, useEffect } from "react";
import logo from "@/assets/estelar-logo.png";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Sobre", href: "#sobre" },
  { label: "Produtos", href: "#produtos" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Contato", href: "#contato" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        mobileOpen
          ? "bg-background shadow-none"
          : scrolled
            ? "bg-background/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
      }`}
    >
      <div className={`mx-auto flex items-center justify-between px-5 sm:px-8 md:px-12 max-w-[1400px] transition-all duration-300 ${scrolled && !mobileOpen ? "py-2 sm:py-2.5" : "py-3 sm:py-4"}`}>
        <a href="#">
          <img src={logo} alt="Estelar Têxtil" className={`transition-all duration-300 ${scrolled && !mobileOpen ? "h-12 sm:h-11 md:h-12 lg:h-14" : "h-16 sm:h-16 md:h-[72px] lg:h-20"}`} />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[11px] font-body font-medium uppercase tracking-editorial text-foreground/70 hover:text-foreground transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="https://wa.me/555196180861"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-glow hidden lg:inline-flex items-center border border-foreground/20 px-6 py-2.5 text-[11px] font-body font-medium uppercase tracking-editorial text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
        >
          Orçamento
        </a>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden flex flex-col gap-1.5 p-2 z-50"
          aria-label="Menu"
        >
          <span className={`block w-6 h-[1.5px] bg-foreground transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[5px]" : ""}`} />
          <span className={`block w-6 h-[1.5px] bg-foreground transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-[1.5px] bg-foreground transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[5px]" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-0 bg-background transition-all duration-500 ease-in-out ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ paddingTop: "80px" }}
      >
        <nav className="flex flex-col px-6 py-8 gap-1">
          {navLinks.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-lg font-display font-light text-foreground/80 hover:text-foreground transition-all duration-300 py-3 border-b border-foreground/5"
              style={{
                transform: mobileOpen ? "translateX(0)" : "translateX(-30px)",
                opacity: mobileOpen ? 1 : 0,
                transition: `transform 0.4s cubic-bezier(0.16,1,0.3,1) ${i * 0.06}s, opacity 0.4s ease ${i * 0.06}s`,
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/555196180861"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow inline-flex items-center justify-center bg-foreground px-6 py-4 text-[11px] font-body font-medium uppercase tracking-editorial text-background hover:bg-foreground/85 transition-all duration-300 mt-6"
            style={{
              transform: mobileOpen ? "translateY(0)" : "translateY(15px)",
              opacity: mobileOpen ? 1 : 0,
              transition: `transform 0.5s cubic-bezier(0.16,1,0.3,1) ${navLinks.length * 0.06 + 0.1}s, opacity 0.5s ease ${navLinks.length * 0.06 + 0.1}s`,
            }}
          >
            Solicitar Orçamento
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
