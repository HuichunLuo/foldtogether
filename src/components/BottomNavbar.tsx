import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Home, Upload, User, Heart, Search, Smartphone } from "lucide-react";

const BottomNavbar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-gray-900 px-4 py-2">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {/* 首页 */}
        <Link 
          to="/" 
          className={`flex items-center justify-center py-3 px-4 rounded-lg transition-colors ${
            isActive('/') ? 'text-primary' : 'text-gray-400 hover:text-white'
          }`}
        >
          <Home className="w-6 h-6" />
        </Link>

        {/* 搜索 */}
        <Link 
          to="/search" 
          className={`flex items-center justify-center py-3 px-4 rounded-lg transition-colors ${
            isActive('/search') ? 'text-primary' : 'text-gray-400 hover:text-white'
          }`}
        >
          <Search className="w-6 h-6" />
        </Link>

        {/* 上传 */}
        <Link 
          to="/upload" 
          className={`flex items-center justify-center py-3 px-4 rounded-lg transition-colors ${
            isActive('/upload') ? 'text-primary' : 'text-gray-400 hover:text-white'
          }`}
        >
          <Upload className="w-6 h-6" />
        </Link>

        {/* 收藏 */}
        <Link 
          to="/favorites" 
          className={`flex items-center justify-center py-3 px-4 rounded-lg transition-colors ${
            isActive('/favorites') ? 'text-primary' : 'text-gray-400 hover:text-white'
          }`}
        >
          <Heart className="w-6 h-6" />
        </Link>

        {/* 移动端访问 */}
        <Link 
          to="/mobile" 
          className={`flex items-center justify-center py-3 px-4 rounded-lg transition-colors ${
            isActive('/mobile') ? 'text-primary' : 'text-gray-400 hover:text-white'
          }`}
        >
          <Smartphone className="w-6 h-6" />
        </Link>

        {/* 个人中心 */}
        <Link 
          to={user ? "/profile" : "/auth"} 
          className={`flex items-center justify-center py-3 px-4 rounded-lg transition-colors ${
            isActive('/profile') || isActive('/auth') ? 'text-primary' : 'text-gray-400 hover:text-white'
          }`}
        >
          <User className="w-6 h-6" />
        </Link>
      </div>
    </nav>
  );
};

export default BottomNavbar;
