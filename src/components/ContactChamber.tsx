import { Mail, Github, Linkedin, FileText, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import marbleTexture from "@/assets/marble-texture.jpg";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";
import { useState } from "react";

const socialLinks = [
  { name: "GitHub", icon: Github, url: "https://github.com/saun09", handle: "saun09" },
  { name: "LinkedIn", icon: Linkedin, url: "https://linkedin.com/in/saundarya-subramaniam", handle: "Saundarya Subramaniam" },
  { name: "Medium", icon: FileText, url: "https://medium.com/@saundaryasubramaniam", handle: "Saundarya Subramaniam" },
  { name: "LeetCode", icon: Code, url: "https://leetcode.com/saun09", handle: "saun09" },
];

const ContactChamber = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setLoading(true);

    try {
      const response = await fetch("https://formspree.io/f/mkgqdwln", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (response.ok) {
        setSuccess(true);
        form.reset();
        setTimeout(() => setSuccess(false), 5000);
      } else {
        const data = await response.json();
        console.error("Formspree error:", data);
        alert("Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 relative min-h-screen flex items-center"
      style={{
        backgroundImage: `url(${marbleTexture})`,
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-background/90" />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-playfair font-bold mb-4">
            Final Chamber: Contact
          </h2>
          <p className="text-xl text-muted-foreground">
            Let's Build Something Timeless
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="museum-frame p-8 bg-card/95 backdrop-blur-sm">
              <h3 className="text-2xl font-playfair font-bold mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                  <Input id="name" name="name" placeholder="Your name" className="bg-background/50" required />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <Input id="email" name="email" type="email" placeholder="your.email@example.com" className="bg-background/50" required />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                  <Textarea id="message" name="message" placeholder="Your message..." rows={6} className="bg-background/50" required />
                </div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" size="lg" disabled={loading}>
                    <Mail className="w-4 h-4 mr-2" />
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </motion.div>

                {success && <p className="text-green-500 mt-2 text-center">Message sent successfully!</p>}
              </form>
            </Card>
          </motion.div>

          {/* Social Links & Info */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Direct Contact */}
            <Card className="museum-frame p-8 bg-card/95 backdrop-blur-sm">
              <h3 className="text-2xl font-playfair font-bold mb-6">Direct Contact</h3>
              <div className="space-y-4">
                <a
                  href="mailto:saundaryasubramaniam@gmail.com"
                  className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
                >
                  <div className="p-2 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <span>saundaryasubramaniam@gmail.com</span>
                </a>
              </div>
            </Card>

            {/* Social Links */}
            <Card className="museum-frame p-8 bg-card/95 backdrop-blur-sm">
              <h3 className="text-2xl font-playfair font-bold mb-6">Connect Online</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 rounded-lg bg-muted/50 hover:bg-accent/10 border border-transparent hover:border-accent transition-all group"
                    >
                      <Icon className="w-5 h-5 text-accent group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="font-semibold text-sm">{link.name}</p>
                        <p className="text-xs text-muted-foreground">{link.handle}</p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </Card>

            {/* Quote */}
            <Card className="museum-frame p-8 bg-gradient-to-br from-accent/5 to-accent/10 backdrop-blur-sm border-accent/20">
              <blockquote className="text-center">
                <p className="text-lg italic text-muted-foreground mb-4">
                  "Technology, like art, is a soaring exercise of the human imagination."
                </p>
                <footer className="text-sm text-accent">
                  — Daniel Bell
                </footer>
              </blockquote>
            </Card>
          </motion.div>
        </div>

        {/* Footer Plaque */}
        <div className="mt-16 text-center">
          <div className="inline-block p-8 bg-card/80 backdrop-blur-sm rounded-lg border-2 border-accent/20">
            <p className="text-sm text-muted-foreground font-playfair italic">
              Thank you for visiting my Gallery of Intellect. Let's create something timeless together!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactChamber;
