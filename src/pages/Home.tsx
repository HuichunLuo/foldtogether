import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MasonryGrid from "@/components/MasonryGrid";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

const Home = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  const handleScroll = () => {
    if (window.scrollY > 400) {
      setShowScrollTop(true);
    } else {
      setShowScrollTop(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useState(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Background Glow Effects */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-float"></div>
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[100px] animate-float" style={{ animationDelay: '1s' }}></div>
        
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-6xl md:text-8xl font-bold mb-8 animate-fold-in">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              一纸一世界
            </span>
          </h1>
          <p className="text-2xl md:text-3xl text-foreground/80 mb-4 max-w-3xl mx-auto animate-fold-in font-light" style={{ animationDelay: "0.1s" }}>
            梦与折叠的艺术
          </p>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto animate-fold-in" style={{ animationDelay: "0.2s" }}>
            探索、分享与创造属于您的折纸幻想世界
          </p>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <MasonryGrid />
        </div>
      </section>

      <Footer />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Button
          onClick={scrollToTop}
          size="icon"
          variant="glass"
          className="fixed bottom-8 right-8 rounded-full z-50 hover:scale-110 transition-all shadow-[var(--shadow-card)]"
        >
          <ArrowUp className="w-5 h-5" />
        </Button>
      )}
    </div>
  );
};

export default Home;
