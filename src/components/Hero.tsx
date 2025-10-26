import { Button } from "@/components/ui/button";
import heroImage from "@/assets/origami-hero.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background"></div>
      </div>
      
      <div className="container mx-auto px-4 z-10 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fold-in">
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            折纸艺术
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fold-in" style={{ animationDelay: '0.2s' }}>
          将一张纸变成无限可能
        </p>
        <p className="text-lg text-muted-foreground mb-12 max-w-xl mx-auto animate-fold-in" style={{ animationDelay: '0.3s' }}>
          探索传统折纸艺术的魅力，从简单的纸鹤到复杂的立体造型
        </p>
        <div className="flex gap-4 justify-center animate-fold-in" style={{ animationDelay: '0.4s' }}>
          <Button size="lg" className="text-lg px-8">
            浏览教程
          </Button>
          <Button size="lg" variant="outline" className="text-lg px-8">
            作品展示
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
