import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BottomNavbar from "@/components/BottomNavbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Search } from "lucide-react";

const SimpleSearchPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Search query:", searchQuery);
    // 简单的搜索功能
  };

  return (
    <div className="min-h-screen bg-gray-900 pb-16">
      {/* 顶部导航栏 */}
      <div className="px-4 py-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <Button
            onClick={() => navigate("/")}
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white hover:bg-gray-800"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            返回首页
          </Button>
          <h1 className="text-lg font-semibold text-white">搜索作品</h1>
          <div className="w-16"></div>
        </div>
      </div>

      {/* 搜索内容 */}
      <div className="px-4 py-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-8">
            <h2 className="text-2xl text-white mb-4">搜索折纸作品</h2>
            
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="搜索作品标题、作者或标签..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                />
                <Button type="submit" size="icon">
                  <Search className="w-5 h-5" />
                </Button>
              </div>
            </form>

            <div className="mt-8">
              <p className="text-gray-400 text-center">
                搜索功能正在开发中...
              </p>
              <p className="text-gray-500 text-center text-sm mt-2">
                当前搜索词: {searchQuery || "无"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNavbar />
    </div>
  );
};

export default SimpleSearchPage;
