import { FileText, Award, Trophy, Music, Heart, Code2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const research = [
  {
    title: "Comparative Analysis of Deep Learning Models for Crop Disease Detection",
    authors: "Saundarya Subramaniam, Shalini Majumdar, Shantanu Nadar, Kaustubh Kulkarni",
    description:
      "Conducted comparative evaluation of five deep learning models on a dataset of over 130,000 crop images. Demonstrated effectiveness of transfer learning, with custom CNN achieving 95.76% classification accuracy.",
    links: {
      arxiv: "https://arxiv.org/abs/2506.20323",
      
    },
  },
];

const certifications = [
  {
    title: "Reinforcement Learning - NPTEL",
    period: "July 2024 - October 2024",
    link: "https://drive.google.com/file/d/1t7ay6Yw1zG_mcOyYsWjn2bZ0oAG1blad/view",
    icon: Code2,
  },
  {
    title: "Introduction to Multi-Agent AI Systems - IUCEE",
    period: "December 2024 - January 2025",
    link: "https://drive.google.com/file/d/1vCktHBB3qXiUIkxi87cblGX_aj10UGc5/view",
    icon: Code2,
  },
];

const achievements = [
  {
    title: "HackerRank Excellence",
    description: "saundarya_s1 - Gold badges in Python and C",
    icon: Trophy,
  },
  {
    title: "LeetCode Problem Solver",
    description: "saun09 - Solved 100+ problems with 50-Day Streak badge",
    icon: Award,
  },
  {
    title: "National Violin Scholarship",
    description: "Awarded by the Ministry of Culture. Passed 4 classical music examinations.",
    icon: Music,
  },
  {
    title: "Community Service",
    description: "Volunteer work using music therapy at old age homes and AnamPrem (supporting blind and deaf-mute children).",
    icon: Heart,
  },
];

const ResearchAchievements = () => {
  return (
    <section id="research" className="py-24 px-6 marble-bg">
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
            Hall III: Research & Achievements
          </h2>
          <p className="text-xl text-muted-foreground">
            Scholarly contributions and accolades
          </p>
        </motion.div>

        {/* Research Papers */}
        <div className="mb-16">
          <motion.h3 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-playfair font-semibold mb-8 text-center"
          >
            Research Publications
          </motion.h3>
          {research.map((paper, index) => (
            <motion.div
              key={paper.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="museum-frame p-8 bg-card mb-8">
                  <div className="flex items-start gap-6">
                    <motion.div 
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="p-4 rounded-full bg-accent/10"
                    >
                      <FileText className="w-8 h-8 text-accent" />
                    </motion.div>
                    <div className="flex-1">
                      <h4 className="text-2xl font-playfair font-bold mb-2">
                        {paper.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-4 italic">
                        {paper.authors}
                      </p>
                      <p className="text-muted-foreground mb-6">
                        {paper.description}
                      </p>
                      <div className="flex gap-4">
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button variant="outline" size="sm" asChild>
                            <a href={paper.links.arxiv} target="_blank" rel="noopener noreferrer">
                              arXiv
                            </a>
                          </Button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        {/*   <Button variant="outline" size="sm" asChild>
                            <a href={paper.links.drive} target="_blank" rel="noopener noreferrer">
                              Google Drive
                            </a>
                          </Button> */}
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </div>

       {/* Certifications */}
<div className="mb-16">
  <motion.h3 
    initial={{ opacity: 0, x: 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="text-3xl font-playfair font-semibold mb-8 text-center"
  >
    Certifications
  </motion.h3>
  <motion.div 
    variants={staggerContainer}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    className="grid grid-cols-1 md:grid-cols-2 gap-6"
  >
    {certifications.map((cert, index) => {
      const Icon = cert.icon;
      return (
        <motion.div
          key={cert.title}
          variants={fadeInUp}
        >
          <motion.div whileHover={{ scale: 1.03 }}>
            <Card className="museum-frame p-6 bg-card group h-full">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="p-3 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors"
                  >
                    <Icon className="w-6 h-6 text-accent" />
                  </motion.div>
                  <div>
                    <h4 className="font-semibold text-lg">{cert.title}</h4>
                    <p className="text-sm text-muted-foreground">{cert.period}</p>
                  </div>
                </div>
                
                {/* Button for link */}
                {cert.link && (
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button variant="outline" size="sm" asChild>
                      <a href={cert.link} target="_blank" rel="noopener noreferrer">
                        View Certificate
                      </a>
                    </Button>
                  </motion.div>
                )}
              </div>
            </Card>
          </motion.div>
        </motion.div>
      );
    })}
  </motion.div>
</div>

        {/* Achievements */}
        <div>
          <h3 className="text-3xl font-playfair font-semibold mb-8 text-center">
            Achievements & Recognition
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <Card
                  key={achievement.title}
                  className="museum-frame p-6 bg-card group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors flex-shrink-0">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">{achievement.title}</h4>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Education */}
        <div className="mt-16">
          <h3 className="text-3xl font-playfair font-semibold mb-8 text-center">
            Education
          </h3>
          <Card className="museum-frame p-8 bg-card max-w-4xl mx-auto">
            <div className="text-center">
              <h4 className="text-2xl font-playfair font-bold mb-2">
                BTech in Computer Engineering
              </h4>
              <p className="text-accent mb-2">K.J. Somaiya College of Engineering</p>
              <p className="text-muted-foreground mb-4">2023 - 2027</p>
              <div className="flex justify-center gap-8 text-sm">
                <div>
                  <p className="font-semibold">Main Program</p>
                  <p className="text-accent">CGPA: 9.5/10</p>
                </div>
                <div className="h-12 w-px bg-border" />
                <div>
                  <p className="font-semibold">Honors - Software and Mobile Application Development</p>
                  <p className="text-accent">CGPA: 10/10</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ResearchAchievements;
