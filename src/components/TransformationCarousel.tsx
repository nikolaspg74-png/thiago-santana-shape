import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import transformation1 from "@/assets/transformation-1.jpg";
import transformation2 from "@/assets/transformation-2.jpg";
import transformation3 from "@/assets/transformation-3.jpg";
import transformation4 from "@/assets/transformation-4.jpg";
import transformation5 from "@/assets/transformation-5.jpg";
import transformation7 from "@/assets/trainer-7.jpeg";
import transformation8 from "@/assets/trainer-8.jpeg";
import transformation9 from "@/assets/trainer-9.jpeg";
import transformation10 from "@/assets/trainer-10.jpeg";
import transformation11 from "@/assets/trainer-11.jpeg";
import transformation12 from "@/assets/trainer-12.jpeg";

const TransformationCarousel = () => {
  const transformations = [
    {
      image: transformation1,
      title: "Hipertrofia Muscular",
      description: "Ganho de massa muscular e definição"
    },
    {
      image: transformation2,
      title: "Emagrecimento Saudável",
      description: "Perda de peso com manutenção de massa magra"
    },
    {
      image: transformation3,
      title: "Recomposição Corporal",
      description: "Transformação completa do corpo"
    },
    {
      image: transformation4,
      title: "Transformação Completa",
      description: "Resultados reais com consultoria online"
    },
    {
      image: transformation5,
      title: "Evolução Constante",
      description: "Acompanhamento personalizado online"
    },  {
      image: transformation7,
      title: "Evolução Constante",
      description: "Acompanhamento personalizado online"
    },  {
      image: transformation8,
      title: "Evolução Constante",
      description: "Acompanhamento personalizado online"
    } , {
      image: transformation9,
      title: "Evolução Constante",
      description: "Acompanhamento personalizado online"
    } , {
      image: transformation10,
      title: "Evolução Constante",
      description: "Acompanhamento personalizado online"
    }
    , {
      image: transformation11,
      title: "Evolução Constante",
      description: "Acompanhamento personalizado online"
    }, {
      image: transformation12,
      title: "Evolução Constante",
      description: "Acompanhamento personalizado online"
    }
  ];

  return (
    <section className="py-20 bg-muted/20" id="resultados">
      <div className="container px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Resultados <span className="text-primary">Comprovados</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Confira as transformações reais de quem treina comigo
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Carousel className="w-full" opts={{ loop: true }}>
            <CarouselContent>
              {transformations.map((transformation, index) => (
                <CarouselItem key={index}>
                  <div className="p-2 md:p-4">
                    <div className="bg-card rounded-2xl overflow-hidden shadow-2xl border border-border">
                      <div className="relative">
                        <div className="w-full h-[400px] md:h-[600px] flex items-center justify-center bg-muted/20">
                          <img
                            src={transformation.image}
                            alt={transformation.title}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 text-center">
                          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                            {transformation.title}
                          </h3>
                          <p className="text-base md:text-lg text-muted-foreground">
                            {transformation.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4 bg-primary hover:bg-primary/90 text-primary-foreground border-none" />
            <CarouselNext className="right-4 bg-primary hover:bg-primary/90 text-primary-foreground border-none" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default TransformationCarousel;
