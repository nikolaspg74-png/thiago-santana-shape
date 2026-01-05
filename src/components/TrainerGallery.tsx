import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";
import trainer4 from "@/assets/trainer-4.jpg";
import trainer5 from "@/assets/trainer-5.jpg";
import trainer6 from "@/assets/trainer-6.jpg";
import trainer7 from "@/assets/trainer-7.jpg";
import trainer8 from "@/assets/trainer-8.jpg";
import trainer9 from "@/assets/trainer-9.jpg";
import trainer10 from "@/assets/trainer-10.jpg";
import trainer11 from "@/assets/trainer-11.jpg";
import trainer12 from "@/assets/trainer-12.jpg";


const TrainerGallery = () => {
  const images = [
    {
      src: trainer1,
      alt: "Thiago Santana treinando com aluno"
    },
    {
      src: trainer2,
      alt: "Thiago Santana executando exercício"
    },
    {
      src: trainer3,
      alt: "Thiago Santana orientando aluno"
    },
    {
      src: trainer4,
      alt: "Thiago Santana orientando treino personalizado"
    },
    {
      src: trainer5,
      alt: "Thiago Santana em treino de força"
    },
    {
      src: trainer6,
      alt: "Thiago Santana planejando treino online"
    }
  ];

  return (
    <section className="py-20 bg-background" id="treinos">
      <div className="container px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Treinamento <span className="text-primary">Profissional</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Acompanhamento personalizado em cada etapa do seu treino
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {images.map((image, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="aspect-square overflow-hidden">
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainerGallery;
