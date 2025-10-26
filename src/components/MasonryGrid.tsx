import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import WorkCard from "./WorkCard";
import { Skeleton } from "./ui/skeleton";

interface Work {
  id: string;
  title: string;
  image_url: string;
  views: number;
  profiles: {
    name: string;
    avatar_url: string | null;
  };
}

const MasonryGrid = () => {
  const [works, setWorks] = useState<Work[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWorks();
  }, []);

  const fetchWorks = async () => {
    try {
      const { data, error } = await supabase
        .from("works")
        .select(`
          id,
          title,
          image_url,
          views,
          profiles (
            name,
            avatar_url
          )
        `)
        .order("views", { ascending: false });

      if (error) throw error;
      setWorks(data || []);
    } catch (error) {
      console.error("Error fetching works:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
        {[...Array(8)].map((_, i) => (
          <Skeleton key={i} className="w-full h-64 break-inside-avoid" />
        ))}
      </div>
    );
  }

  if (works.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-2xl text-muted-foreground">暂无作品</p>
        <p className="text-muted-foreground mt-2">成为第一个上传作品的创作者吧！</p>
      </div>
    );
  }

  return (
    <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
      {works.map((work) => (
        <div key={work.id} className="break-inside-avoid">
          <WorkCard
            id={work.id}
            title={work.title}
            imageUrl={work.image_url}
            author={{
              name: work.profiles.name,
              avatarUrl: work.profiles.avatar_url || undefined,
            }}
            views={work.views}
          />
        </div>
      ))}
    </div>
  );
};

export default MasonryGrid;
