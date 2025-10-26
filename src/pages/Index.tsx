import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Tutorials from "@/components/Tutorials";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Tutorials />
      <Gallery />
      <Footer />
    </div>
  );
};

export default Index;
