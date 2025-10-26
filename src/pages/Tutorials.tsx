import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Tutorials = () => {
  const tutorials = [
    {
      title: "经典纸鹤",
      description: "学习最传统的折纸技巧，创造优雅的纸鹤",
      difficulty: "初级",
      time: "15分钟",
    },
    {
      title: "荷花绽放",
      description: "掌握复杂的折叠技巧，制作立体荷花",
      difficulty: "中级",
      time: "30分钟",
    },
    {
      title: "蝴蝶起舞",
      description: "挑战精细的折纸艺术，创作栩栩如生的蝴蝶",
      difficulty: "高级",
      time: "45分钟",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              折纸教程
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            从基础到进阶，循序渐进掌握折纸技巧
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tutorials.map((tutorial, index) => (
            <Card key={index} className="hover:shadow-[var(--shadow-card)] transition-all duration-300 glass-card border-white/5 hover:border-primary/30">
              <CardHeader>
                <CardTitle>{tutorial.title}</CardTitle>
                <CardDescription>{tutorial.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">
                    {tutorial.difficulty}
                  </span>
                  <span className="text-muted-foreground">{tutorial.time}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Tutorials;
