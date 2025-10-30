import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import BottomNavbar from "@/components/BottomNavbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Star, Clock, BookOpen, User } from "lucide-react";

interface Tutorial {
  id: string;
  title: string;
  description: string | null;
  content: string | null;
  difficulty_level: number;
  estimated_time: number | null;
  materials: string[] | null;
  created_at: string;
  work_id: string;
  steps: TutorialStep[];
}

interface TutorialStep {
  id: string;
  step_number: number;
  title: string | null;
  description: string | null;
  image_url: string | null;
}

const TutorialView = () => {
  const { workId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [tutorial, setTutorial] = useState<Tutorial | null>(null);
  const [loading, setLoading] = useState(true);

  // 智能返回逻辑
  const handleBack = () => {
    // 检查是否从作品详情页来的
    if (location.state?.from === 'work-detail') {
      navigate(`/work/${workId}`);
    } else {
      // 默认返回到作品详情页
      navigate(`/work/${workId}`);
    }
  };

  useEffect(() => {
    if (workId) {
      fetchTutorial();
    }
  }, [workId]);

  const fetchTutorial = async () => {
    try {
      // 获取教程信息
      const { data: tutorialData, error: tutorialError } = await supabase
        .from('tutorials')
        .select('*')
        .eq('work_id', workId)
        .single();

      if (tutorialError) {
        console.error('Tutorial fetch error:', tutorialError);
        return;
      }

      // 获取教程步骤
      const { data: stepsData, error: stepsError } = await supabase
        .from('tutorial_steps')
        .select('*')
        .eq('tutorial_id', tutorialData.id)
        .order('step_number');

      if (stepsError) {
        console.error('Steps fetch error:', stepsError);
      }

      setTutorial({
        ...tutorialData,
        steps: stepsData || []
      });
    } catch (error) {
      console.error('Error fetching tutorial:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (level: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < level ? 'fill-yellow-400 text-yellow-400' : 'text-gray-500'
        }`}
      />
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 pb-16">
        <div className="px-4 py-4 border-b border-gray-700">
          <Skeleton className="h-8 w-32" />
        </div>
        <div className="px-4 py-6">
          <Skeleton className="w-full h-96 rounded-2xl" />
        </div>
        <BottomNavbar />
      </div>
    );
  }

  if (!tutorial) {
    return (
      <div className="min-h-screen bg-gray-900 pb-16 flex flex-col items-center justify-center text-white">
        <BookOpen className="w-16 h-16 text-gray-400 mb-4" />
        <h2 className="text-2xl font-bold mb-4">教程不存在</h2>
        <p className="text-gray-400 mb-8">该教程可能已被删除或不存在</p>
        <Button onClick={() => navigate("/")} className="bg-primary hover:bg-primary/90">
          返回首页
        </Button>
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
            onClick={handleBack}
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white hover:bg-gray-800"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            返回
          </Button>
          <h1 className="text-lg font-semibold text-white">教程详情</h1>
          <div className="w-16"></div>
        </div>
      </div>

      {/* 教程内容 */}
      <div className="px-4 py-6 space-y-6">
        {/* 教程基本信息 */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white text-2xl">{tutorial.title}</CardTitle>
            {(tutorial.description || tutorial.content) && (
              <p className="text-gray-300">
                {tutorial.description || tutorial.content}
              </p>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {/* 难度和时间 */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-gray-400">难度:</span>
                <div className="flex items-center gap-1">
                  {renderStars(tutorial.difficulty_level)}
                  <span className="text-white ml-2">等级 {tutorial.difficulty_level}</span>
                </div>
              </div>
              {tutorial.estimated_time && (
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-400">预计时间:</span>
                  <span className="text-white">{tutorial.estimated_time} 分钟</span>
                </div>
              )}
            </div>

            {/* 所需材料 */}
            {tutorial.materials && tutorial.materials.length > 0 && (
              <div>
                <h3 className="text-white font-medium mb-2">所需材料:</h3>
                <div className="flex flex-wrap gap-2">
                  {tutorial.materials.map((material, index) => (
                    <Badge key={index} variant="secondary" className="bg-gray-700 text-gray-300">
                      {material}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* 教程步骤 */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              制作步骤 ({tutorial.steps.length} 步)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {tutorial.steps.map((step, index) => (
              <div key={step.id} className="border-l-2 border-gray-600 pl-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {step.step_number}
                  </div>
                  <div className="flex-1 space-y-3">
                    {step.title && (
                      <h4 className="text-white font-medium">{step.title}</h4>
                    )}
                    {step.description && (
                      <p className="text-gray-300 leading-relaxed">{step.description}</p>
                    )}
                    {step.image_url && (
                      <div className="mt-3">
                        {/\.(mp4|webm|ogg|mov|avi)(\?|$)/i.test(step.image_url) ? (
                          <video
                            src={step.image_url}
                            controls
                            className="w-full max-w-md rounded-lg border border-gray-600"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          >
                            您的浏览器不支持视频播放
                          </video>
                        ) : (
                          <img
                            src={step.image_url}
                            alt={`步骤 ${step.step_number}`}
                            className="w-full max-w-md rounded-lg border border-gray-600"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <BottomNavbar />
    </div>
  );
};

export default TutorialView;
