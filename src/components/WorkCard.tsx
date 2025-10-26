import { Card } from "@/components/ui/card";
import { Eye, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

interface WorkCardProps {
  id: string;
  title: string;
  imageUrl: string;
  author: {
    name: string;
    avatarUrl?: string;
  };
  views: number;
}

const WorkCard = ({ id, title, imageUrl, author, views }: WorkCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link to={`/work/${id}`}>
      <div 
        className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* 图片 */}
        <div className="relative overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* 悬停时显示的操作按钮 */}
          <div className={`absolute top-3 right-3 transition-all duration-300 ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
            <button className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-sm">
              <Heart className="w-4 h-4 text-gray-700" />
            </button>
          </div>
        </div>
        
        {/* 作品信息 */}
        <div className="p-3">
          <h3 className="font-medium text-sm text-gray-900 line-clamp-2 mb-2">{title}</h3>
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>{author.name}</span>
            <div className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              <span>{views}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default WorkCard;
