import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { ArrowLeft, User, Settings, Heart, Upload, LogOut, Edit, Camera, Mail, Calendar, Shield } from "lucide-react";
import BottomNavbar from "@/components/BottomNavbar";

const Profile = () => {
  const { user, signOut, updateProfile, authLoading } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.user_metadata?.name || "");
  const [loading, setLoading] = useState(false);

  const handleSignOut = async () => {
    try {
      await signOut();
      toast.success("已退出登录");
      navigate("/");
    } catch (error) {
      toast.error("退出登录失败");
    }
  };

  const handleBackToHome = () => {
    navigate("/");
  };

  const handleUpdateProfile = async () => {
    if (!editName.trim()) {
      toast.error("用户名不能为空");
      return;
    }

    setLoading(true);
    try {
      const { error } = await updateProfile({ name: editName });
      if (error) {
        toast.error(error.message);
      } else {
        toast.success("个人信息更新成功");
        setIsEditing(false);
      }
    } catch (error: any) {
      toast.error(error.message || "更新失败");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setEditName(user?.user_metadata?.name || "");
    setIsEditing(false);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white">加载中...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-900 pb-16 flex flex-col items-center justify-center text-white">
        <h1 className="text-2xl font-bold mb-4">请先登录</h1>
        <p className="text-gray-400 mb-8">登录后即可查看您的个人资料。</p>
        <Button onClick={() => navigate("/auth")} className="bg-primary hover:bg-primary/90 text-white">
          去登录
        </Button>
        <div className="mt-8">
          <Button
            onClick={() => navigate("/")}
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white hover:bg-gray-800"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            返回首页
          </Button>
        </div>
        <BottomNavbar />
      </div>
    );
  }

  const userInitials = (user.user_metadata?.name || user.email || "U").charAt(0).toUpperCase();
  const joinDate = new Date(user.created_at).toLocaleDateString('zh-CN');

  return (
    <div className="min-h-screen bg-gray-900 pb-16">
      {/* 顶部导航栏 */}
      <div className="px-4 py-4 border-b border-gray-700">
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
          <div className="w-16"></div>
        </div>
      </div>

      {/* 用户信息卡片 */}
      <div className="px-4 py-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="text-center">
            <div className="relative inline-block">
              <Avatar className="w-20 h-20 mx-auto mb-4">
                <AvatarImage src={user.user_metadata?.avatar_url} />
                <AvatarFallback className="bg-primary text-white text-xl">
                  {userInitials}
                </AvatarFallback>
              </Avatar>
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    size="icon"
                    className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-primary hover:bg-primary/90"
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-gray-800 border-gray-700">
                  <DialogHeader>
                    <DialogTitle className="text-white">更换头像</DialogTitle>
                    <DialogDescription className="text-gray-400">
                      头像功能即将推出，敬请期待！
                    </DialogDescription>
                  </DialogHeader>
                </DialogContent>
              </Dialog>
            </div>
            
            <div className="space-y-2">
              {isEditing ? (
                <div className="space-y-2">
                  <Input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="bg-gray-700 border-gray-600 text-white text-center text-xl font-bold"
                    placeholder="请输入用户名"
                  />
                  <div className="flex gap-2 justify-center">
                    <Button
                      size="sm"
                      onClick={handleUpdateProfile}
                      disabled={loading}
                      className="bg-primary hover:bg-primary/90"
                    >
                      {loading ? "保存中..." : "保存"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleCancelEdit}
                      className="border-gray-600 text-gray-300 hover:bg-gray-700"
                    >
                      取消
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <CardTitle className="text-white text-xl flex items-center justify-center gap-2">
                    {user.user_metadata?.name || "用户"}
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setIsEditing(true)}
                      className="text-gray-400 hover:text-white hover:bg-gray-700"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                  </CardTitle>
                  <CardDescription className="text-gray-400 flex items-center justify-center gap-1">
                    <Mail className="w-4 h-4" />
                    {user.email}
                  </CardDescription>
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    加入时间：{joinDate}
                  </div>
                </div>
              )}
            </div>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {/* 用户状态 */}
            <div className="flex justify-center">
              <Badge variant="secondary" className="bg-green-900 text-green-200 border-green-700">
                <Shield className="w-3 h-3 mr-1" />
                已验证用户
              </Badge>
            </div>

            {/* 统计信息 */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-gray-700 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">0</div>
                <div className="text-sm text-gray-400">作品</div>
              </div>
              <div className="bg-gray-700 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">0</div>
                <div className="text-sm text-gray-400">收藏</div>
              </div>
              <div className="bg-gray-700 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">0</div>
                <div className="text-sm text-gray-400">关注</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 功能菜单 */}
      <div className="px-4 space-y-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-0">
            <div className="space-y-1">
              <button 
                onClick={() => navigate("/upload")}
                className="w-full flex items-center px-4 py-4 text-left hover:bg-gray-700 transition-colors"
              >
                <Upload className="w-5 h-5 text-gray-400 mr-3" />
                <span className="text-white">我的作品</span>
              </button>
              <Separator className="bg-gray-700" />
              <button 
                onClick={() => navigate("/favorites")}
                className="w-full flex items-center px-4 py-4 text-left hover:bg-gray-700 transition-colors"
              >
                <Heart className="w-5 h-5 text-gray-400 mr-3" />
                <span className="text-white">我的收藏</span>
              </button>
              <Separator className="bg-gray-700" />
              <button className="w-full flex items-center px-4 py-4 text-left hover:bg-gray-700 transition-colors">
                <Settings className="w-5 h-5 text-gray-400 mr-3" />
                <span className="text-white">设置</span>
              </button>
            </div>
          </CardContent>
        </Card>

        {/* 账户操作 */}
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-0">
            <div className="space-y-1">
              <button 
                onClick={() => navigate("/reset-password")}
                className="w-full flex items-center px-4 py-4 text-left hover:bg-gray-700 transition-colors"
              >
                <Shield className="w-5 h-5 text-gray-400 mr-3" />
                <span className="text-white">修改密码</span>
              </button>
              <Separator className="bg-gray-700" />
              <button 
                onClick={handleSignOut}
                className="w-full flex items-center px-4 py-4 text-left hover:bg-gray-700 transition-colors"
              >
                <LogOut className="w-5 h-5 text-red-400 mr-3" />
                <span className="text-red-400">退出登录</span>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNavbar />
    </div>
  );
};

export default Profile;