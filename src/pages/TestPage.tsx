const TestPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-4xl font-bold text-center text-gray-900 mb-8">
        测试页面
      </h1>
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">基本功能测试</h2>
          <p className="text-gray-600 mb-4">
            如果您能看到这个页面，说明 React 应用正在正常运行。
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-red-100 p-4 rounded-lg text-center">
              <div className="text-2xl mb-2">🌸</div>
              <div className="text-sm font-medium">樱花折纸</div>
            </div>
            <div className="bg-blue-100 p-4 rounded-lg text-center">
              <div className="text-2xl mb-2">🕊️</div>
              <div className="text-sm font-medium">千纸鹤</div>
            </div>
            <div className="bg-pink-100 p-4 rounded-lg text-center">
              <div className="text-2xl mb-2">🌹</div>
              <div className="text-sm font-medium">玫瑰花</div>
            </div>
            <div className="bg-green-100 p-4 rounded-lg text-center">
              <div className="text-2xl mb-2">🦋</div>
              <div className="text-sm font-medium">蝴蝶</div>
            </div>
            <div className="bg-purple-100 p-4 rounded-lg text-center">
              <div className="text-2xl mb-2">🪷</div>
              <div className="text-sm font-medium">莲花</div>
            </div>
            <div className="bg-yellow-100 p-4 rounded-lg text-center">
              <div className="text-2xl mb-2">⭐</div>
              <div className="text-sm font-medium">星星</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">状态检查</h2>
          <div className="space-y-2">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
              <span className="text-gray-700">React 组件渲染正常</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
              <span className="text-gray-700">Tailwind CSS 样式正常</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
              <span className="text-gray-700">TypeScript 编译正常</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestPage;
