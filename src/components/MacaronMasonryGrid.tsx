import { useEffect, useState } from "react";
import WorkCard from "./WorkCard";
import { Skeleton } from "./ui/skeleton";

interface MacaronWork {
  id: string;
  title: string;
  imageUrl: string;
  author: {
    name: string;
    avatarUrl?: string;
  };
  views: number;
}

// 马卡龙色系颜色
const macaronColors = [
  '#FFB3BA', // 粉色
  '#FFDFBA', // 桃色
  '#FFFFBA', // 黄色
  '#BAFFC9', // 薄荷绿
  '#BAE1FF', // 天蓝色
  '#E1BAFF', // 薰衣草紫
  '#FFB3E6', // 玫瑰粉
  '#C9FFBA', // 青苹果绿
  '#FFD1DC', // 浅粉色
  '#B3E5FC', // 浅蓝色
  '#F8BBD9', // 樱花粉
  '#D1C4E9', // 淡紫色
  '#FFE4E1', // 玫瑰白
  '#E6E6FA', // 薰衣草白
  '#F0FFF0', // 蜜瓜白
  '#FFF8DC', // 玉米白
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

// 生成马卡龙色系渐变背景
const generateMacaronGradient = (): string => {
  const color1 = macaronColors[Math.floor(Math.random() * macaronColors.length)];
  const color2 = macaronColors[Math.floor(Math.random() * macaronColors.length)];
  const color3 = macaronColors[Math.floor(Math.random() * macaronColors.length)];
  const angle = Math.floor(Math.random() * 360);
  
  return `linear-gradient(${angle}deg, ${color1}, ${color2}, ${color3})`;
};

// 生成随机高度（模拟不同尺寸的折纸作品）
const generateRandomHeight = (): number => {
  const heights = [180, 220, 260, 300, 340, 380, 420, 460, 500];
  return heights[Math.floor(Math.random() * heights.length)];
};

// 生成马卡龙色系作品
const generateMacaronWork = (index: number): MacaronWork => {
  const height = generateRandomHeight();
  const color1 = macaronColors[Math.floor(Math.random() * macaronColors.length)];
  const color2 = macaronColors[Math.floor(Math.random() * macaronColors.length)];
  const color3 = macaronColors[Math.floor(Math.random() * macaronColors.length)];
  
  // 使用简单的图片URL而不是复杂的SVG
  const imageUrls = [
    `https://picsum.photos/300/${height}?random=${index}&blur=1`,
    `https://picsum.photos/300/${height}?random=${index + 100}&blur=2`,
    `https://picsum.photos/300/${height}?random=${index + 200}&blur=0`,
  ];
  
  return {
    id: `macaron-work-${index}`,
    title: origamiTitles[Math.floor(Math.random() * origamiTitles.length)],
    imageUrl: imageUrls[Math.floor(Math.random() * imageUrls.length)],
    author: {
      name: authorNames[Math.floor(Math.random() * authorNames.length)],
      avatarUrl: `https://i.pravatar.cc/40?img=${index}`,
    },
    views: Math.floor(Math.random() * 3000) + 100,
  };
};

const MacaronMasonryGrid = () => {
  const [works, setWorks] = useState<MacaronWork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMacaronWorks();
  }, []);

  const loadMacaronWorks = () => {
    setLoading(true);
    setTimeout(() => {
      try {
        // 生成 30 个马卡龙色系作品
        const macaronWorks = Array.from({ length: 30 }, (_, index) => generateMacaronWork(index));
        setWorks(macaronWorks);
      } catch (error) {
        console.error('Error generating macaron works:', error);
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
          <WorkCard
            id={work.id}
            title={work.title}
            imageUrl={work.imageUrl}
            author={work.author}
            views={work.views}
          />
        </div>
      ))}
    </div>
  );
};

export default MacaronMasonryGrid;
