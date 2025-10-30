import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import BottomNavbar from "@/components/BottomNavbar";
import RecommendationSection from "@/components/RecommendationSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { toast } from "sonner";
// 移除mock数据导入
import { RecommendationContext } from "@/utils/recommendations";
import { addFavorite, removeFavorite, isFavorite } from "@/utils/favorites";
import TutorialEdit from "@/components/TutorialEdit";
import { 
  ArrowLeft, 
  Share2, 
  MessageCircle, 
  Eye, 
  Heart, 
  Download, 
  Calendar,
  User,
  Tag,
  MoreHorizontal,
  ThumbsUp,
  Flag,
  Bookmark,
  Trash2,
  BookOpen,
  Edit
} from "lucide-react";

interface WorkDetail {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  views: number;
  tags: string[] | null;
  created_at: string;
  profiles: {
    id: string;
    name: string;
    avatar_url: string | null;
  };
}

interface Comment {
  id: string;
  content: string;
  created_at: string;
  profiles: {
    name: string;
    avatar_url: string | null;
  };
}

const WorkDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { t } = useLanguage();
  const [work, setWork] = useState<WorkDetail | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasTutorial, setHasTutorial] = useState(false);
  const [tutorialId, setTutorialId] = useState<string | null>(null);
  const [showTutorialEdit, setShowTutorialEdit] = useState(false);

  useEffect(() => {
    if (id) {
      fetchWork();
      fetchComments();
      incrementViews();
      checkLikeStatus();
      checkFavoriteStatus();
      checkTutorial();
    }
  }, [id, user]);

  const checkFavoriteStatus = () => {
    if (user && id) {
      const favorited = isFavorite(user.id, id);
      setIsFavorited(favorited);
    }
  };

  const checkTutorial = async () => {
    if (!id) return;
    
    try {
      const { data, error } = await supabase
        .from('tutorials')
        .select('id')
        .eq('work_id', id)
        .single();
      
      if (error && error.code !== 'PGRST116') { // PGRST116 = no rows found
        console.error('Error checking tutorial:', error);
      } else {
        setHasTutorial(!!data);
        setTutorialId(data?.id || null);
      }
    } catch (error) {
      console.error('Error checking tutorial:', error);
    }
  };

  const fetchWork = async () => {
    try {
      // 尝试从Supabase获取数据
      const { data, error } = await supabase
        .from("works")
        .select(
          `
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
        `
        )
        .eq("id", id)
        .single();

      if (error) {
        console.error("Error fetching work from Supabase:", error);
        setWork(null);
      } else {
        setWork(data as WorkDetail);
      }
    } catch (err) {
      console.error("Unexpected error fetching work:", err);
      setWork(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    if (!id) return;
    try {
      const { data, error } = await supabase
        .from("comments")
        .select(
          `
          id,
          content,
          created_at,
          profiles (
            name,
            avatar_url
          )
        `
        )
        .eq("work_id", id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching comments:", error);
        setComments([]);
      } else {
        setComments(data as Comment[]);
      }
    } catch (error) {
      console.error("Error fetching comments:", error);
      setComments([]);
    }
  };

  const incrementViews = async () => {
    if (!id) return;
    try {
      // Increment views locally first for responsiveness
      setWork(prev => prev ? { ...prev, views: (prev.views || 0) + 1 } : null);

      const { error } = await supabase.rpc('increment_work_view', { work_id_param: id });
      if (error) {
        console.error("Error incrementing views:", error);
      }
    } catch (error) {
      console.error("Error incrementing views:", error);
    }
  };

  const checkLikeStatus = async () => {
    if (!user || !id) return;
    try {
      const { data, error } = await supabase
        .from("likes")
        .select("id")
        .eq("work_id", id)
        .eq("user_id", user.id)
        .single();

      if (error && error.code !== 'PGRST116') { // PGRST116 = no rows found
        throw error;
      }
      setIsLiked(!!data);
    } catch (error) {
      console.error("Error checking like status:", error);
      setIsLiked(false); // Assume not liked on error
    }
  };

  const handleShare = async () => {
    if (!work) return;
    const shareData = {
      title: work.title,
      text: `快来看看这个折纸作品：${work.title}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        toast.success("作品已分享");
      } else {
        await navigator.clipboard.writeText(shareData.url);
        toast.success("链接已复制到剪贴板");
      }
    } catch (error) {
      console.error("分享失败:", error);
      toast.error("分享失败，请重试");
    }
  };

  const handleDownload = async () => {
    if (!work || !work.image_url) {
      toast.error("没有可下载的图片");
      return;
    }

    try {
      // 方法1：使用 fetch API 下载，绕过 CORS
      const response = await fetch(work.image_url);
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `${work.title || '折纸作品'}.jpg`;
        link.style.display = 'none';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // 清理URL对象
        window.URL.revokeObjectURL(url);
        
        toast.success("图片下载成功");
        return;
      }
    } catch (fetchError) {
      console.error("Fetch download failed:", fetchError);
    }

    try {
      // 方法2：尝试直接下载
      const link = document.createElement('a');
      link.href = work.image_url;
      link.download = `${work.title || '折纸作品'}.jpg`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success("开始下载");
    } catch (error) {
      console.error("Direct download failed:", error);
      
      // 方法3：降级到在新窗口打开图片
      try {
        const newWindow = window.open(work.image_url, '_blank');
        if (newWindow) {
          toast.success("图片已在新窗口打开，您可以右键保存");
        } else {
          throw new Error("无法打开新窗口");
        }
      } catch (windowError) {
        console.error("Window open failed:", windowError);
        
        // 方法4：复制图片链接
        try {
          await navigator.clipboard.writeText(work.image_url);
          toast.success("图片链接已复制到剪贴板");
        } catch (clipboardError) {
          console.error("Clipboard failed:", clipboardError);
          toast.error("下载失败，请手动保存图片");
        }
      }
    }
  };

  const handleDelete = async () => {
    if (!user || !work) return;
    
    // 检查是否是作品作者
    if (work.profiles.id !== user.id) {
      toast.error("您只能删除自己的作品");
      return;
    }
    
    setIsDeleting(true);
    
    try {
      // 1. 从Storage删除图片
      const imageUrl = work.image_url;
      if (imageUrl.includes('supabase')) {
        // 提取文件名
        const fileName = imageUrl.split('/').pop();
        if (fileName) {
          const { error: storageError } = await supabase.storage
            .from('origami-images')
            .remove([`public/${fileName}`]); // Corrected path for storage deletion
          
          if (storageError) {
            console.warn("Failed to delete image from storage:", storageError);
            // 继续删除数据库记录，即使图片删除失败
          }
        }
      }
      
      // 2. 从数据库删除作品记录
      const { error: deleteError } = await supabase
        .from('works')
        .delete()
        .eq('id', work.id);
      
      if (deleteError) {
        throw deleteError;
      }
      
      toast.success("作品删除成功");
      navigate("/"); // 返回首页
      
    } catch (error: any) {
      console.error("Error deleting work:", error);
      toast.error(`删除失败: ${error.message}`);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleLike = async () => {
    if (!user) {
      toast.error(t('auth.login_required'));
      navigate("/auth");
      return;
    }

    try {
      if (isLiked) {
        // 取消点赞
        await supabase
          .from("likes")
          .delete()
          .eq("work_id", id)
          .eq("user_id", user.id);
        
        setLikesCount(prev => Math.max(0, prev - 1));
        toast.success(t('common.unlike'));
      } else {
        // 添加点赞
        await supabase
          .from("likes")
          .insert({
            work_id: id,
            user_id: user.id
          });
        
        setLikesCount(prev => prev + 1);
        toast.success(t('common.like'));
      }
      setIsLiked(!isLiked);
    } catch (error) {
      console.error("Error toggling like:", error);
      // 模拟点赞功能
      setIsLiked(!isLiked);
      setLikesCount(prev => isLiked ? Math.max(0, prev - 1) : prev + 1);
      toast.success(isLiked ? t('common.unlike') : t('common.like'));
    }
  };

  const handleToggleFavorite = () => {
    if (!user) {
      toast.error(t('auth.login_required'));
      navigate("/auth");
      return;
    }

    if (!id) return;

    try {
      if (isFavorited) {
        // 移除收藏
        const success = removeFavorite(user.id, id);
        if (success) {
          setIsFavorited(false);
          toast.success(t('favorites.removed'));
        }
      } else {
        // 添加收藏
        addFavorite(user.id, id);
        setIsFavorited(true);
        toast.success(t('favorites.added'));
      }
    } catch (error) {
      console.error("Error toggling favorite:", error);
      toast.error("操作失败，请重试");
    }
  };

  const handleEditTutorial = () => {
    if (!user) {
      toast.error(t('auth.login_required'));
      navigate("/auth");
      return;
    }

    if (!work) {
      toast.error("作品信息加载中，请稍后重试");
      return;
    }

    // 检查是否是作品作者
    if (work.profiles.id !== user.id) {
      toast.error("您只能编辑自己作品的教程");
      return;
    }

    if (!hasTutorial || !tutorialId) {
      toast.error("该作品还没有教程");
      return;
    }

    setShowTutorialEdit(true);
  };

  const handleTutorialEditComplete = () => {
    setShowTutorialEdit(false);
    toast.success("教程更新成功！");
    // 可以在这里刷新教程状态
    checkTutorial();
  };

  const handleTutorialEditCancel = () => {
    setShowTutorialEdit(false);
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error(t('auth.login_required'));
      navigate("/auth");
      return;
    }

    if (!newComment.trim()) return;

    setSubmitting(true);
    try {
      const { error } = await supabase
        .from("comments")
        .insert({
          work_id: id,
          user_id: user.id,
          content: newComment.trim(),
        });

      if (error) throw error;

      toast.success(t('comments.submit_success'));
      setNewComment("");
      fetchComments();
    } catch (error) {
      console.error("Error posting comment:", error);
      // 模拟添加评论
      const newCommentObj = {
        id: `comment-${Date.now()}`,
        content: newComment.trim(),
        created_at: new Date().toISOString(),
        profiles: {
          name: user.user_metadata?.name || user.email || "匿名用户",
          avatar_url: user.user_metadata?.avatar_url || null,
        },
      };
      setComments((prev) => [newCommentObj, ...prev]);
      setNewComment("");
      toast.success(t('comments.submit_success') + ' (模拟)');
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-900 pb-16">
        <div className="px-4 py-4 border-b border-gray-700">
          <Skeleton className="h-8 w-32" />
        </div>
        <div className="px-4 py-6">
          <Skeleton className="w-full h-96 rounded-2xl" />
        </div>
        <div className="px-4 py-6 space-y-4">
          <Skeleton className="w-full h-32" />
          <Skeleton className="w-full h-24" />
        </div>
        <BottomNavbar />
      </div>
    );
  }

  if (!work) {
    return (
      <div className="min-h-screen bg-gray-900 pb-16 flex flex-col items-center justify-center text-white">
        <h2 className="text-2xl font-bold mb-4">{t('work.not_found')}</h2>
        <p className="text-gray-400 mb-8">{t('work.not_found_desc')}</p>
        <Button onClick={() => navigate("/")} className="bg-primary hover:bg-primary/90">
          {t('common.back_to_home')}
        </Button>
        <BottomNavbar />
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '昨天';
    if (diffDays < 7) return `${diffDays}天前`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)}周前`;
    return date.toLocaleDateString('zh-CN');
  };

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
            <ArrowLeft className="w-5 h-5 mr-2" />
            {t('common.back')}
          </Button>
          <h1 className="text-lg font-semibold text-white">{t('work.title')}</h1>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Button
              variant="ghost"
              size="sm"
              onClick={handleShare}
              className="text-gray-400 hover:text-white hover:bg-gray-800"
            >
              <Share2 className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDownload}
              className="text-gray-400 hover:text-white hover:bg-gray-800"
            >
              <Download className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* 作品图片 */}
      <div className="px-4 py-6">
        <div className="relative group">
          <div className="relative w-full max-h-[70vh] overflow-hidden rounded-2xl shadow-lg bg-gray-700">
            <img
              src={work.image_url}
              alt={work.title}
              className="w-full h-auto max-h-[70vh] object-contain"
              onError={(e) => {
                e.currentTarget.src = `https://via.placeholder.com/400x600/D4C4B0/FFFFFF?text=${encodeURIComponent(work.title)}`;
              }}
            />
          </div>
          
          {/* 悬停操作按钮 */}
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={handleLike}
                className={`w-10 h-10 rounded-full ${
                  isLiked 
                    ? 'bg-red-500 hover:bg-red-600 text-white' 
                    : 'bg-white/90 hover:bg-white text-gray-800'
                }`}
              >
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
              </Button>
              <Button
                size="sm"
                onClick={handleToggleFavorite}
                className={`w-10 h-10 rounded-full ${
                  isFavorited 
                    ? 'bg-yellow-500 hover:bg-yellow-600 text-white' 
                    : 'bg-white/90 hover:bg-white text-gray-800'
                }`}
              >
                <Bookmark className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
              </Button>
              <Button
                size="sm"
                onClick={handleShare}
                className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-gray-800"
              >
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* 作品信息 */}
      <div className="px-4 py-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            {/* 标题和描述 */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-white mb-2">{work.title}</h1>
              {work.description && (
                <p className="text-gray-300 leading-relaxed">{work.description}</p>
              )}
            </div>

            {/* 标签 */}
            {work.tags && work.tags.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-400">标签</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {work.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="bg-gray-700 text-gray-300">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* 作者信息 */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={work.profiles.avatar_url || undefined} />
                  <AvatarFallback className="bg-primary text-white">
                    {work.profiles.name[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-white">{work.profiles.name}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Calendar className="w-4 h-4" />
                    {formatDate(work.created_at)}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-4 text-gray-400">
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    <span className="text-sm">{work.views}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm">{likesCount}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-sm">{comments.length}</span>
                  </div>
                </div>
                
                {/* 删除按钮 - 只有作者可以看到 */}
                {user && work.profiles.id === user.id && (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="bg-gray-800 border-gray-700">
                      <AlertDialogHeader>
                        <AlertDialogTitle className="text-white">删除作品</AlertDialogTitle>
                        <AlertDialogDescription className="text-gray-300">
                          您确定要删除这个作品吗？此操作无法撤销，作品和图片将被永久删除。
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel className="bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600">
                          取消
                        </AlertDialogCancel>
                        <AlertDialogAction
                          onClick={handleDelete}
                          disabled={isDeleting}
                          className="bg-red-600 hover:bg-red-700 text-white"
                        >
                          {isDeleting ? "删除中..." : "删除"}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
                
                {/* 教程相关按钮 */}
                {hasTutorial && (
                  <div className="flex gap-2">
                    <Button
                      onClick={() => navigate(`/tutorial/${work.id}`, { state: { from: 'work-detail' } })}
                      variant="ghost"
                      size="sm"
                      className="text-blue-400 hover:text-blue-300 hover:bg-blue-900/20"
                    >
                      <BookOpen className="w-4 h-4 mr-1" />
                      查看教程
                    </Button>
                    {/* 编辑教程按钮 - 只有作者可以看到 */}
                    {user && work.profiles.id === user.id && (
                      <Button
                        onClick={handleEditTutorial}
                        variant="ghost"
                        size="sm"
                        className="text-green-400 hover:text-green-300 hover:bg-green-900/20"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        编辑教程
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>

            <Separator className="bg-gray-700 mb-6" />

            {/* 评论区域 */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-gray-400" />
                <h2 className="text-lg font-semibold text-white">{t('comments.title')} ({comments.length})</h2>
              </div>

              {/* 评论输入 */}
              {user ? (
                <form onSubmit={handleSubmitComment} className="space-y-4">
                  <div className="flex gap-3">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={user.user_metadata?.avatar_url || undefined} />
                      <AvatarFallback className="bg-primary text-white text-xs">
                        {user.user_metadata?.name?.[0] || user.email?.[0] || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <Textarea
                      placeholder={t('comments.placeholder')}
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 min-h-[60px]"
                    />
                  </div>
                  <Button type="submit" disabled={submitting} className="w-full">
                    {submitting ? t('comments.submitting') : t('comments.submit')}
                  </Button>
                </form>
              ) : (
                <Card className="bg-gray-700 border-gray-600 text-center p-4">
                  <CardContent className="p-0">
                    <p className="text-gray-300">{t('comments.login_to_comment')}</p>
                    <Button onClick={() => navigate("/auth")} className="mt-4">
                      {t('common.login')}
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* 评论列表 */}
              <div className="space-y-4">
                {comments.length === 0 ? (
                  <p className="text-gray-400 text-center">{t('comments.empty')}</p>
                ) : (
                  comments.map((comment) => (
                    <div key={comment.id} className="flex gap-3 items-start">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={comment.profiles.avatar_url || undefined} />
                        <AvatarFallback className="bg-gray-600 text-white text-xs">
                          {comment.profiles.name?.[0] || 'U'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 bg-gray-700 p-3 rounded-lg">
                        <p className="font-semibold text-white text-sm">
                          {comment.profiles.name}
                        </p>
                        <p className="text-gray-300 text-sm mt-1">{comment.content}</p>
                        <p className="text-gray-500 text-xs mt-2">
                          {formatDate(comment.created_at)}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 教程编辑组件 */}
      {showTutorialEdit && tutorialId && (
        <div className="px-4 py-6">
          <TutorialEdit
            workId={work.id}
            tutorialId={tutorialId}
            onComplete={handleTutorialEditComplete}
            onCancel={handleTutorialEditCancel}
          />
        </div>
      )}

      {/* 相关推荐 */}
      {!showTutorialEdit && (
        <div className="px-4 py-6">
          <RecommendationSection 
            context={{
              userId: user?.id,
              currentWorkId: id,
              userTags: work?.tags || [],
              userFavorites: user ? Object.keys(JSON.parse(localStorage.getItem('favorites') || '{}')[user.id] || {}) : [],
              userHistory: user ? Object.keys(JSON.parse(localStorage.getItem('favorites') || '{}')[user.id] || {}) : []
            }}
            title="相关推荐"
            showAlgorithm={false}
            limit={8}
          />
        </div>
      )}

      <BottomNavbar />
    </div>
  );
};

export default WorkDetail;