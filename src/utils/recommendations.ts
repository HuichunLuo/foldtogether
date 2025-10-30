// Recommendation System for Origami App
import { supabase } from "@/integrations/supabase/client";

export interface Work {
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

export interface RecommendationContext {
  userId?: string;
  currentWorkId?: string;
  userTags?: string[];
  userFavorites?: string[];
  userHistory?: string[];
}

export interface RecommendationResult {
  works: Work[];
  reason: string;
  algorithm: string;
}

// 推荐算法类型
export enum RecommendationType {
  TAG_BASED = 'tag_based',
  COLLABORATIVE = 'collaborative',
  TRENDING = 'trending',
  SIMILAR_WORKS = 'similar_works',
  USER_HISTORY = 'user_history'
}

class RecommendationEngine {
  // 基于标签的推荐
  async getTagBasedRecommendations(
    context: RecommendationContext,
    limit: number = 10
  ): Promise<RecommendationResult> {
    try {
      if (!context.userTags || context.userTags.length === 0) {
        return { works: [], reason: '用户标签不足', algorithm: RecommendationType.TAG_BASED };
      }

      // 获取用户喜欢的标签
      const userTags = context.userTags;
      
      // 查询包含这些标签的作品
      const { data, error } = await supabase
        .from('works')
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
        .not('id', 'eq', context.currentWorkId || '')
        .overlaps('tags', userTags)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) {
        console.error('Tag-based recommendation error:', error);
        return { works: [], reason: '查询失败', algorithm: RecommendationType.TAG_BASED };
      }

      return {
        works: data || [],
        reason: `基于您喜欢的标签: ${userTags.join(', ')}`,
        algorithm: RecommendationType.TAG_BASED
      };
    } catch (error) {
      console.error('Tag-based recommendation error:', error);
      return { works: [], reason: '推荐失败', algorithm: RecommendationType.TAG_BASED };
    }
  }

  // 基于相似作品的推荐
  async getSimilarWorksRecommendations(
    context: RecommendationContext,
    limit: number = 10
  ): Promise<RecommendationResult> {
    try {
      if (!context.currentWorkId) {
        return { works: [], reason: '缺少当前作品信息', algorithm: RecommendationType.SIMILAR_WORKS };
      }

      // 获取当前作品的标签
      const { data: currentWork, error: workError } = await supabase
        .from('works')
        .select('tags')
        .eq('id', context.currentWorkId)
        .single();

      if (workError || !currentWork?.tags) {
        return { works: [], reason: '无法获取当前作品信息', algorithm: RecommendationType.SIMILAR_WORKS };
      }

      // 查找有相似标签的作品
      const { data, error } = await supabase
        .from('works')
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
        .not('id', 'eq', context.currentWorkId)
        .overlaps('tags', currentWork.tags)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) {
        console.error('Similar works recommendation error:', error);
        return { works: [], reason: '查询失败', algorithm: RecommendationType.SIMILAR_WORKS };
      }

      return {
        works: data || [],
        reason: `与当前作品相似的作品`,
        algorithm: RecommendationType.SIMILAR_WORKS
      };
    } catch (error) {
      console.error('Similar works recommendation error:', error);
      return { works: [], reason: '推荐失败', algorithm: RecommendationType.SIMILAR_WORKS };
    }
  }

  // 热门作品推荐
  async getTrendingRecommendations(
    context: RecommendationContext,
    limit: number = 10
  ): Promise<RecommendationResult> {
    try {
      const { data, error } = await supabase
        .from('works')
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
        .not('id', 'eq', context.currentWorkId || '')
        .order('views', { ascending: false })
        .limit(limit);

      if (error) {
        console.error('Trending recommendation error:', error);
        return { works: [], reason: '查询失败', algorithm: RecommendationType.TRENDING };
      }

      return {
        works: data || [],
        reason: '热门作品推荐',
        algorithm: RecommendationType.TRENDING
      };
    } catch (error) {
      console.error('Trending recommendation error:', error);
      return { works: [], reason: '推荐失败', algorithm: RecommendationType.TRENDING };
    }
  }

  // 基于用户历史的推荐
  async getUserHistoryRecommendations(
    context: RecommendationContext,
    limit: number = 10
  ): Promise<RecommendationResult> {
    try {
      if (!context.userId || !context.userFavorites || context.userFavorites.length === 0) {
        return { works: [], reason: '用户历史不足', algorithm: RecommendationType.USER_HISTORY };
      }

      // 获取用户收藏的作品标签
      const { data: favoriteWorks, error: favoritesError } = await supabase
        .from('works')
        .select('tags')
        .in('id', context.userFavorites);

      if (favoritesError) {
        console.error('User history recommendation error:', favoritesError);
        return { works: [], reason: '查询失败', algorithm: RecommendationType.USER_HISTORY };
      }

      // 提取所有标签
      const allTags = favoriteWorks
        ?.flatMap(work => work.tags || [])
        .filter((tag, index, arr) => arr.indexOf(tag) === index) || [];

      if (allTags.length === 0) {
        return { works: [], reason: '用户标签不足', algorithm: RecommendationType.USER_HISTORY };
      }

      // 基于用户历史推荐
      const { data, error } = await supabase
        .from('works')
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
        .not('id', 'in', `(${context.userFavorites.join(',')})`)
        .overlaps('tags', allTags)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) {
        console.error('User history recommendation error:', error);
        return { works: [], reason: '查询失败', algorithm: RecommendationType.USER_HISTORY };
      }

      return {
        works: data || [],
        reason: '基于您的收藏历史',
        algorithm: RecommendationType.USER_HISTORY
      };
    } catch (error) {
      console.error('User history recommendation error:', error);
      return { works: [], reason: '推荐失败', algorithm: RecommendationType.USER_HISTORY };
    }
  }

  // 综合推荐算法
  async getRecommendations(
    context: RecommendationContext,
    limit: number = 20
  ): Promise<RecommendationResult[]> {
    const results: RecommendationResult[] = [];

    try {
      // 1. 基于用户历史的推荐
      const userHistoryResult = await this.getUserHistoryRecommendations(context, Math.ceil(limit * 0.4));
      if (userHistoryResult.works.length > 0) {
        results.push(userHistoryResult);
      }

      // 2. 基于标签的推荐
      const tagBasedResult = await this.getTagBasedRecommendations(context, Math.ceil(limit * 0.3));
      if (tagBasedResult.works.length > 0) {
        results.push(tagBasedResult);
      }

      // 3. 相似作品推荐
      const similarResult = await this.getSimilarWorksRecommendations(context, Math.ceil(limit * 0.2));
      if (similarResult.works.length > 0) {
        results.push(similarResult);
      }

      // 4. 热门作品推荐（填充剩余）
      const remainingLimit = limit - results.reduce((sum, result) => sum + result.works.length, 0);
      if (remainingLimit > 0) {
        const trendingResult = await this.getTrendingRecommendations(context, remainingLimit);
        if (trendingResult.works.length > 0) {
          results.push(trendingResult);
        }
      }

      return results;
    } catch (error) {
      console.error('Comprehensive recommendation error:', error);
      return [];
    }
  }

  // 去重和排序
  deduplicateAndSort(works: Work[]): Work[] {
    const seen = new Set<string>();
    const uniqueWorks = works.filter(work => {
      if (seen.has(work.id)) {
        return false;
      }
      seen.add(work.id);
      return true;
    });

    // 按创建时间排序
    return uniqueWorks.sort((a, b) => {
      const dateA = new Date(a.created_at || 0).getTime();
      const dateB = new Date(b.created_at || 0).getTime();
      return dateB - dateA;
    });
  }
}

// 导出推荐引擎实例
export const recommendationEngine = new RecommendationEngine();

// 导出便捷函数
export const getRecommendations = (context: RecommendationContext, limit: number = 20) => {
  return recommendationEngine.getRecommendations(context, limit);
};

export const getTagBasedRecommendations = (context: RecommendationContext, limit: number = 10) => {
  return recommendationEngine.getTagBasedRecommendations(context, limit);
};

export const getSimilarWorksRecommendations = (context: RecommendationContext, limit: number = 10) => {
  return recommendationEngine.getSimilarWorksRecommendations(context, limit);
};

export const getTrendingRecommendations = (context: RecommendationContext, limit: number = 10) => {
  return recommendationEngine.getTrendingRecommendations(context, limit);
};
