import { useState, useEffect } from "react";
import BottomNavbar from "@/components/BottomNavbar";
import RealWorksGrid from "@/components/RealWorksGrid";
import RecommendationSection from "@/components/RecommendationSection";
import FlyingPlane from "@/components/FlyingPlane";
import { Button } from "@/components/ui/button";
import { ArrowUp, Sparkles } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { RecommendationContext } from "@/utils/recommendations";
import { isFavorite } from "@/utils/favorites";

const Home = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [recommendationContext, setRecommendationContext] = useState<RecommendationContext>({});

  const handleScroll = () => {
    if (window.scrollY > 400) {
      setShowScrollTop(true);
    } else {
      setShowScrollTop(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // 构建推荐上下文
  useEffect(() => {
    if (user) {
      // 获取用户收藏的作品
      const favorites = JSON.parse(localStorage.getItem('favorites') || '{}');
      const userFavorites = Object.keys(favorites[user.id] || {});
      
      // 获取用户收藏作品的标签
      const userTags = new Set<string>();
      userFavorites.forEach(workId => {
        const workData = JSON.parse(localStorage.getItem('workData') || '{}');
        const work = workData[workId];
        if (work && work.tags) {
          work.tags.forEach((tag: string) => userTags.add(tag));
        }
      });

      setRecommendationContext({
        userId: user.id,
        userTags: Array.from(userTags),
        userFavorites: userFavorites,
        userHistory: userFavorites // 简化处理，使用收藏作为历史
      });
    }
  }, [user]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 pb-16">
      {/* 简化的标题区域 */}
      <div className="px-4 py-6">
        <div className="flex justify-between items-center mb-4">
          <div className="flex-1"></div>
          <h1 className="text-2xl font-bold text-white text-center flex-1">{t('home.title')}</h1>
          <div className="flex-1 flex justify-end">
            <LanguageSwitcher />
          </div>
        </div>
        <p className="text-sm text-gray-300 text-center mt-1">{t('home.subtitle')}</p>
      </div>

      {/* Flying Plane */}
      <FlyingPlane />

      {/* Real Works Grid */}
      <div className="px-4 py-6">
        <RealWorksGrid />
      </div>

      {/* 推荐区域 */}
      {user && (
        <div className="px-4 py-6">
          <RecommendationSection 
            context={recommendationContext}
            title={t('home.recommended')}
            showAlgorithm={true}
            limit={12}
          />
        </div>
      )}

      {/* 未登录用户的推荐 */}
      {!user && (
        <div className="px-4 py-6">
          <div className="text-center mb-6">
            <Sparkles className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">{t('home.discover_more')}</h2>
            <p className="text-gray-400 mb-4">
              {t('home.login_recommendation')}
            </p>
          </div>
          <RecommendationSection 
            context={{}} // 空上下文，显示热门推荐
            title={t('home.popular')}
            showAlgorithm={false}
            limit={8}
          />
        </div>
      )}

      {/* 底部导航栏 */}
      <BottomNavbar />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Button
          onClick={scrollToTop}
          size="icon"
          className="fixed bottom-24 right-4 rounded-full z-40 bg-primary hover:bg-primary/90 text-white shadow-lg hover:scale-110 transition-all"
        >
          <ArrowUp className="w-5 h-5" />
        </Button>
      )}
    </div>
  );
};

export default Home;
