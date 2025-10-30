import { useState, useEffect } from "react";
import BottomNavbar from "@/components/BottomNavbar";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

const SimpleHome = () => {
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

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 pb-16">
      {/* 简化的标题区域 */}
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold text-white text-center">折纸</h1>
        <p className="text-sm text-gray-300 text-center mt-1">梦与折叠的幻想世界</p>
      </div>

      {/* 测试内容 */}
      <div className="px-4 py-6">
        <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-sm p-8">
          <h2 className="text-xl text-white mb-4">首页测试</h2>
          <p className="text-gray-300 mb-4">
            如果您能看到这个页面，说明首页组件正常工作。
          </p>
          <p className="text-gray-400 text-sm">
            当前时间: {new Date().toLocaleString()}
          </p>
        </div>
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

export default SimpleHome;