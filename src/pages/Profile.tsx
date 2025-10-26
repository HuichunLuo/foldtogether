import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, User, Settings, Heart, Upload, LogOut } from "lucide-react";
import BottomNavbar from "@/components/BottomNavbar";

const Profile = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const handleBackToHome = () => {
    navigate("/");
  };

  if (!user) {
    navigate("/auth");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-800 pb-20">
      {/* 顶部导航栏 */}
      <div className="bg-gray-900 px-4 py-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <Button
            onClick={handleBackToHome}
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white hover:bg-gray-800"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            返回首页
          </Button>
          <h1 className="text-lg font-semibold text-white">我的</h1>
          <div className="w-16"></div> {/* 占位符，保持标题居中 */}
        </div>
      </div>

      {/* 用户信息卡片 */}
      <div className="px-4 py-6">
        <Card className="bg-gray-900 border-gray-700">
          <CardHeader className="text-center">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-white text-xl">
              {user.user_metadata?.name || "用户"}
            </CardTitle>
            <CardDescription className="text-gray-400">
              {user.email}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* 统计信息 */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-gray-800 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">0</div>
                <div className="text-sm text-gray-400">作品</div>
              </div>
              <div className="bg-gray-800 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">0</div>
                <div className="text-sm text-gray-400">收藏</div>
              </div>
              <div className="bg-gray-800 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">0</div>
                <div className="text-sm text-gray-400">关注</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 功能菜单 */}
      <div className="px-4 space-y-4">
        <Card className="bg-gray-900 border-gray-700">
          <CardContent className="p-0">
            <div className="space-y-1">
              <button className="w-full flex items-center px-4 py-4 text-left hover:bg-gray-800 transition-colors">
                <Upload className="w-5 h-5 text-gray-400 mr-3" />
                <span className="text-white">我的作品</span>
              </button>
              <div className="border-t border-gray-700"></div>
              <button className="w-full flex items-center px-4 py-4 text-left hover:bg-gray-800 transition-colors">
                <Heart className="w-5 h-5 text-gray-400 mr-3" />
                <span className="text-white">我的收藏</span>
              </button>
              <div className="border-t border-gray-700"></div>
              <button className="w-full flex items-center px-4 py-4 text-left hover:bg-gray-800 transition-colors">
                <Settings className="w-5 h-5 text-gray-400 mr-3" />
                <span className="text-white">设置</span>
              </button>
              <div className="border-t border-gray-700"></div>
              <button 
                onClick={handleSignOut}
                className="w-full flex items-center px-4 py-4 text-left hover:bg-gray-800 transition-colors"
              >
                <LogOut className="w-5 h-5 text-red-400 mr-3" />
                <span className="text-red-400">退出登录</span>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 底部导航栏 */}
      <BottomNavbar />
    </div>
  );
};

export default Profile;
