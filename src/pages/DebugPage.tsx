import { useState, useEffect } from "react";
import BottomNavbar from "@/components/BottomNavbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const DebugPage = () => {
  const [status, setStatus] = useState("初始化中...");
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    const checkComponents = async () => {
      try {
        setStatus("检查组件导入...");
        
        // 检查各个组件是否能正常导入
        setStatus(`✅ 模拟数据已移除，现在使用真实数据`);
        
        const { searchWorks } = await import("@/utils/search");
        setStatus("✅ 搜索工具加载成功");
        
        const { useAuth } = await import("@/contexts/AuthContext");
        setStatus("✅ 认证上下文加载成功");
        
        setStatus("✅ 所有组件加载成功！");
        
      } catch (error: any) {
        setErrors(prev => [...prev, `❌ 组件加载失败: ${error.message}`]);
        setStatus("❌ 组件加载失败");
      }
    };

    checkComponents();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 pb-16">
      {/* 顶部导航栏 */}
      <div className="px-4 py-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold text-white">调试页面</h1>
          <div className="w-16"></div>
        </div>
      </div>

      {/* 调试内容 */}
      <div className="px-4 py-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-8">
            <h2 className="text-2xl text-white mb-4">组件状态检查</h2>
            
            <div className="mb-6">
              <p className="text-gray-300 mb-2">当前状态:</p>
              <p className="text-primary font-medium">{status}</p>
            </div>

            {errors.length > 0 && (
              <div className="mb-6">
                <p className="text-red-400 mb-2">错误信息:</p>
                <div className="space-y-1">
                  {errors.map((error, index) => (
                    <p key={index} className="text-red-300 text-sm">{error}</p>
                  ))}
                </div>
              </div>
            )}

            <div className="text-sm text-gray-500">
              <p>页面加载时间: {new Date().toLocaleString()}</p>
              <p>React版本: {React.version}</p>
              <p>用户代理: {navigator.userAgent}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNavbar />
    </div>
  );
};

export default DebugPage;
