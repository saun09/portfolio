import { Briefcase, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const experiences = [
  {
    role: "AI/ML Intern",
    company: "AGR Knowledge Services Pvt Ltd",
    period: "May 2025 – July 2025",
    description:
      "Developed interactive tools using LLMs and RAG for Excel based trade analysis.",
    achievements: [
      'Built "Xelly" - a Python (Flask, FastAPI) + React web app to clean and cluster 30,000+ rows of Excel data per run using cosine similarity and fuzzy matching.',
      "Integrated Prophet and scikit-learn for forecasting. Reduced preprocessing time by 50% with interactive insights via Plotly, and Redis-based session handling.",
    ],
    color: "from-amber-500/20 to-orange-500/20",
  },
  {
    role: "Research Associate",
    company: "Somaiya Machine Learning Research Association",
    period: "August 2024 – June 2025",
    description:
      "Researched legal document analysis using LLMs and VLMs to improve public access to legal knowledge.",
    achievements: [
      "Conducted workshops for 100+ students to simplify and teach core machine learning concepts.",
    ],
    color: "from-blue-500/20 to-indigo-500/20",
  },
  {
    role: "Data Science Intern",
    company: "Software Development Center",
    period: "May 2024 – July 2024",
    description:
      "Scraped and preprocessed 1000+ Hindi poetry samples using text normalization, tokenization, and formatting for generative AI.",
    achievements: [
      "Trained LSTM models to generate poems mimicking the style of original poets.",
    ],
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    role: "Battery Management System (BMS) and ECU Developer",
    company: "Orion Racing India",
    period: "September 2023 – May 2024",
    description:
      "Developed ECU logic for motor torque, APP signals, and battery stack monitoring.",
    achievements: [
      "Implemented critical safety and performance features for electric racing vehicle systems.",
    ],
    color: "from-green-500/20 to-teal-500/20",
  },
];

const ExperienceCorridor = () => {
  return (
    <section id="experience" className="py-24 px-6 skylight-effect">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-playfair font-bold mb-4">
            Hall IV: Experience Corridor
          </h2>
          <p className="text-xl text-muted-foreground">
            A journey through professional achievements
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <motion.div 
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-accent via-accent to-transparent hidden md:block origin-top" 
          />

          {/* Experience Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className={`relative md:w-1/2 ${index % 2 === 0 ? "md:ml-0 md:mr-auto" : "md:ml-auto md:mr-0 md:text-right"}`}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card
                    className={`museum-frame p-8 bg-gradient-to-br ${exp.color} backdrop-blur-sm group`}
                  >
                    {/* Company Badge */}
                    <div
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 mb-4 ${
                        index % 2 === 0 ? "" : "md:ml-auto"
                      }`}
                    >
                      <Briefcase className="w-4 h-4 text-accent" />
                      <span className="font-semibold text-sm">{exp.company}</span>
                    </div>

                    {/* Role */}
                    <motion.h3 
                      whileHover={{ x: index % 2 === 0 ? 10 : -10 }}
                      className="text-2xl font-playfair font-bold mb-2 group-hover:text-accent transition-colors"
                    >
                      {exp.role}
                    </motion.h3>

                    {/* Period */}
                    <div className={`flex items-center gap-2 mb-4 text-muted-foreground ${
                      index % 2 === 0 ? "" : "md:justify-end"
                    }`}>
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{exp.period}</span>
                    </div>

                    {/* Description */}
                    <p className="text-foreground mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Achievements */}
                    <ul className={`space-y-2 text-sm text-muted-foreground ${
                      index % 2 === 0 ? "" : "md:text-right"
                    }`}>
                      {exp.achievements.map((achievement, i) => (
                        <motion.li 
                          key={i} 
                          initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.2 + i * 0.1 }}
                          className="flex items-start gap-2"
                        >
                          <span className="text-accent mt-1">•</span>
                          <span>{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>

                {/* Timeline Dot */}
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.5, type: "spring" }}
                  className={`hidden md:block absolute top-1/2 ${index % 2 === 0 ? "right-0 -translate-x-1/2" : "left-0 translate-x-1/2"} transform -translate-y-1/2 w-4 h-4 bg-accent rounded-full border-4 border-background shadow-lg`} 
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceCorridor;
