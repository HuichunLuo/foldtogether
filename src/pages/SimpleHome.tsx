import { useState } from "react";
import BottomNavbar from "@/components/BottomNavbar";

const SimpleHome = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  const handleScroll = () => {
    if (window.scrollY > 400) {
      setShowScrollTop(true);
    } else {
      setShowScrollTop(false);
    }
  };

  useState(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  });

  // 简单的模拟作品数据
  const mockWorks = [
    { id: '1', title: '樱花折纸', imageUrl: 'https://picsum.photos/300/200?random=1', author: '折纸大师', views: 123 },
    { id: '2', title: '千纸鹤', imageUrl: 'https://picsum.photos/300/250?random=2', author: '纸艺师', views: 456 },
    { id: '3', title: '玫瑰花', imageUrl: 'https://picsum.photos/300/180?random=3', author: '创意达人', views: 789 },
    { id: '4', title: '蝴蝶', imageUrl: 'https://picsum.photos/300/220?random=4', author: '手工爱好者', views: 234 },
    { id: '5', title: '莲花', imageUrl: 'https://picsum.photos/300/190?random=5', author: '艺术创作者', views: 567 },
    { id: '6', title: '星星', imageUrl: 'https://picsum.photos/300/210?random=6', author: '折纸新手', views: 345 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* 简化的标题区域 */}
      <div className="bg-white px-4 py-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900 text-center">一纸幻想</h1>
        <p className="text-sm text-gray-500 text-center mt-1">发现美丽的折纸艺术</p>
      </div>

      {/* 简单的作品网格 */}
      <div className="px-4 py-6">
        <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
          {mockWorks.map((work) => (
            <div key={work.id} className="break-inside-avoid">
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer">
                <img
                  src={work.imageUrl}
                  alt={work.title}
                  className="w-full h-auto object-cover"
                />
                <div className="p-3">
                  <h3 className="font-medium text-sm text-gray-900 line-clamp-2 mb-2">{work.title}</h3>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{work.author}</span>
                    <span>{work.views} 次浏览</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 底部导航栏 */}
      <BottomNavbar />

      {/* 滚动到顶部按钮 */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-24 right-4 w-12 h-12 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg hover:scale-110 transition-all z-40"
        >
          ↑
        </button>
      )}
    </div>
  );
};

export default SimpleHome;
