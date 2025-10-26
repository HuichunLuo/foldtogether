import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MasonryGrid from "@/components/MasonryGrid";

const Community = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              梦境社区
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            与全球折纸爱好者一起分享创作与灵感
          </p>
        </div>

        <MasonryGrid />
      </div>

      <Footer />
    </div>
  );
};

export default Community;
