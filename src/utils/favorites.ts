// 收藏功能的数据管理和存储
// 移除mock数据导入，使用Work类型

export interface Favorite {
  id: string;
  work_id: string;
  user_id: string;
  created_at: string;
  work?: any; // 关联的作品信息
}

// 从localStorage获取收藏列表
export const getFavorites = (userId: string): Favorite[] => {
  try {
    const favorites = localStorage.getItem(`favorites_${userId}`);
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error('Error getting favorites:', error);
    return [];
  }
};

// 保存收藏列表到localStorage
export const saveFavorites = (userId: string, favorites: Favorite[]): void => {
  try {
    localStorage.setItem(`favorites_${userId}`, JSON.stringify(favorites));
  } catch (error) {
    console.error('Error saving favorites:', error);
  }
};

// 添加收藏
export const addFavorite = (userId: string, workId: string): Favorite => {
  const favorites = getFavorites(userId);
  const existingFavorite = favorites.find(fav => fav.work_id === workId);
  
  if (existingFavorite) {
    return existingFavorite;
  }
  
  const newFavorite: Favorite = {
    id: `fav_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    work_id: workId,
    user_id: userId,
    created_at: new Date().toISOString(),
  };
  
  const updatedFavorites = [...favorites, newFavorite];
  saveFavorites(userId, updatedFavorites);
  
  return newFavorite;
};

// 移除收藏
export const removeFavorite = (userId: string, workId: string): boolean => {
  const favorites = getFavorites(userId);
  const updatedFavorites = favorites.filter(fav => fav.work_id !== workId);
  
  if (updatedFavorites.length !== favorites.length) {
    saveFavorites(userId, updatedFavorites);
    return true;
  }
  
  return false;
};

// 检查是否已收藏
export const isFavorite = (userId: string, workId: string): boolean => {
  const favorites = getFavorites(userId);
  return favorites.some(fav => fav.work_id === workId);
};

// 获取收藏数量
export const getFavoriteCount = (userId: string): number => {
  const favorites = getFavorites(userId);
  return favorites.length;
};

// 获取收藏的作品列表（包含作品详情）
export const getFavoriteWorks = (userId: string, allWorks: any[]): any[] => {
  const favorites = getFavorites(userId);
  const favoriteWorkIds = favorites.map(fav => fav.work_id);
  
  return allWorks.filter(work => favoriteWorkIds.includes(work.id));
};
