import { useEffect, useState } from "react";
import { Skeleton } from "./ui/skeleton";

interface MacaronWork {
  id: string;
  title: string;
  author: {
    name: string;
  };
  views: number;
  height: number;
  colors: string[];
}

// 莫兰迪色系颜色 - 柔和低饱和度
const morandiColors = [
  '#D4C4B0', // 米色
  '#C7B8A1', // 浅驼色
  '#B8A082', // 暖灰
  '#A8A8A8', // 中性灰
  '#9A9A9A', // 中灰
  '#8B8B8B', // 深灰
  '#C4B5A0', // 浅棕
  '#B5A690', // 暖棕
  '#A69680', // 深棕
  '#D0C4B8', // 浅粉灰
  '#C0B4A8', // 粉灰
  '#B0A498', // 深粉灰
  '#E8E0D6', // 奶白
  '#D8D0C6', // 浅奶灰
  '#C8C0B6', // 奶灰
  '#B8B0A6', // 深奶灰
  '#D6C8C0', // 浅玫瑰灰
  '#C6B8B0', // 玫瑰灰
  '#B6A8A0', // 深玫瑰灰
  '#E0D8D0', // 浅米灰
  '#D0C8C0', // 米灰
  '#C0B8B0', // 深米灰
  '#D2CAC2', // 浅暖灰
  '#C2BAB2', // 暖灰
  '#B2AAA2', // 深暖灰
];

// 折纸作品标题
const origamiTitles = [
  '樱花折纸', '千纸鹤', '玫瑰花', '蝴蝶', '莲花', '小船',
  '星星', '心形', '兔子', '猫咪', '樱花球', '风车',
  '纸飞机', '青蛙', '百合花', '孔雀', '龙', '凤凰',
  '樱花树', '彩虹', '雪花', '圣诞树', '南瓜', '万圣节',
  '情人节', '母亲节', '父亲节', '生日', '婚礼', '新年'
];

// 作者名称
const authorNames = [
  '折纸大师', '纸艺师', '创意达人', '手工爱好者', '艺术创作者',
  '折纸新手', '纸艺专家', '手工达人', '创意设计师', '艺术爱好者',
  '折纸艺术家', '纸艺达人', '手工专家', '创意大师', '艺术新手'
];

// 生成随机高度
const generateRandomHeight = (): number => {
  const heights = [180, 220, 260, 300, 340, 380, 420, 460, 500];
  return heights[Math.floor(Math.random() * heights.length)];
};

// 生成莫兰迪色系作品
const generateMorandiWork = (index: number): MacaronWork => {
  const height = generateRandomHeight();
  // 使用单一莫兰迪色系颜色
  const color = morandiColors[Math.floor(Math.random() * morandiColors.length)];
  
  return {
    id: `morandi-work-${index}`,
    title: origamiTitles[Math.floor(Math.random() * origamiTitles.length)],
    author: {
      name: authorNames[Math.floor(Math.random() * authorNames.length)],
    },
    views: Math.floor(Math.random() * 3000) + 100,
    height,
    colors: [color], // 只使用一个颜色
  };
};

// 莫兰迪色系卡片组件
const MorandiCard = ({ work }: { work: MacaronWork }) => {
  const solidStyle = {
    backgroundColor: work.colors[0], // 使用纯色背景
    height: `${work.height}px`,
  };

  return (
    <div className="group relative">
      {/* 莫兰迪色系纯色背景卡片 */}
      <div className="cursor-pointer rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
        <div 
          className="relative overflow-hidden flex items-center justify-center"
          style={solidStyle}
        >
          {/* 装饰性圆形 */}
          <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm"></div>
          <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full bg-white/30 backdrop-blur-sm"></div>
          
          {/* 中心文字 */}
          <div className="text-center z-10">
            <div className="text-white/90 text-sm font-medium px-2">{work.title}</div>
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

      {/* 省略号按钮 - 无边界水滴效果 */}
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
};

const SimpleMorandiGrid = () => {
  const [works, setWorks] = useState<MacaronWork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMorandiWorks();
  }, []);

  const loadMorandiWorks = () => {
    setLoading(true);
    setTimeout(() => {
      try {
        // 生成 30 个莫兰迪色系作品
        const morandiWorks = Array.from({ length: 30 }, (_, index) => generateMorandiWork(index));
        setWorks(morandiWorks);
      } catch (error) {
        console.error('Error generating morandi works:', error);
        setWorks([]);
      } finally {
        setLoading(false);
      }
    }, 1000);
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
        <p className="text-lg text-gray-500">暂无作品</p>
        <p className="text-sm text-gray-400 mt-1">成为第一个上传作品的创作者吧！</p>
      </div>
    );
  }

  return (
    <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
      {works.map((work) => (
        <div key={work.id} className="break-inside-avoid">
          <MorandiCard work={work} />
        </div>
      ))}
    </div>
  );
};

export default SimpleMorandiGrid;
