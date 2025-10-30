import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import BottomNavbar from "@/components/BottomNavbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Heart, Bookmark } from "lucide-react";
import { getFavoriteCount } from "@/utils/favorites";
import { supabase } from "@/integrations/supabase/client";

interface Work {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  views: number | null;
  tags: string[] | null;
  created_at: string | null;
  profiles: {
    id: string;
    name: string;
    avatar_url: string | null;
  };
}

const Favorites = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [favoriteWorks, setFavoriteWorks] = useState<Work[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadFavorites();
    }
  }, [user]);

  const loadFavorites = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      // 获取用户收藏的作品ID列表 - 使用正确的存储格式
      const favorites = JSON.parse(localStorage.getItem(`favorites_${user.id}`) || '[]');
      const userFavorites = favorites.map((fav: any) => fav.work_id);
      
      console.log('User favorites:', userFavorites); // 调试日志
      
      if (userFavorites.length === 0) {
        setFavoriteWorks([]);
        return;
      }

      // 从Supabase获取收藏的作品详情
      const { data, error } = await supabase
        .from('works')
        .select(`
          id,
          title,
          description,
          image_url,
          views,
          tags,
          created_at,
          profiles (
            id,
            name,
            avatar_url
          )
        `)
        .in('id', userFavorites)
        .order('created_at', { ascending: false });

      console.log('Supabase data:', data); // 调试日志
      console.log('Supabase error:', error); // 调试日志

      if (error) {
        console.error('Error fetching favorite works:', error);
        setFavoriteWorks([]);
      } else {
        setFavoriteWorks(data || []);
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
      setFavoriteWorks([]);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-900 pb-16">
        <div className="px-4 py-4 border-b border-gray-700">
          <Skeleton className="h-8 w-32" />
        </div>
        <div className="px-4 py-6 space-y-4">
          <Skeleton className="w-full h-48 rounded-2xl" />
          <Skeleton className="w-full h-48 rounded-2xl" />
          <Skeleton className="w-full h-48 rounded-2xl" />
        </div>
        <BottomNavbar />
      </div>
    );
  }

  if (!user) {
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
            <h1 className="text-lg font-semibold text-white">我的收藏</h1>
            <div className="w-16"></div>
          </div>
        </div>

        {/* 未登录提示 */}
        <div className="container mx-auto px-4 py-6 max-w-3xl">
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-8 text-center">
              <Heart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h2 className="text-2xl text-white mb-4">请先登录</h2>
              <p className="text-gray-400 mb-6">
                登录后即可查看您的收藏作品
              </p>
              <Button 
                onClick={() => navigate("/auth")}
                className="w-full bg-primary hover:bg-primary/90"
              >
                去登录
              </Button>
            </CardContent>
          </Card>
        </div>
        <BottomNavbar />
      </div>
    );
  }

  const favoriteCount = getFavoriteCount(user.id);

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
          <h1 className="text-lg font-semibold text-white">我的收藏</h1>
          <div className="w-16"></div>
        </div>
      </div>

      {/* 收藏统计 */}
      <div className="px-4 py-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Bookmark className="w-6 h-6 text-yellow-500" />
              <div>
                <h2 className="text-lg font-semibold text-white">我的收藏</h2>
                <p className="text-sm text-gray-400">共收藏了 {favoriteCount} 个作品</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 收藏作品列表 */}
      <div className="px-4 py-6">
        {favoriteWorks.length === 0 ? (
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-8 text-center">
              <Heart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h2 className="text-2xl text-white mb-4">还没有收藏作品</h2>
              <p className="text-gray-400 mb-6">
                去发现一些喜欢的作品并收藏它们吧
              </p>
              <Button 
                onClick={() => navigate("/")}
                className="w-full bg-primary hover:bg-primary/90"
              >
                去发现作品
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
            {favoriteWorks.map((work) => (
              <div key={work.id} className="break-inside-avoid">
                <Card 
                  className="bg-gray-800 border-gray-700 cursor-pointer hover:shadow-lg transition-all duration-300"
                  onClick={() => navigate(`/work/${work.id}`)}
                >
                  <div className="relative group">
                    <img
                      src={work.image_url}
                      alt={work.title}
                      className="w-full rounded-t-2xl object-cover"
                      style={{ height: `${Math.random() * 200 + 200}px` }}
                      onError={(e) => {
                        e.currentTarget.src = `https://via.placeholder.com/300x400/D4C4B0/FFFFFF?text=${encodeURIComponent(work.title)}`;
                      }}
                    />
                    
                    {/* 收藏标识 */}
                    <div className="absolute top-3 right-3">
                      <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center">
                        <Bookmark className="w-4 h-4 text-white fill-current" />
                      </div>
                    </div>

                    {/* 悬停效果 */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 rounded-t-2xl"></div>
                  </div>
                  
                  <CardContent className="p-4">
                    <h3 className="text-white font-medium text-sm mb-2 line-clamp-2">
                      {work.title}
                    </h3>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>{work.profiles.name}</span>
                      <span>{work.views || 0} 次浏览</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNavbar />
    </div>
  );
};

export default Favorites;