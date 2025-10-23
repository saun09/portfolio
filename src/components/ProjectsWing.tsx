import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import marbleTexture from "@/assets/marble-texture.jpg";

const projects = [
  {
    title: "Fasal Forecast",
    subtitle: "Crop Disease Prediction System",
    description:
      "Built mobile + web app using Flutter, Flask, TensorFlow for real-time disease detection. Used InceptionV3 (transfer learning) integrated with environmental data and treatment advice.",
    tech: ["Flutter", "Flask", "TensorFlow", "InceptionV3"],
    links: {
      github: "#",
      demo: "#",
    },
  },
  {
    title: "Quizzila",
    subtitle: "Interactive Quiz Platform",
    description:
      "Created an interactive, full-stack quiz web app using PHP, MySQL, JavaScript, and Bootstrap 5. Features user registration, quiz creation, attempt tracking, instant scoring, and profile management with secure session handling.",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap 5"],
    links: {
      github: "#",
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
      github: "#",
      demo: "#",
    },
  },
  {
    title: "Xelly",
    subtitle: "Excel Trade Analysis Tool",
    description:
      "Python (Flask, FastAPI) + React web app to clean and cluster 30,000+ rows of Excel data per run using cosine similarity and fuzzy matching. Integrated Prophet and scikit-learn for forecasting.",
    tech: ["Flask", "FastAPI", "React", "Prophet", "scikit-learn"],
    links: {
      github: "#",
      demo: "#",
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
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-playfair font-bold mb-4">
            Hall II: Projects Wing
          </h2>
          <p className="text-xl text-muted-foreground">
            Innovative solutions displayed as digital exhibits
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className="museum-frame p-8 bg-card/95 backdrop-blur-sm group"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Pedestal Effect */}
              <div className="mb-6 h-2 bg-gradient-to-r from-transparent via-accent to-transparent" />

              {/* Title */}
              <h3 className="text-3xl font-playfair font-bold mb-2 group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              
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
                  <span
                    key={tech}
                    className="px-3 py-1 bg-accent/10 border border-accent/20 rounded text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4">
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
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsWing;
