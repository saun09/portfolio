import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import marbleTexture from "@/assets/marble-texture.jpg";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const projects = [
  {
    title: "Fasal Forecast",
    subtitle: "Crop Disease Prediction System",
    description:
      "Built mobile + web app using Flutter, Flask, TensorFlow for real-time disease detection. Used InceptionV3 (transfer learning) integrated with environmental data and treatment advice.",
    tech: ["Flutter", "Flask", "TensorFlow", "InceptionV3"],
    links: {
      github: "https://github.com/saun09/Crop-Disease-and-Prediction-Managment-System",
      //demo: "#",
    },
  },
  {
    title: "Quizzila",
    subtitle: "Interactive Quiz Platform",
    description:
      "Created an interactive, full-stack quiz web app using PHP, MySQL, JavaScript, and Bootstrap 5. Features user registration, quiz creation, attempt tracking, instant scoring, and profile management with secure session handling.",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap 5"],
    links: {
      github: "https://github.com/saun09/Quizzilla",
      demo: "#",
    },
  },
  {
    title: "Preference-Based Bandit Simulator",
    subtitle: "Biased Human Feedback Analysis",
    description:
      "Simulated biased user feedback in bandits (E-Greedy, Thompson Sampling); measured regret and fairness. Visualized performance using Streamlit, Pandas, and Matplotlib.",
    tech: ["Python", "Streamlit", "Pandas", "Matplotlib"],
    links: {
      github: "https://github.com/saun09/A-Bandit-Simulator-with-Biased-Human-Feedback",
      demo: "https://saun09-a-bandit-simulator-with-biased-human-feedback.streamlit.app/",
    },
  },
  {
    title: "Xelly",
    subtitle: "Excel Trade Analysis Tool",
    description:
      "Python (Flask, FastAPI) + React web app to clean and cluster 30,000+ rows of Excel data per run using cosine similarity and fuzzy matching. Integrated Prophet and scikit-learn for forecasting.",
    tech: ["Flask", "FastAPI", "React", "Prophet", "scikit-learn"],
    links: {
      github: "https://github.com/saun09/clean-excel",
      demo: "https://clean-excel.vercel.app/",
    },
  },
];

const ProjectsWing = () => {
  return (
    <section
      id="projects"
      className="py-24 px-6 relative"
      style={{
        backgroundImage: `url(${marbleTexture})`,
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-background/90" />
      
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Section Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-playfair font-bold mb-4">
            Hall II: Projects Wing
          </h2>
          <p className="text-xl text-muted-foreground">
            My projects
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={fadeInUp}
            >
              <motion.div
                whileHover={{ 
                  y: -10, 
                  boxShadow: "0 20px 60px -20px hsl(var(--accent) / 0.5)"
                }}
                transition={{ duration: 0.3 }}
              >
                <Card className="museum-frame p-8 bg-card/95 backdrop-blur-sm group h-full">
                  {/* Pedestal Effect */}
                  <motion.div 
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    className="mb-6 h-2 bg-gradient-to-r from-transparent via-accent to-transparent" 
                  />

                  {/* Title */}
                  <motion.h3 
                    whileHover={{ x: 10 }}
                    className="text-3xl font-playfair font-bold mb-2 group-hover:text-accent transition-colors"
                  >
                    {project.title}
                  </motion.h3>
                  
                  <p className="text-accent text-sm uppercase tracking-wider mb-4">
                    {project.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="px-3 py-1 bg-accent/10 border border-accent/20 rounded text-sm font-medium cursor-default"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        variant="outline"
                        size="sm"
                        className="group/btn"
                        asChild
                      >
                        <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2 group-hover/btn:rotate-12 transition-transform" />
                          View Code
                        </a>
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        size="sm"
                        className="bg-accent hover:bg-accent/90 group/btn"
                        asChild
                      >
                        <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                          View Exhibit
                          <ExternalLink className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                        </a>
                      </Button>
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsWing;
