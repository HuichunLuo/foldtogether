import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TutorialCardProps {
  title: string;
  description: string;
  difficulty: string;
  image: string;
  time: string;
}

const TutorialCard = ({ title, description, difficulty, image, time }: TutorialCardProps) => {
  const getDifficultyColor = (level: string) => {
    switch (level) {
      case "初级":
        return "bg-accent text-accent-foreground";
      case "中级":
        return "bg-secondary text-secondary-foreground";
      case "高级":
        return "bg-primary text-primary-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden bg-gradient-to-b from-card to-card/80">
      <div className="aspect-square overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <CardHeader>
        <div className="flex items-center justify-between mb-2">
          <Badge className={getDifficultyColor(difficulty)}>{difficulty}</Badge>
          <span className="text-sm text-muted-foreground">{time}</span>
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardHeader>
    </Card>
  );
};

export default TutorialCard;
