import { Code, Brain, Cloud, Database, Palette, Wrench } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const skills = [
  {
    category: "Languages",
    icon: Code,
    items: ["Python", "Java", "C", "JavaScript", "C++", "Swift", "HTML/CSS"],
    proficiency: 95,
  },
  {
    category: "Machine Learning",
    icon: Brain,
    items: ["TensorFlow", "PyTorch", "Scikit-learn", "Keras", "OpenCV", "OpenAI Gym", "CUDA"],
    proficiency: 90,
  },
  {
    category: "Cloud & Deployment",
    icon: Cloud,
    items: ["Google Cloud Platform", "Vercel", "Render", "Streamlit", "Docker"],
    proficiency: 85,
  },
  {
    category: "Databases",
    icon: Database,
    items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
    proficiency: 88,
  },
  {
    category: "Frontend",
    icon: Palette,
    items: ["React.js", "Bootstrap", "PHP", "Plotly"],
    proficiency: 92,
  },
  {
    category: "Tools & Frameworks",
    icon: Wrench,
    items: ["FastAPI", "Flask", "LangChain", "LangGraph", "Git", "Postman", "REST APIs"],
    proficiency: 90,
  },
];

const SkillsGallery = () => {
  return (
    <section id="skills" className="py-24 px-6 skylight-effect">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-playfair font-bold mb-4">
            Hall I: Skills Exhibition
          </h2>
          <p className="text-xl text-muted-foreground">
            A curated collection of technical expertise
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.category}
                variants={fadeInUp}
              >
                <Card
                  className="museum-frame p-8 bg-card hover:bg-card/80 transition-all group h-full"
                >
                  {/* Icon */}
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="mb-6 flex justify-center"
                  >
                    <div className="p-4 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                      <Icon className="w-10 h-10 text-accent" />
                    </div>
                  </motion.div>

                  {/* Category */}
                  <h3 className="text-2xl font-playfair font-semibold text-center mb-4">
                    {skill.category}
                  </h3>

                  {/* Skills List */}
                  <div className="flex flex-wrap gap-2 justify-center mb-6">
                    {skill.items.map((item) => (
                      <motion.span
                        key={item}
                        whileHover={{ scale: 1.1, backgroundColor: "hsl(var(--accent) / 0.2)" }}
                        className="px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground cursor-default"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>

                  {/* Proficiency Meter */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Proficiency</span>
                      <span className="text-accent font-semibold">{skill.proficiency}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-accent to-accent/70"
                      />
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsGallery;
