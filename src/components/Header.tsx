import logo from "@/assets/logo.png";

const Header = () => (
  <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
    <div className="container mx-auto flex items-center justify-between py-3 px-4">
      <a href="#" className="flex items-center gap-2">
        <img src={logo} alt="Estelar Têxtil" className="h-10 md:h-12" />
      </a>
      <nav className="hidden md:flex items-center gap-8 font-body text-sm tracking-wide">
        <a href="#sobre" className="text-muted-foreground hover:text-foreground transition-colors">Sobre</a>
        <a href="#produtos" className="text-muted-foreground hover:text-foreground transition-colors">Produtos</a>
        <a href="#diferenciais" className="text-muted-foreground hover:text-foreground transition-colors">Diferenciais</a>
        <a href="#contato" className="text-muted-foreground hover:text-foreground transition-colors">Contato</a>
      </nav>
      <a
        href="https://wa.link/ghngbe"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
      >
        Orçamento
      </a>
    </div>
  </header>
);

export default Header;
