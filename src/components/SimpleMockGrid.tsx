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

const SimpleMockGrid = () => {
  const [works, setWorks] = useState<MockWork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMockWorks();
  }, []);

  const loadMockWorks = () => {
    setLoading(true);
    setTimeout(() => {
      // 创建简单的测试数据
      const mockWorks: MockWork[] = [
        {
          id: '1',
          title: '樱花折纸',
          imageUrl: 'https://picsum.photos/300/200?random=1',
          author: { name: '折纸大师', avatarUrl: undefined },
          views: 123
        },
        {
          id: '2',
          title: '千纸鹤',
          imageUrl: 'https://picsum.photos/300/250?random=2',
          author: { name: '纸艺师', avatarUrl: undefined },
          views: 456
        },
        {
          id: '3',
          title: '玫瑰花',
          imageUrl: 'https://picsum.photos/300/180?random=3',
          author: { name: '创意达人', avatarUrl: undefined },
          views: 789
        },
        {
          id: '4',
          title: '蝴蝶',
          imageUrl: 'https://picsum.photos/300/220?random=4',
          author: { name: '手工爱好者', avatarUrl: undefined },
          views: 234
        },
        {
          id: '5',
          title: '莲花',
          imageUrl: 'https://picsum.photos/300/190?random=5',
          author: { name: '艺术创作者', avatarUrl: undefined },
          views: 567
        }
      ];
      
      setWorks(mockWorks);
      setLoading(false);
    }, 1000);
  };

  if (loading) {
    return (
      <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
        {[...Array(6)].map((_, i) => (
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

export default SimpleMockGrid;
