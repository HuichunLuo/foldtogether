import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import BottomNavbar from "@/components/BottomNavbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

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

const SearchPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Work[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  // 搜索函数
  const performSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      setHasSearched(false);
      return;
    }

    setLoading(true);
    try {
      console.log("Searching for:", query);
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
        .ilike('title', `%${query}%`)
        .order("created_at", { ascending: false });

      console.log("Search result:", { data, error });
      if (error) {
        console.error("Search error:", error);
        setSearchResults([]);
      } else {
        console.log("Found works:", data?.length || 0);
        setSearchResults(data || []);
      }
    } catch (err) {
      console.error("Search error:", err);
      setSearchResults([]);
    } finally {
      setLoading(false);
      setHasSearched(true);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(searchQuery);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    // 实时搜索（可选）
    if (value.trim()) {
      performSearch(value);
    } else {
      setSearchResults([]);
      setHasSearched(false);
    }
  };

  // 作品卡片组件
  const WorkCard = ({ work }: { work: Work }) => (
    <div className="group relative">
      <div className="cursor-pointer rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 block">
        <div className="relative overflow-hidden">
          <img
            src={work.image_url}
            alt={work.title}
            className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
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
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center z-10">
              <div className="text-white/90 text-sm font-medium px-2 drop-shadow-lg">{work.title}</div>
            </div>
          </div>
          
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <button className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-sm">
              <span className="text-red-500 text-sm">♥</span>
            </button>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>
      </div>

      <div className="absolute -bottom-2 -right-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
        <button className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm flex items-center justify-center transition-all duration-200 group/more shadow-lg">
          <div className="flex items-center justify-center space-x-1">
            <div className="w-1 h-1 rounded-full bg-white/70 group-hover/more:bg-white/90 transition-colors"></div>
            <div className="w-1 h-1 rounded-full bg-white/70 group-hover/more:bg-white/90 transition-colors"></div>
            <div className="w-1 h-1 rounded-full bg-white/70 group-hover/more:bg-white/90 transition-colors"></div>
          </div>
        </button>
      </div>
    </div>
  );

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
        {/* 搜索框 */}
        <Card className="bg-gray-800 border-gray-700 mb-6">
          <CardContent className="p-6">
            <h2 className="text-xl text-white mb-4">搜索折纸作品</h2>
            
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="搜索作品标题、作者或标签..."
                  value={searchQuery}
                  onChange={handleInputChange}
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                />
                <Button type="submit" size="icon" disabled={loading}>
                  <Search className="w-5 h-5" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* 搜索结果 */}
        {hasSearched && (
          <div className="mt-6">
            <Card className="bg-gray-800 border-gray-700 mb-4">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-white font-medium text-lg">
                    搜索结果 ({searchResults.length} 个作品)
                  </h2>
                  <div className="text-sm text-gray-400">
                    搜索: "{searchQuery}"
                  </div>
                </div>
              </CardContent>
            </Card>

            {loading ? (
              <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
                {[...Array(6)].map((_, i) => (
                  <Skeleton key={i} className="w-full h-48 break-inside-avoid rounded-2xl" />
                ))}
              </div>
            ) : searchResults.length > 0 ? (
              <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
                {searchResults.map((work) => (
                  <div key={work.id} className="break-inside-avoid">
                    <WorkCard work={work} />
                  </div>
                ))}
              </div>
            ) : (
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-8 text-center">
                  <Search className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-xl text-white mb-2">没有找到相关作品</h3>
                  <p className="text-gray-400 mb-4">
                    尝试使用不同的关键词搜索
                  </p>
                  <Button
                    onClick={() => {
                      setSearchQuery("");
                      setSearchResults([]);
                      setHasSearched(false);
                    }}
                    variant="outline"
                    className="bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600"
                  >
                    重新搜索
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* 未搜索时的提示 */}
        {!hasSearched && (
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-8 text-center">
              <Search className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl text-white mb-2">开始搜索</h3>
              <p className="text-gray-400 mb-4">
                在上方搜索框中输入关键词来查找折纸作品
              </p>
              <div className="text-sm text-gray-500">
                <p>支持搜索：</p>
                <ul className="mt-2 space-y-1">
                  <li>• 作品标题</li>
                  <li>• 作者名称</li>
                  <li>• 作品标签</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <BottomNavbar />
    </div>
  );
};

export default SearchPage;
