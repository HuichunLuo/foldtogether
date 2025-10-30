import { useState } from "react";
import BottomNavbar from "@/components/BottomNavbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const TestPage = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-900 pb-16">
      {/* 顶部导航栏 */}
      <div className="px-4 py-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold text-white">测试页面</h1>
          <div className="w-16"></div>
        </div>
      </div>

      {/* 测试内容 */}
      <div className="px-4 py-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl text-white mb-4">React 渲染测试</h2>
            <p className="text-gray-300 mb-6">
              如果您能看到这个页面，说明React组件正常工作。
            </p>
            
            <div className="mb-6">
              <p className="text-gray-400 mb-2">计数器测试:</p>
              <div className="text-4xl font-bold text-primary mb-4">{count}</div>
              <Button 
                onClick={() => setCount(count + 1)}
                className="bg-primary hover:bg-primary/90 text-white"
              >
                点击 +1
              </Button>
            </div>

            <div className="text-sm text-gray-500">
              <p>当前时间: {new Date().toLocaleString()}</p>
              <p>页面状态: 正常运行</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNavbar />
    </div>
  );
};

export default TestPage;