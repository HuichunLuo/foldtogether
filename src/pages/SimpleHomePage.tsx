import React from "react";
import BottomNavbar from "@/components/BottomNavbar";

const SimpleHomePage = () => {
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
          <div className="mt-4">
            <button 
              onClick={() => alert('按钮点击成功！')}
              className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg"
            >
              测试按钮
            </button>
          </div>
        </div>
      </div>

      {/* 底部导航栏 */}
      <BottomNavbar />
    </div>
  );
};

export default SimpleHomePage;
