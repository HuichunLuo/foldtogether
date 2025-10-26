import { useState } from "react";
import BottomNavbar from "@/components/BottomNavbar";
import SimpleMorandiGrid from "@/components/SimpleMacaronGrid";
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
    <div className="min-h-screen bg-gray-900 pb-16">
      {/* 简化的标题区域 */}
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold text-white text-center">折纸</h1>
        <p className="text-sm text-gray-300 text-center mt-1">梦与折叠的幻想世界</p>
      </div>

      {/* Masonry Grid */}
      <div className="px-4 py-6">
        <SimpleMorandiGrid />
      </div>

      {/* 底部导航栏 */}
      <BottomNavbar />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Button
          onClick={scrollToTop}
          size="icon"
          className="fixed bottom-24 right-4 rounded-full z-40 bg-primary hover:bg-primary/90 text-white shadow-lg hover:scale-110 transition-all"
        >
          <ArrowUp className="w-5 h-5" />
        </Button>
      )}
    </div>
  );
};

export default Home;
