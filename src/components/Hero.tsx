import { Button } from "@/components/ui/button";
import { Instagram, MessageCircle, CreditCard } from "lucide-react";
import trainerImage from "@/assets/trainer-1.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-primary/10">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/50 via-background to-accent/20" />

      {/* Content */}
      <div className="container relative z-10 px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
              Transforme seu corpo com
              <span className="block text-primary mt-2">Consultoria Online</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
              Treinos personalizados online com acompanhamento profissional de qualquer lugar. Especialista em hipertrofia e emagrecimento.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                asChild
              >
                <a
                  href="https://wa.me/5511953437682?text=Olá!%20Gostaria%20de%20mais%20informações%20sobre%20a%20consultoria%20online."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center"
                >
                  <MessageCircle className="mr-2 h-5 w-5" color="green" />
                  Consultoria online
                </a>
              </Button>
              
              {/* Novo Botão do Mercado Pago */}
              {/* <Button
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white font-bold text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-0"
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

              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold text-lg px-8 py-6 transition-all duration-300 hover:scale-105 bg-background/50 backdrop-blur-sm"
                asChild
              >
                <a
                  href="https://www.instagram.com/thiagopersonal52/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center"
                >
                  <Instagram className="mr-2 h-5 w-5" />
                  Siga no Instagram
                </a>
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-scale-in">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={trainerImage}
                alt="Personal Trainer Thiago Santana"
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-8 py-4 rounded-full shadow-lg">
              <p className="font-bold text-lg whitespace-nowrap">+100 Alunos Transformados</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
    </section>
  );
};

export default Hero;