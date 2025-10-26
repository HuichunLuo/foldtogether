import { Card } from "@/components/ui/card";
import { Eye } from "lucide-react";
import { Link } from "react-router-dom";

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
  return (
    <Link to={`/work/${id}`}>
      <Card className="group overflow-hidden hover:shadow-[var(--shadow-hover)] transition-all duration-500 cursor-pointer bg-card">
        <div className="relative overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <h3 className="font-bold text-lg mb-1">{title}</h3>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  {author.avatarUrl && (
                    <img
                      src={author.avatarUrl}
                      alt={author.name}
                      className="w-6 h-6 rounded-full"
                    />
                  )}
                  <span>{author.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  <span>{views}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default WorkCard;
