// 马卡龙色系模拟作品数据
export interface MockWork {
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
];

// 折纸作品标题
const origamiTitles = [
  '樱花折纸',
  '千纸鹤',
  '玫瑰花',
  '蝴蝶',
  '莲花',
  '小船',
  '星星',
  '心形',
  '兔子',
  '猫咪',
  '樱花球',
  '风车',
  '纸飞机',
  '青蛙',
  '百合花',
  '孔雀',
  '龙',
  '凤凰',
  '樱花树',
  '彩虹',
];

// 作者名称
const authorNames = [
  '折纸大师',
  '纸艺师',
  '创意达人',
  '手工爱好者',
  '艺术创作者',
  '折纸新手',
  '纸艺专家',
  '手工达人',
  '创意设计师',
  '艺术爱好者',
];

// 生成随机马卡龙色系渐变背景
const generateMacaronGradient = (): string => {
  const color1 = macaronColors[Math.floor(Math.random() * macaronColors.length)];
  const color2 = macaronColors[Math.floor(Math.random() * macaronColors.length)];
  const angle = Math.floor(Math.random() * 360);
  
  return `linear-gradient(${angle}deg, ${color1}, ${color2})`;
};

// 生成随机高度（模拟不同尺寸的折纸作品）
const generateRandomHeight = (): number => {
  return Math.floor(Math.random() * 200) + 150; // 150-350px
};

// 生成模拟作品数据
export const mockWorks: MockWork[] = Array.from({ length: 20 }, (_, index) => {
  const height = generateRandomHeight();
  const gradient = generateMacaronGradient();
  
  return {
    id: `mock-work-${index + 1}`,
    title: origamiTitles[Math.floor(Math.random() * origamiTitles.length)],
    imageUrl: `data:image/svg+xml;base64,${btoa(`
      <svg width="300" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gradient-${index}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${macaronColors[Math.floor(Math.random() * macaronColors.length)]};stop-opacity:1" />
            <stop offset="100%" style="stop-color:${macaronColors[Math.floor(Math.random() * macaronColors.length)]};stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#gradient-${index})" />
        <circle cx="150" cy="${height/2}" r="60" fill="rgba(255,255,255,0.3)" />
        <text x="150" y="${height/2 + 5}" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="rgba(255,255,255,0.8)">📄</text>
        <text x="150" y="${height/2 + 35}" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="rgba(255,255,255,0.9)">折纸艺术</text>
      </svg>
    `)}`,
    author: {
      name: authorNames[Math.floor(Math.random() * authorNames.length)],
      avatarUrl: `data:image/svg+xml;base64,${btoa(`
        <svg width="40" height="40" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="20" fill="${macaronColors[Math.floor(Math.random() * macaronColors.length)]}" />
          <text x="20" y="26" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="white">
            ${authorNames[Math.floor(Math.random() * authorNames.length)][0]}
          </text>
        </svg>
      `)}`,
    },
    views: Math.floor(Math.random() * 1000) + 10,
  };
});

// 生成更多样化的马卡龙色系作品
export const generateMoreMockWorks = (count: number = 10): MockWork[] => {
  return Array.from({ length: count }, (_, index) => {
    const height = generateRandomHeight();
    const color1 = macaronColors[Math.floor(Math.random() * macaronColors.length)];
    const color2 = macaronColors[Math.floor(Math.random() * macaronColors.length)];
    const color3 = macaronColors[Math.floor(Math.random() * macaronColors.length)];
    
    return {
      id: `mock-work-extra-${index + 1}`,
      title: origamiTitles[Math.floor(Math.random() * origamiTitles.length)],
      imageUrl: `data:image/svg+xml;base64,${btoa(`
        <svg width="300" height="${height}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gradient-extra-${index}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:${color1};stop-opacity:1" />
              <stop offset="50%" style="stop-color:${color2};stop-opacity:1" />
              <stop offset="100%" style="stop-color:${color3};stop-opacity:1" />
            </linearGradient>
            <pattern id="pattern-${index}" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="15" fill="rgba(255,255,255,0.2)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gradient-extra-${index})" />
          <rect width="100%" height="100%" fill="url(#pattern-${index})" />
          <circle cx="150" cy="${height/2}" r="50" fill="rgba(255,255,255,0.4)" />
          <text x="150" y="${height/2 + 5}" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="rgba(255,255,255,0.9)">🌸</text>
          <text x="150" y="${height/2 + 40}" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="rgba(255,255,255,0.8)">手工折纸</text>
        </svg>
      `)}`,
      author: {
        name: authorNames[Math.floor(Math.random() * authorNames.length)],
        avatarUrl: `data:image/svg+xml;base64,${btoa(`
          <svg width="40" height="40" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="20" fill="${macaronColors[Math.floor(Math.random() * macaronColors.length)]}" />
            <text x="20" y="26" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="white">
              ${authorNames[Math.floor(Math.random() * authorNames.length)][0]}
            </text>
          </svg>
        `)}`,
      },
      views: Math.floor(Math.random() * 2000) + 50,
    };
  });
};
