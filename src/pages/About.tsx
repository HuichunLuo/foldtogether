import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-24 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              关于我们
            </span>
          </h1>
          <p className="text-xl text-muted-foreground">
            一纸一世界，梦与折叠的艺术
          </p>
        </div>

        <div className="space-y-8">
          <Card className="glass-card border-white/5">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-4">品牌理念</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                折纸，不仅是一门古老的艺术，更是连接现实与幻想的桥梁。
                在这里，每一张纸都承载着无限可能，每一次折叠都是创造的开始。
                我们相信，通过双手的温度和创意的火花，简单的纸张能够变成令人惊叹的艺术品。
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/5">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-4">我们的使命</h2>
              <ul className="space-y-3 text-lg text-muted-foreground">
                <li>• 传承和发扬传统折纸艺术</li>
                <li>• 为创作者提供展示和交流的平台</li>
                <li>• 让更多人感受手工艺术的魅力</li>
                <li>• 构建一个充满创意和温度的社区</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/5">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-4">联系我们</h2>
              <div className="space-y-2 text-lg text-muted-foreground">
                <p>📧 邮箱：contact@origamifantasy.com</p>
                <p>📱 微信公众号：一纸幻想</p>
                <p>📷 Instagram：@origami_fantasy</p>
                <p>📌 Pinterest：origamifantasy</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
