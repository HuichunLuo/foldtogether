import React from "react";

const NoAuthHomePage = () => {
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
          <h2 className="text-xl text-white mb-4">首页测试 - 无认证</h2>
          <p className="text-gray-300 mb-4">
            如果您能看到这个页面，说明React组件正常工作。
          </p>
          <p className="text-gray-400 text-sm">
            当前时间: {new Date().toLocaleString()}
          </p>
          <div className="mt-4">
            <button 
              onClick={() => alert('按钮点击成功！')}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
            >
              测试按钮
            </button>
          </div>
        </div>
      </div>

      {/* 简单的导航 */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-gray-900 px-4 py-2">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <a href="/" className="text-white">首页</a>
          <a href="/search" className="text-gray-400">搜索</a>
          <a href="/test" className="text-gray-400">测试</a>
        </div>
      </div>
    </div>
  );
};

export default NoAuthHomePage;
