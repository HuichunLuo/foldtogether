import { Card } from "@/components/ui/card";
import cranePink from "@/assets/crane-pink.jpg";
import lotusGreen from "@/assets/lotus-green.jpg";
import butterflyBlue from "@/assets/butterfly-blue.jpg";

const Gallery = () => {
  const artworks = [
    { image: cranePink, title: "优雅纸鹤", artist: "传统作品" },
    { image: lotusGreen, title: "盛开荷花", artist: "现代改良" },
    { image: butterflyBlue, title: "翩翩蝴蝶", artist: "创意设计" },
  ];

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              作品画廊
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            欣赏精美的折纸艺术作品
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {artworks.map((artwork, index) => (
            <Card 
              key={index}
              className="group overflow-hidden hover:shadow-2xl transition-all duration-500 animate-fold-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="aspect-square overflow-hidden">
                <img 
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-2 transition-all duration-700"
                />
              </div>
              <div className="p-6 bg-gradient-to-b from-card to-muted/10">
                <h3 className="text-xl font-bold mb-1">{artwork.title}</h3>
                <p className="text-muted-foreground">{artwork.artist}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
