import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Sparkles, 
  TrendingUp, 
  Tag, 
  History, 
  RefreshCw,
  Eye,
  Calendar,
  User
} from "lucide-react";
import { 
  getRecommendations, 
  RecommendationResult, 
  RecommendationContext,
  Work 
} from "@/utils/recommendations";

interface RecommendationSectionProps {
  context: RecommendationContext;
  title?: string;
  showAlgorithm?: boolean;
  limit?: number;
}

const RecommendationSection = ({ 
  context, 
  title = "为您推荐", 
  showAlgorithm = true,
  limit = 12 
}: RecommendationSectionProps) => {
  const [recommendations, setRecommendations] = useState<RecommendationResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchRecommendations();
  }, [context, limit]);

  const fetchRecommendations = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const results = await getRecommendations(context, limit);
      setRecommendations(results);
    } catch (err) {
      console.error('Failed to fetch recommendations:', err);
      setError('推荐加载失败');
    } finally {
      setLoading(false);
    }
  };

  const getAlgorithmIcon = (algorithm: string) => {
    switch (algorithm) {
      case 'tag_based':
        return <Tag className="w-4 h-4" />;
      case 'collaborative':
        return <History className="w-4 h-4" />;
      case 'trending':
        return <TrendingUp className="w-4 h-4" />;
      case 'similar_works':
        return <Sparkles className="w-4 h-4" />;
      case 'user_history':
        return <History className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  const getAlgorithmName = (algorithm: string) => {
    switch (algorithm) {
      case 'tag_based':
        return '标签推荐';
      case 'collaborative':
        return '协同过滤';
      case 'trending':
        return '热门推荐';
      case 'similar_works':
        return '相似作品';
      case 'user_history':
        return '历史推荐';
      default:
        return '智能推荐';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <Skeleton className="h-8 w-20" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="w-full h-48 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <Button
            onClick={fetchRecommendations}
            variant="outline"
            size="sm"
            className="bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600"
          >
            <RefreshCw className="w-4 h-4 mr-1" />
            重试
          </Button>
        </div>
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-8 text-center">
            <div className="text-red-400 mb-4">{error}</div>
            <Button
              onClick={fetchRecommendations}
              variant="outline"
              className="bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600"
            >
              重新加载
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-white">{title}</h2>
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-8 text-center">
            <Sparkles className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl text-white mb-2">暂无推荐</h3>
            <p className="text-gray-400 mb-4">
              更多作品上传后，我们会为您提供个性化推荐
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // 合并所有推荐结果
  const allWorks = recommendations.flatMap(result => result.works);
  const uniqueWorks = allWorks.filter((work, index, arr) => 
    arr.findIndex(w => w.id === work.id) === index
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">{title}</h2>
        <Button
          onClick={fetchRecommendations}
          variant="outline"
          size="sm"
          className="bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600"
        >
          <RefreshCw className="w-4 h-4 mr-1" />
          刷新推荐
        </Button>
      </div>

      {/* 推荐算法说明 */}
      {showAlgorithm && recommendations.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {recommendations.map((result, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="bg-gray-700 text-gray-300 flex items-center gap-1"
            >
              {getAlgorithmIcon(result.algorithm)}
              {getAlgorithmName(result.algorithm)}
            </Badge>
          ))}
        </div>
      )}

      {/* 推荐作品网格 */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {uniqueWorks.map((work) => (
          <WorkCard key={work.id} work={work} />
        ))}
      </div>
    </div>
  );
};

// 作品卡片组件
const WorkCard = ({ work }: { work: Work }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    // 滚动到页面顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // 导航到作品详情页
    navigate(`/work/${work.id}`);
  };

  return (
    <div onClick={handleClick} className="group cursor-pointer">
      <Card className="bg-gray-800 border-gray-700 hover:border-gray-600 transition-all duration-300 hover:shadow-lg">
        <div className="relative overflow-hidden rounded-t-2xl">
          <img
            src={work.image_url}
            alt={work.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                parent.innerHTML = `
                  <div class="w-full h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                    <div class="text-center text-gray-600">
                      <div class="text-2xl mb-2">📄</div>
                      <div class="text-sm">${work.title}</div>
                    </div>
                  </div>
                `;
              }
            }}
          />
          
          {/* 悬停效果 */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
        </div>
        
        <CardContent className="p-3">
          <h3 className="text-white font-medium text-sm mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
            {work.title}
          </h3>
          
          <div className="flex items-center justify-between text-xs text-gray-400">
            <div className="flex items-center gap-1">
              <User className="w-3 h-3" />
              <span className="truncate">{work.profiles.name}</span>
            </div>
            {work.views && (
              <div className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                <span>{work.views}</span>
              </div>
            )}
          </div>
          
          {/* 标签 */}
          {work.tags && work.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {work.tags.slice(0, 2).map((tag, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="text-xs bg-gray-700 border-gray-600 text-gray-300"
                >
                  {tag}
                </Badge>
              ))}
              {work.tags.length > 2 && (
                <Badge
                  variant="outline"
                  className="text-xs bg-gray-700 border-gray-600 text-gray-300"
                >
                  +{work.tags.length - 2}
                </Badge>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default RecommendationSection;
