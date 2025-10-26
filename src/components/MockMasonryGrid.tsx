import { useEffect, useState } from "react";
import WorkCard from "./WorkCard";
import { Skeleton } from "./ui/skeleton";

interface MockWork {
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
  '#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9', '#BAE1FF', '#E1BAFF',
  '#FFB3E6', '#C9FFBA', '#FFD1DC', '#B3E5FC', '#F8BBD9', '#D1C4E9'
];

const origamiTitles = [
  '樱花折纸', '千纸鹤', '玫瑰花', '蝴蝶', '莲花', '小船',
  '星星', '心形', '兔子', '猫咪', '樱花球', '风车',
  '纸飞机', '青蛙', '百合花', '孔雀', '龙', '凤凰'
];

const authorNames = [
  '折纸大师', '纸艺师', '创意达人', '手工爱好者', '艺术创作者',
  '折纸新手', '纸艺专家', '手工达人', '创意设计师', '艺术爱好者'
];

// 生成马卡龙色系渐变背景
const generateMacaronGradient = (): string => {
  const color1 = macaronColors[Math.floor(Math.random() * macaronColors.length)];
  const color2 = macaronColors[Math.floor(Math.random() * macaronColors.length)];
  const angle = Math.floor(Math.random() * 360);
  return `linear-gradient(${angle}deg, ${color1}, ${color2})`;
};

// 生成随机高度
const generateRandomHeight = (): number => {
  return Math.floor(Math.random() * 200) + 150;
};

// 生成模拟作品
const generateMockWork = (index: number): MockWork => {
  const height = generateRandomHeight();
  const color1 = macaronColors[Math.floor(Math.random() * macaronColors.length)];
  const color2 = macaronColors[Math.floor(Math.random() * macaronColors.length)];
  const color3 = macaronColors[Math.floor(Math.random() * macaronColors.length)];
  
  const svgContent = `
    <svg width="300" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gradient-${index}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${color1};stop-opacity:1" />
          <stop offset="50%" style="stop-color:${color2};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${color3};stop-opacity:1" />
        </linearGradient>
        <pattern id="pattern-${index}" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="30" r="20" fill="rgba(255,255,255,0.1)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#gradient-${index})" />
      <rect width="100%" height="100%" fill="url(#pattern-${index})" />
      <circle cx="150" cy="${height/2}" r="60" fill="rgba(255,255,255,0.3)" />
      <text x="150" y="${height/2 + 5}" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" fill="rgba(255,255,255,0.9)">🌸</text>
      <text x="150" y="${height/2 + 40}" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="rgba(255,255,255,0.8)">折纸艺术</text>
    </svg>
  `;
  
  const avatarSvg = `
    <svg width="40" height="40" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="20" fill="${macaronColors[Math.floor(Math.random() * macaronColors.length)]}" />
      <text x="20" y="26" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="white">
        ${authorNames[Math.floor(Math.random() * authorNames.length)][0]}
      </text>
    </svg>
  `;
  
  return {
    id: `mock-work-${index}`,
    title: origamiTitles[Math.floor(Math.random() * origamiTitles.length)],
    imageUrl: `data:image/svg+xml;base64,${btoa(svgContent)}`,
    author: {
      name: authorNames[Math.floor(Math.random() * authorNames.length)],
      avatarUrl: `data:image/svg+xml;base64,${btoa(avatarSvg)}`,
    },
    views: Math.floor(Math.random() * 2000) + 50,
  };
};

const MockMasonryGrid = () => {
  const [works, setWorks] = useState<MockWork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMockWorks();
  }, []);

  const loadMockWorks = () => {
    setLoading(true);
    setTimeout(() => {
      try {
        const mockWorks = Array.from({ length: 25 }, (_, index) => generateMockWork(index));
        setWorks(mockWorks);
      } catch (error) {
        console.error('Error generating mock works:', error);
        setWorks([]);
      } finally {
        setLoading(false);
      }
    }, 1000);
  };

  if (loading) {
    return (
      <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
        {[...Array(10)].map((_, i) => (
          <Skeleton key={i} className="w-full h-48 break-inside-avoid rounded-2xl" />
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

export default MockMasonryGrid;
