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
      <Card 
        className="group overflow-hidden hover:shadow-[var(--shadow-elevated)] transition-all duration-500 cursor-pointer bg-card/50 backdrop-blur-sm border-white/5"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative overflow-hidden rounded-lg">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
          />
          
          {/* Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-60'}`}>
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="font-bold text-xl mb-3 line-clamp-2">{title}</h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                    {author.avatarUrl ? (
                      <img
                        src={author.avatarUrl}
                        alt={author.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-sm font-medium">{author.name[0]}</span>
                    )}
                  </div>
                  <span className="text-sm font-medium">{author.name}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                    <Eye className="w-4 h-4" />
                    <span className="font-medium">{views}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hover Heart */}
          <div className={`absolute top-4 right-4 transition-all duration-300 ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
            <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors">
              <Heart className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default WorkCard;
