import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { toast } from "sonner";
import { ArrowLeft, Eye, EyeOff, Mail, Lock, User, CheckCircle, AlertCircle, HelpCircle } from "lucide-react";
import BottomNavbar from "@/components/BottomNavbar";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [nameError, setNameError] = useState("");
  const { signUp, signIn, resetPassword } = useAuth();
  const navigate = useNavigate();

  // 邮箱验证
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setEmailError("请输入邮箱地址");
      return false;
    }
    if (!emailRegex.test(email)) {
      setEmailError("请输入有效的邮箱地址");
      return false;
    }
    setEmailError("");
    return true;
  };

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

  // 用户名验证
  const validateName = (name: string) => {
    if (!name) {
      setNameError("请输入用户名");
      return false;
    }
    if (name.length < 2) {
      setNameError("用户名至少需要2个字符");
      return false;
    }
    setNameError("");
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 验证表单
      const isEmailValid = validateEmail(email);
      const isPasswordValid = validatePassword(password);
      
      if (!isLogin) {
        const isNameValid = validateName(name);
        if (!isEmailValid || !isPasswordValid || !isNameValid) {
          setLoading(false);
          return;
        }
      } else {
        if (!isEmailValid || !isPasswordValid) {
          setLoading(false);
          return;
        }
      }

      if (isLogin) {
        const { error } = await signIn(email, password);
        if (error) {
          toast.error(error.message);
        } else {
          toast.success("登录成功！");
          navigate("/");
        }
      } else {
        const { error } = await signUp(email, password, name);
        if (error) {
          toast.error(error.message);
        } else {
          toast.success("注册成功！请检查您的邮箱验证邮件");
          navigate("/");
        }
      }
    } catch (error: any) {
      toast.error(error.message || "操作失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (value: string) => {
    setIsLogin(value === "login");
    // 清空错误信息
    setEmailError("");
    setPasswordError("");
    setNameError("");
  };

  return (
    <div className="min-h-screen bg-gray-900 pb-20">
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
          <h1 className="text-lg font-semibold text-white">登录 / 注册</h1>
          <div className="w-16"></div>
        </div>
      </div>

      {/* 登录/注册卡片 */}
      <div className="px-4 py-6">
        <Card className="w-full max-w-md mx-auto bg-gray-800 border-gray-700">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-white">
              折纸
            </CardTitle>
            <CardDescription className="text-gray-400">
              {isLogin ? "欢迎回来，继续您的折纸之旅" : "加入我们，开始您的折纸创作"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={isLogin ? "login" : "signup"} onValueChange={handleTabChange}>
              <TabsList className="grid w-full grid-cols-2 bg-gray-700">
                <TabsTrigger value="login" className="data-[state=active]:bg-gray-600">登录</TabsTrigger>
                <TabsTrigger value="signup" className="data-[state=active]:bg-gray-600">注册</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login" className="mt-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email" className="text-white flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      邮箱
                    </Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError("");
                      }}
                      className={`bg-gray-700 border-gray-600 text-white placeholder-gray-400 ${
                        emailError ? 'border-red-500' : ''
                      }`}
                      required
                    />
                    {emailError && (
                      <Alert className="bg-red-900 border-red-700">
                        <AlertCircle className="h-4 w-4 text-red-300" />
                        <AlertDescription className="text-red-200">
                          {emailError}
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="login-password" className="text-white flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      密码
                    </Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (passwordError) setPasswordError("");
                        }}
                        className={`bg-gray-700 border-gray-600 text-white placeholder-gray-400 pr-10 ${
                          passwordError ? 'border-red-500' : ''
                        }`}
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-gray-400" />
                        ) : (
                          <Eye className="h-4 w-4 text-gray-400" />
                        )}
                      </Button>
                    </div>
                    {passwordError && (
                      <Alert className="bg-red-900 border-red-700">
                        <AlertCircle className="h-4 w-4 text-red-300" />
                        <AlertDescription className="text-red-200">
                          {passwordError}
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                  
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? "登录中..." : "登录"}
                  </Button>
                  
                  <div className="text-center">
                    <Button
                      type="button"
                      variant="link"
                      onClick={() => navigate("/reset-password")}
                      className="text-gray-400 hover:text-white text-sm"
                    >
                      <HelpCircle className="w-4 h-4 mr-1" />
                      忘记密码？
                    </Button>
                  </div>
                </form>
              </TabsContent>
              
              <TabsContent value="signup" className="mt-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signup-name" className="text-white flex items-center gap-2">
                      <User className="w-4 h-4" />
                      用户名
                    </Label>
                    <Input
                      id="signup-name"
                      type="text"
                      placeholder="您的昵称"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (nameError) setNameError("");
                      }}
                      className={`bg-gray-700 border-gray-600 text-white placeholder-gray-400 ${
                        nameError ? 'border-red-500' : ''
                      }`}
                      required
                    />
                    {nameError && (
                      <Alert className="bg-red-900 border-red-700">
                        <AlertCircle className="h-4 w-4 text-red-300" />
                        <AlertDescription className="text-red-200">
                          {nameError}
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-email" className="text-white flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      邮箱
                    </Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError("");
                      }}
                      className={`bg-gray-700 border-gray-600 text-white placeholder-gray-400 ${
                        emailError ? 'border-red-500' : ''
                      }`}
                      required
                    />
                    {emailError && (
                      <Alert className="bg-red-900 border-red-700">
                        <AlertCircle className="h-4 w-4 text-red-300" />
                        <AlertDescription className="text-red-200">
                          {emailError}
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-password" className="text-white flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      密码
                    </Label>
                    <div className="relative">
                      <Input
                        id="signup-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (passwordError) setPasswordError("");
                        }}
                        className={`bg-gray-700 border-gray-600 text-white placeholder-gray-400 pr-10 ${
                          passwordError ? 'border-red-500' : ''
                        }`}
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-gray-400" />
                        ) : (
                          <Eye className="h-4 w-4 text-gray-400" />
                        )}
                      </Button>
                    </div>
                    {passwordError && (
                      <Alert className="bg-red-900 border-red-700">
                        <AlertCircle className="h-4 w-4 text-red-300" />
                        <AlertDescription className="text-red-200">
                          {passwordError}
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                  
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? "注册中..." : "注册"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
            
            {/* 注册提示 */}
            {!isLogin && (
              <Alert className="mt-4 bg-blue-900 border-blue-700">
                <CheckCircle className="h-4 w-4 text-blue-300" />
                <AlertDescription className="text-blue-200">
                  注册后请检查您的邮箱，点击验证链接完成账户激活
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>

      <BottomNavbar />
    </div>
  );
};

export default Auth;