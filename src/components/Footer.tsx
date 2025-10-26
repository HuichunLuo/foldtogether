const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">🦢</span>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                折纸艺术
              </span>
            </div>
            <p className="text-muted-foreground">
              传承传统，创新未来
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">快速导航</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#home" className="hover:text-primary transition-colors">首页</a></li>
              <li><a href="#tutorials" className="hover:text-primary transition-colors">教程</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">作品</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">学习资源</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">入门指南</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">进阶技巧</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">视频教程</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">联系我们</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">关于我们</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">合作联系</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">社区</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-muted-foreground">
          <p>© 2024 折纸艺术. 让纸张成为艺术</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
