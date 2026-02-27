import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="border-t border-border py-10 bg-background">
    <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
      <img src={logo} alt="Estelar Têxtil" className="h-8" />
      <p className="text-sm text-muted-foreground font-body">
        © {new Date().getFullYear()} Estelar Têxtil. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
