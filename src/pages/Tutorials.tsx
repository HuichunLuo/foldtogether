import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Star, User } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import BottomNavbar from "@/components/BottomNavbar";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";

interface Tutorial {
  id: string;
  title: string;
  description: string | null;
  difficulty_level: number;
  estimated_time: number | null;
  created_at: string;
  work_id: string;
  works: {
    title: string;
    image_url: string;
    profiles: {
      name: string;
    };
  };
}

const Tutorials = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTutorials();
  }, []);

  const fetchTutorials = async () => {
    try {
      const { data, error } = await supabase
        .from('tutorials')
        .select(`
          id,
          title,
          description,
          difficulty_level,
          estimated_time,
          created_at,
          work_id,
          works (
            title,
            image_url,
            profiles (
              name
            )
          )
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching tutorials:', error);
        setTutorials([]);
      } else {
        setTutorials(data || []);
      }
    } catch (error) {
      console.error('Error fetching tutorials:', error);
      setTutorials([]);
    } finally {
      setLoading(false);
    }
  };

  const getDifficultyLabel = (level: number) => {
    const levels = ['初级', '中级', '中高级', '高级', '专家级'];
    return levels[level - 1] || '未知';
  };

  const getDifficultyColor = (level: number) => {
    const colors = [
      'bg-green-500/10 text-green-500',
      'bg-blue-500/10 text-blue-500', 
      'bg-yellow-500/10 text-yellow-500',
      'bg-orange-500/10 text-orange-500',
      'bg-red-500/10 text-red-500'
    ];
    return colors[level - 1] || 'bg-gray-500/10 text-gray-500';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 pb-16">
        <div className="px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-4 w-12" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <BottomNavbar />
      </div>
    );
  }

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
            ← 返回首页
          </Button>
          <h1 className="text-lg font-semibold text-white">教程列表</h1>
          <LanguageSwitcher />
        </div>
      </div>

      <div className="px-4 py-6">
        {tutorials.length === 0 ? (
          <div className="text-center py-16">
            <BookOpen className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">暂无教程</h2>
            <p className="text-gray-400 mb-6">还没有用户上传教程，成为第一个创建教程的人吧！</p>
            <Button
              onClick={() => navigate("/upload")}
              className="bg-primary hover:bg-primary/90"
            >
              上传作品并创建教程
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutorials.map((tutorial) => (
              <Card 
                key={tutorial.id} 
                className="bg-gray-800 border-gray-700 hover:border-gray-600 transition-colors cursor-pointer"
                onClick={() => navigate(`/tutorial/${tutorial.work_id}`)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-white text-lg mb-2">
                        {tutorial.title}
                      </CardTitle>
                      <CardDescription className="text-gray-300">
                        {tutorial.description || '暂无描述'}
                      </CardDescription>
                    </div>
                    <BookOpen className="w-5 h-5 text-gray-400 flex-shrink-0 ml-2" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge className={getDifficultyColor(tutorial.difficulty_level)}>
                        {getDifficultyLabel(tutorial.difficulty_level)}
                      </Badge>
                      {tutorial.estimated_time && (
                        <div className="flex items-center text-gray-400 text-sm">
                          <Clock className="w-4 h-4 mr-1" />
                          {tutorial.estimated_time}分钟
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center text-gray-400 text-sm">
                      <User className="w-4 h-4 mr-1" />
                      {tutorial.works?.profiles?.name || '未知作者'}
                    </div>
                    
                    <div className="text-xs text-gray-500">
                      {new Date(tutorial.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <BottomNavbar />
    </div>
  );
};

export default Tutorials;