import { Code, Brain, Cloud, Database, Palette, Wrench } from "lucide-react";
import { Card } from "@/components/ui/card";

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
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-playfair font-bold mb-4">
            Hall I: Skills Exhibition
          </h2>
          <p className="text-xl text-muted-foreground">
            A curated collection of technical expertise
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <Card
                key={skill.category}
                className="museum-frame p-8 bg-card hover:bg-card/80 transition-all group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className="mb-6 flex justify-center">
                  <div className="p-4 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-10 h-10 text-accent" />
                  </div>
                </div>

                {/* Category */}
                <h3 className="text-2xl font-playfair font-semibold text-center mb-4">
                  {skill.category}
                </h3>

                {/* Skills List */}
                <div className="flex flex-wrap gap-2 justify-center mb-6">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Proficiency Meter */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Proficiency</span>
                    <span className="text-accent font-semibold">{skill.proficiency}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent to-accent/70 transition-all duration-1000"
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsGallery;
