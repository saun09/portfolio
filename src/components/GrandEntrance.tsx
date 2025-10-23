import { ArrowDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import museumEntrance from "@/assets/museum-entrance.jpg";
import aiArt from "@/assets/ai-art.jpg";

const GrandEntrance = () => {
  const scrollToSkills = () => {
    document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="entrance"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${museumEntrance})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
      
      {/* Skylight Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-b from-accent/20 via-accent/10 to-transparent animate-glow" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Floating Preview Image */}
        <div className="mb-12 flex justify-center">
          <div className="museum-frame p-4 bg-card rounded-lg animate-float">
            <img
              src={aiArt}
              alt="AI Art Preview"
              className="w-64 h-64 object-cover rounded"
            />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-7xl md:text-8xl lg:text-9xl font-playfair font-bold mb-6 text-gradient-gold animate-fade-in-up">
          Saundarya Subramaniam
        </h1>

        {/* Subtitle */}
        <div className="flex items-center justify-center gap-3 mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <Sparkles className="text-accent w-6 h-6" />
          <p className="text-xl md:text-2xl text-muted-foreground">
            AI/ML Engineer • Full-Stack Developer • Researcher
          </p>
          <Sparkles className="text-accent w-6 h-6" />
        </div>

        {/* Description */}
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          Welcome to my digital gallery, where technology meets artistry. Each project, research paper, 
          and achievement is curated like a masterpiece in this AI-driven museum experience.
        </p>

        {/* CTA Button */}
        <Button
          onClick={scrollToSkills}
          size="lg"
          className="group bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-lg animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          Enter the Gallery
          <ArrowDown className="ml-2 group-hover:translate-y-1 transition-transform" />
        </Button>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default GrandEntrance;
