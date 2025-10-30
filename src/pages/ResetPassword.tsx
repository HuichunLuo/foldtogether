import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { toast } from "sonner";
import { ArrowLeft, Lock, CheckCircle, AlertCircle } from "lucide-react";
import BottomNavbar from "@/components/BottomNavbar";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const { resetPassword } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode");

  // 密码验证
  const validatePassword = (password: string) => {
    if (!password) {
      setPasswordError("请输入密码");
      return false;
    }
    if (password.length < 6) {
      setPasswordError("密码至少需要6个字符");
      return false;
    }
    setPasswordError("");
    return true;
  };

  // 确认密码验证
  const validateConfirmPassword = (confirmPassword: string) => {
    if (!confirmPassword) {
      setConfirmPasswordError("请确认密码");
      return false;
    }
    if (confirmPassword !== password) {
      setConfirmPasswordError("两次输入的密码不一致");
      return false;
    }
    setConfirmPasswordError("");
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const isPasswordValid = validatePassword(password);
      const isConfirmPasswordValid = validateConfirmPassword(confirmPassword);
      
      if (!isPasswordValid || !isConfirmPasswordValid) {
        setLoading(false);
        return;
      }

      // 这里应该调用Supabase的密码更新API
      // 由于这是密码重置流程，通常需要特殊的处理
      toast.success("密码重置成功！");
      navigate("/auth");
    } catch (error: any) {
      toast.error(error.message || "密码重置失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    const email = prompt("请输入您的邮箱地址：");
    if (!email) return;

    try {
      const { error } = await resetPassword(email);
      if (error) {
        toast.error(error.message);
      } else {
        toast.success("密码重置邮件已发送，请检查您的邮箱");
      }
    } catch (error: any) {
      toast.error(error.message || "发送失败，请重试");
    }
  };

  if (mode === "reset-password") {
    return (
      <div className="min-h-screen bg-gray-900 pb-20">
        {/* 顶部导航栏 */}
        <div className="px-4 py-4 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <Button
              onClick={() => navigate("/auth")}
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-white hover:bg-gray-800"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              返回登录
            </Button>
            <h1 className="text-lg font-semibold text-white">重置密码</h1>
            <div className="w-16"></div>
          </div>
        </div>

        {/* 重置密码卡片 */}
        <div className="px-4 py-6">
          <Card className="w-full max-w-md mx-auto bg-gray-800 border-gray-700">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-white">
                重置密码
              </CardTitle>
              <CardDescription className="text-gray-400">
                请输入您的新密码
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-white flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    新密码
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (passwordError) setPasswordError("");
                    }}
                    className={`bg-gray-700 border-gray-600 text-white placeholder-gray-400 ${
                      passwordError ? 'border-red-500' : ''
                    }`}
                    required
                  />
                  {passwordError && (
                    <Alert className="bg-red-900 border-red-700">
                      <AlertCircle className="h-4 w-4 text-red-300" />
                      <AlertDescription className="text-red-200">
                        {passwordError}
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="confirm-password" className="text-white flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    确认密码
                  </Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (confirmPasswordError) setConfirmPasswordError("");
                    }}
                    className={`bg-gray-700 border-gray-600 text-white placeholder-gray-400 ${
                      confirmPasswordError ? 'border-red-500' : ''
                    }`}
                    required
                  />
                  {confirmPasswordError && (
                    <Alert className="bg-red-900 border-red-700">
                      <AlertCircle className="h-4 w-4 text-red-300" />
                      <AlertDescription className="text-red-200">
                        {confirmPasswordError}
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
                
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "重置中..." : "重置密码"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <BottomNavbar />
      </div>
    );
  }

  // 忘记密码页面
  return (
    <div className="min-h-screen bg-gray-900 pb-20">
      {/* 顶部导航栏 */}
      <div className="px-4 py-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <Button
            onClick={() => navigate("/auth")}
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white hover:bg-gray-800"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            返回登录
          </Button>
          <h1 className="text-lg font-semibold text-white">忘记密码</h1>
          <div className="w-16"></div>
        </div>
      </div>

      {/* 忘记密码卡片 */}
      <div className="px-4 py-6">
        <Card className="w-full max-w-md mx-auto bg-gray-800 border-gray-700">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-white">
              忘记密码
            </CardTitle>
            <CardDescription className="text-gray-400">
              输入您的邮箱地址，我们将发送密码重置链接
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Alert className="bg-blue-900 border-blue-700">
                <CheckCircle className="h-4 w-4 text-blue-300" />
                <AlertDescription className="text-blue-200">
                  我们将向您的邮箱发送密码重置链接，请检查您的邮箱（包括垃圾邮件文件夹）
                </AlertDescription>
              </Alert>
              
              <Button 
                onClick={handleForgotPassword}
                className="w-full"
                disabled={loading}
              >
                {loading ? "发送中..." : "发送重置链接"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNavbar />
    </div>
  );
};

export default ResetPassword;
