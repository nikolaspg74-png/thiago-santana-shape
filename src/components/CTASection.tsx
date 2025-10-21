import { Button } from "@/components/ui/button";
import { MessageCircle, Mail, Phone, CreditCard } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-secondary via-background to-accent/20 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      <div className="absolute top-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Comece Sua Transformação
            <span className="block text-primary mt-2">Online Hoje!</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Entre em contato e receba seu plano de treino personalizado com acompanhamento online completo
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button
              size="lg"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold text-lg px-10 py-7 transition-all duration-300 hover:scale-105 bg-background/50 backdrop-blur-sm"
              asChild
            >
              <a
                href="https://wa.me/5511953437682?text=Olá!%20Gostaria%20de%20mais%20informações%20sobre%20a%20consultoria%20online."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center"
              >
                <MessageCircle className="mr-2 h-5 w-5" color="green" />
                Consultoria Online
              </a>
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold text-lg px-10 py-7 transition-all duration-300 hover:scale-105 bg-background/50 backdrop-blur-sm"
              asChild
            >
              <a
                href="mailto:thiago.toguro90@gmail.com?subject=Consulta%20sobre%20Treinamento&body=Olá%20Thiago,%20gostaria%20de%20mais%20informações%20sobre%20seus%20serviços."
                className="flex items-center"
              >
                <Mail className="mr-2 h-6 w-6" />
                Enviar Email
              </a>
            </Button>
            
            {/* Novo Botão do Mercado Pago */}
            {/* <Button
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white font-bold text-lg px-10 py-7 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-0"
              asChild
            >
              <a
                href="https://mpago.la/1KEiZkR"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center"
              >
                <CreditCard className="mr-2 h-5 w-5" />
                Assinar Agora
              </a>
            </Button> */}

          </div>

          {/* Contact info */}
          <div className="pt-12 flex flex-wrap justify-center gap-8 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-primary" />
              <a href="https://wa.me/5511953437682?text=Olá!%20Gostaria%20de%20mais%20informações%20sobre%20a%20consultoria%20online."
                target="_blank"
                rel="noopener noreferrer">(11) 95343-7682</a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-primary" />
              <a
                href="mailto:thiago.toguro90@gmail.com?subject=Consulta%20sobre%20Treinamento&body=Olá%20Thiago,%20gostaria%20de%20mais%20informações%20sobre%20seus%20serviços."
                className="flex items-center"
              >
                <span>thiago.toguro90@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;