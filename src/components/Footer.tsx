import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative border-t border-white/10 py-16 mt-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl">
                📄
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                一纸幻想
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              一纸一世界<br />
              梦与折叠的艺术
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-foreground">快速导航</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li><Link to="/" className="hover:text-primary transition-colors">首页</Link></li>
              <li><Link to="/tutorials" className="hover:text-primary transition-colors">教程</Link></li>
              <li><Link to="/community" className="hover:text-primary transition-colors">社区</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">关于</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-foreground">社交媒体</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Pinterest</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">微信公众号</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-foreground">联系我们</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>📧 contact@origamifantasy.com</li>
              <li>📱 微信公众号：一纸幻想</li>
              <li>📍 探索创意无限</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-muted-foreground">
            © 2025 一纸幻想 · 让每一次折叠都是一次创造
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
