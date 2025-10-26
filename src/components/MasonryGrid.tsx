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
