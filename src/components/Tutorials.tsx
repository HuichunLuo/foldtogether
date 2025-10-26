import TutorialCard from "./TutorialCard";
import cranePink from "@/assets/crane-pink.jpg";
import lotusGreen from "@/assets/lotus-green.jpg";
import butterflyBlue from "@/assets/butterfly-blue.jpg";

const Tutorials = () => {
  const tutorials = [
    {
      title: "经典纸鹤",
      description: "学习最传统的折纸技巧，创造优雅的纸鹤",
      difficulty: "初级",
      image: cranePink,
      time: "15分钟"
    },
    {
      title: "荷花绽放",
      description: "掌握复杂的折叠技巧，制作立体荷花",
      difficulty: "中级",
      image: lotusGreen,
      time: "30分钟"
    },
    {
      title: "蝴蝶起舞",
      description: "挑战精细的折纸艺术，创作栩栩如生的蝴蝶",
      difficulty: "高级",
      image: butterflyBlue,
      time: "45分钟"
    }
  ];

  return (
    <section id="tutorials" className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              折纸教程
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            从基础到进阶，循序渐进掌握折纸技巧
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tutorials.map((tutorial, index) => (
            <div 
              key={index}
              className="animate-fold-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <TutorialCard {...tutorial} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tutorials;
