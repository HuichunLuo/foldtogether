import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Upload, LogOut, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const Navbar = () => {
  const { user, signOut } = useAuth();

return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-lg">
            P
          </div>
          <span className="text-xl font-bold text-primary">
            一纸幻想
          </span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-gray-700 hover:text-primary transition-colors font-medium">
            首页
          </Link>
          <Link to="/tutorials" className="text-gray-700 hover:text-primary transition-colors font-medium">
            教程
          </Link>
          <Link to="/community" className="text-gray-700 hover:text-primary transition-colors font-medium">
            社区
          </Link>
          <Link to="/about" className="text-gray-700 hover:text-primary transition-colors font-medium">
            关于
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link to="/upload">
                <Button size="sm" className="gap-2 bg-primary hover:bg-primary/90 text-white rounded-full px-4 py-2">
                  <Upload className="w-4 h-4" />
                  <span className="hidden md:inline">上传作品</span>
                </Button>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Avatar className="cursor-pointer">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      <User className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => signOut()}>
                    <LogOut className="w-4 h-4 mr-2" />
                    退出登录
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <Link to="/auth">
              <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 py-2">登录 / 注册</Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
