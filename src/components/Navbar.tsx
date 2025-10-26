import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">🦢</span>
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            折纸艺术
          </span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          <a href="#home" className="text-foreground hover:text-primary transition-colors">
            首页
          </a>
          <a href="#tutorials" className="text-foreground hover:text-primary transition-colors">
            教程
          </a>
          <a href="#gallery" className="text-foreground hover:text-primary transition-colors">
            作品
          </a>
          <a href="#about" className="text-foreground hover:text-primary transition-colors">
            关于
          </a>
        </div>

        <Button className="hidden md:flex">开始学习</Button>
      </div>
    </nav>
  );
};

export default Navbar;
