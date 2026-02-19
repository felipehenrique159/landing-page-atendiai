import { Instagram, Mail } from "lucide-react";

const Footer = () => (
  <footer id="contato" className="border-t border-border/50 py-12 px-4">
    <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div>
        <span className="text-xl font-extrabold gradient-text">Atendi</span>
        <p className="text-sm text-muted-foreground mt-1">© 2026 Atendi AI. Todos os direitos reservados.</p>
      </div>
      <div className="flex items-center gap-4">
        <a href="https://www.instagram.com/atendi_ai" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Instagram">
          <Instagram size={20} />
        </a>
        <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Email">
          <Mail size={20} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
