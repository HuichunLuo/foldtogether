import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Eye, ArrowLeft, Share2, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";

interface WorkDetail {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  views: number;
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
  const { user } = useAuth();
  const [work, setWork] = useState<WorkDetail | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (id) {
      fetchWork();
      fetchComments();
      incrementViews();
    }
  }, [id]);

  const fetchWork = async () => {
    try {
      const { data, error } = await supabase
        .from("works")
        .select(`
          id,
          title,
          description,
          image_url,
          views,
          created_at,
          profiles (
            id,
            name,
            avatar_url
          )
        `)
        .eq("id", id)
        .single();

      if (error) throw error;
      setWork(data);
    } catch (error) {
      console.error("Error fetching work:", error);
      toast.error("加载作品失败");
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      const { data, error } = await supabase
        .from("comments")
        .select(`
          id,
          content,
          created_at,
          profiles (
            name,
            avatar_url
          )
        `)
        .eq("work_id", id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setComments(data || []);
    } catch (error) {
      console.error("Error fetching comments:", error);
    }
  };

  const incrementViews = async () => {
    try {
      await supabase.rpc("increment_work_views", { work_id: id });
    } catch (error) {
      console.error("Error incrementing views:", error);
    }
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("请先登录");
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

      toast.success("评论发布成功");
      setNewComment("");
      fetchComments();
    } catch (error) {
      console.error("Error posting comment:", error);
      toast.error("评论发布失败");
    } finally {
      setSubmitting(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("链接已复制到剪贴板");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-24">
          <Skeleton className="w-full max-w-4xl mx-auto h-96" />
        </div>
      </div>
    );
  }

  if (!work) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-24 text-center">
          <h2 className="text-2xl font-bold mb-4">作品不存在</h2>
          <Link to="/">
            <Button>返回首页</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-24 max-w-5xl">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          返回
        </Button>

        <Card className="overflow-hidden glass-card border-white/5">
          <div className="relative">
            <img
              src={work.image_url}
              alt={work.title}
              className="w-full max-h-[600px] object-contain bg-black"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
          </div>
          <CardContent className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <h1 className="text-4xl font-bold mb-4">{work.title}</h1>
                {work.description && (
                  <p className="text-lg text-muted-foreground mb-6">{work.description}</p>
                )}
              </div>
              <Button variant="outline" size="icon" onClick={handleShare}>
                <Share2 className="w-5 h-5" />
              </Button>
            </div>

            <div className="flex items-center justify-between border-t border-b py-4 mb-8">
              <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarImage src={work.profiles.avatar_url || undefined} />
                  <AvatarFallback>{work.profiles.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{work.profiles.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(work.created_at).toLocaleDateString("zh-CN")}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Eye className="w-5 h-5" />
                <span className="font-medium">{work.views}</span>
              </div>
            </div>

            {/* Comments Section */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                <h2 className="text-2xl font-bold">评论 ({comments.length})</h2>
              </div>

              {user ? (
              <form onSubmit={handleSubmitComment} className="space-y-4">
                <Textarea
                  placeholder="分享您的想法..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="min-h-24 bg-white/5 border-white/10 focus:border-primary/50"
                />
                <Button type="submit" disabled={submitting || !newComment.trim()} variant="glass">
                  {submitting ? "发布中..." : "发布评论"}
                </Button>
              </form>
              ) : (
                <Card className="p-6 text-center glass-card border-white/5">
                  <p className="text-muted-foreground mb-4">登录后参与评论</p>
                  <Link to="/auth">
                    <Button>登录</Button>
                  </Link>
                </Card>
              )}

              <div className="space-y-4">
                {comments.map((comment) => (
                <Card key={comment.id} className="p-6 glass-card border-white/5">
                  <div className="flex items-start gap-4">
                      <Avatar>
                        <AvatarImage src={comment.profiles.avatar_url || undefined} />
                        <AvatarFallback>{comment.profiles.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <p className="font-semibold">{comment.profiles.name}</p>
                          <span className="text-sm text-muted-foreground">
                            {new Date(comment.created_at).toLocaleDateString("zh-CN")}
                          </span>
                        </div>
                        <p className="text-foreground">{comment.content}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default WorkDetail;
