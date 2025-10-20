import { Award, Target, TrendingUp } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Target,
      title: "Consultoria Online",
      description: "Treinos personalizados online adaptados aos seus objetivos e rotina"
    },
    {
      icon: TrendingUp,
      title: "Acompanhamento Digital",
      description: "Suporte contínuo via WhatsApp com ajustes frequentes nos treinos"
    },
    {
      icon: Award,
      title: "Experiência Comprovada",
      description: "Especialista em hipertrofia e emagrecimento com resultados reais"
    }
  ];

  return (
    <section className="py-20 bg-background" id="sobre">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Sobre <span className="text-primary">Thiago Santana</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          </div>

          {/* Education */}
          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-lg mb-12 animate-slide-up border border-border/50">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-card-foreground mb-2">Formação Profissional</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Formado em <span className="font-semibold text-foreground">Educação Física</span> pela 
                  Universidade Nove de Julho, com cursos de especialização na área de 
                  <span className="font-semibold text-primary"> treinamento, hipertrofia e emagrecimento</span>.
                </p>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-card rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 border border-border/50 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <h4 className="text-xl font-bold text-card-foreground mb-2">{feature.title}</h4>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
