import { ArrowDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import museumEntrance from "@/assets/museum-entrance.jpg";
import aiArt from "@/assets/ai-art.jpg";
import { motion } from "framer-motion";
import { fadeInUp, scaleIn } from "@/lib/animations";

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
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 bg-background/60 backdrop-blur-sm" 
      />
      
      {/* Skylight Effect */}
      <motion.div 
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-b from-accent/20 via-accent/10 to-transparent" 
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Floating Preview Image */}
      {/*   <motion.div 
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          className="mb-12 flex justify-center"
        >
          <motion.div 
            animate={{ 
              y: [0, -20, 0] 
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            whileHover={{ scale: 1.1, rotateY: 10 }}
            className="museum-frame p-4 bg-card rounded-lg cursor-pointer mt-20"
            style={{ transformStyle: "preserve-3d" }}
          >
            <img
              src={aiArt}
              alt="AI Art Preview"
              className="w-24 h-64 object-cover rounded mt-5"
            />
          </motion.div>
        </motion.div> */}

        {/* Title */}
        <motion.h1 
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="text-7xl md:text-8xl lg:text-9xl font-playfair font-bold mb-6 text-gradient-gold"
        >
          Saundarya Subramaniam
        </motion.h1>

        {/* Subtitle */}
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
            <Sparkles className="text-accent w-6 h-6" />
          </motion.div>
          <p className="text-xl md:text-2xl text-muted-foreground">
            AI/ML Engineer • Full-Stack Developer • Researcher
          </p>
          <motion.div animate={{ rotate: -360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
            <Sparkles className="text-accent w-6 h-6" />
          </motion.div>
        </motion.div>

        {/* Description */}
        <motion.p 
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
          className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto"
        >
          Welcome to my digital gallery, where technology meets artistry. Each project, research paper, 
          and achievement is curated like a masterpiece in this AI-driven museum experience.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={scrollToSkills}
              size="lg"
              className="group bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-lg"
            >
              Enter the Gallery
              <motion.div 
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="ml-2 inline-block"
              >
                <ArrowDown />
              </motion.div>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default GrandEntrance;
