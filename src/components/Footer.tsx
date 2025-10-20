import { Instagram, Facebook, MessageCircle, Mail } from "lucide-react";
import { Link } from 'react-scroll';

const Footer = () => {
  const socialLinks = [
    { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/thiagopersonal52/" },
    { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/Thiago.HenriqueSantanaa?locale=pt_BR" },
    { icon: MessageCircle, label: "Contact", href: "https://wa.me/5511953437682?text=Olá!%20Gostaria%20de%20mais%20informações%20sobre%20a%20consultoria%20online.", },
    { icon: Mail, label: "Email", href: "mailto:thiago.toguro90@gmail.com?subject=Consulta%20sobre%20Treinamento&body=Olá%20Thiago,%20gostaria%20de%20mais%20informações%20sobre%20seus%20serviços." }
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Main content */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <h3 className="text-2xl font-bold text-primary mb-4">
                Thiago Santana
              </h3>
              <p className="text-muted-foreground">
                Personal Trainer especializado em transformações corporais através de treinos personalizados.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold text-foreground mb-4">
                Links Rápidos
              </h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link
                  to="sobre" 
                  spy={true}
                  smooth={true}
                  duration={500} className="hover:text-primary transition-colors cursor-pointer">Sobre</Link>
                </li>
                <li><Link to="resultados" 
                  spy={true}
                  smooth={true}
                  duration={500} className="hover:text-primary transition-colors cursor-pointer" 
                  >Resultados</Link></li>
                <li><Link to="treinos" 
                  spy={true}
                  smooth={true}
                  duration={500} className="hover:text-primary transition-colors cursor-pointer"  >Treinos</Link></li>
                <li><a href="https://wa.me/5511953437682?text=Olá!%20Gostaria%20de%20mais%20informações%20sobre%20a%20consultoria%20online."
                  target="_blank"
                  rel="noopener noreferrer" className="hover:text-primary transition-colors">Contato</a></li>
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="text-lg font-bold text-foreground mb-4">
                Redes Sociais
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    target="_blank"
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="bg-primary/10 p-3 rounded-full hover:bg-primary hover:scale-110 transition-all duration-300 group"
                  >
                    <social.icon className="h-5 w-5 text-primary group-hover:text-primary-foreground transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-border pt-8 text-center text-muted-foreground">
            <p>© 2025 Thiago Santana Personal Trainer. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
