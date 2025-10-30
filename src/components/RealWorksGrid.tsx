import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "./ui/skeleton";
import { useNavigate } from "react-router-dom";
// 移除mock数据导入
import { useAuth } from "@/contexts/AuthContext";
import { isFavorite } from "@/utils/favorites";
import { Bookmark, BookOpen, MoreHorizontal } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Terminal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";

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

// 真实作品卡片组件
const RealWorkCard = ({ work }: { work: Work }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [hasTutorial, setHasTutorial] = useState(false);
  const isFavorited = user ? isFavorite(user.id, work.id) : false;
  
  // 检查作品是否有教程
  useEffect(() => {
    const checkTutorial = async () => {
      try {
        const { data, error } = await supabase
          .from('tutorials')
          .select('id')
          .eq('work_id', work.id)
          .single();
        
        if (error && error.code !== 'PGRST116') { // PGRST116 = no rows found
          console.error('Error checking tutorial:', error);
        } else {
          setHasTutorial(!!data);
        }
      } catch (error) {
        console.error('Error checking tutorial:', error);
      }
    };
    
    checkTutorial();
  }, [work.id]);

  const handleWorkClick = () => {
    // 滚动到页面顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // 导航到作品详情页
    navigate(`/work/${work.id}`);
  };
  
  return (
    <div className="group relative">
      {/* 作品卡片 */}
      <div onClick={handleWorkClick} className="cursor-pointer rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 block">
        <div className="relative overflow-hidden">
          {/* 作品图片 */}
          <img
            src={work.image_url}
            alt={work.title}
            className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              // 如果图片加载失败，显示默认的莫兰迪色系背景
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                parent.innerHTML = `
                  <div class="w-full h-64 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                    <div class="text-center text-gray-600">
                      <div class="text-2xl mb-2">📄</div>
                      <div class="text-sm">${work.title}</div>
                    </div>
                  </div>
                `;
              }
            }}
          />
          
          {/* 收藏标识 */}
          {isFavorited && (
            <div className="absolute top-3 left-3">
              <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center shadow-lg">
                <Bookmark className="w-4 h-4 text-white fill-current" />
              </div>
            </div>
          )}
          
          {/* 中心文字 */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center z-10">
              <div className="text-white/90 text-sm font-medium px-2 drop-shadow-lg">{work.title}</div>
            </div>
          </div>
          
          {/* 悬停时的心形按钮 */}
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <button className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-sm">
              <span className="text-red-500 text-sm">♥</span>
            </button>
          </div>

          {/* 底部装饰渐变 */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>
      </div>

      {/* 省略号下拉菜单 */}
      <div className="absolute -bottom-2 -right-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm flex items-center justify-center transition-all duration-200 group/more shadow-lg">
              <MoreHorizontal className="w-4 h-4 text-white/70 group-hover/more:text-white/90 transition-colors" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-gray-800 border-gray-700 text-white">
            {hasTutorial && (
              <DropdownMenuItem asChild>
                <div 
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    navigate(`/tutorial/${work.id}`);
                  }}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  查看教程
                </div>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem asChild>
              <div 
                onClick={handleWorkClick}
                className="flex items-center gap-2 cursor-pointer"
              >
                <span>查看详情</span>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

const RealWorksGrid = () => {
  const [works, setWorks] = useState<Work[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [useMockData, setUseMockData] = useState(false);

  useEffect(() => {
    fetchWorks();
  }, []);

  const fetchWorks = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log("Fetching works from Supabase...");
      
      // 尝试连接Supabase
      const { data, error } = await supabase
        .from("works")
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
        .order("created_at", { ascending: false });

      console.log("Supabase response:", { data, error });

      if (error) {
        throw error;
      }

      if (data && data.length > 0) {
        console.log("Using Supabase data:", data.length, "works");
        setWorks(data);
        setUseMockData(false);
      } else {
        console.log("Supabase empty, no works available");
        setWorks([]);
        setUseMockData(false);
      }
    } catch (err) {
      console.error("Error fetching works:", err);
      console.log("Supabase error, no data available");
      setWorks([]);
      setUseMockData(false);
      setError("无法加载数据，请检查网络连接");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
        {[...Array(12)].map((_, i) => (
          <Skeleton key={i} className="w-full h-64 break-inside-avoid rounded-2xl" />
        ))}
      </div>
    );
  }

  if (works.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">📄</div>
        <p className="text-lg text-gray-500 mb-2">暂无作品</p>
        <p className="text-sm text-gray-400 mb-6">成为第一个上传作品的创作者吧！</p>
        <Link
          to="/upload"
          className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          上传作品
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* 数据源提示 */}
      {useMockData && (
        <div className="mb-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
          <p className="text-yellow-500 text-sm text-center">
            📝 当前显示模拟数据，请配置Supabase以使用真实数据
          </p>
        </div>
      )}
      
      {/* 作品网格 */}
      <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
        {works.map((work) => (
          <div key={work.id} className="break-inside-avoid">
            <RealWorkCard work={work} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RealWorksGrid;