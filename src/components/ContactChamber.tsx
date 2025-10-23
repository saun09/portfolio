import { Mail, Github, Linkedin, FileText, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import marbleTexture from "@/assets/marble-texture.jpg";

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    url: "https://github.com/saundarya",
    handle: "@saundarya",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://linkedin.com/in/saundarya-subramaniam",
    handle: "Saundarya Subramaniam",
  },
  {
    name: "Medium",
    icon: FileText,
    url: "https://medium.com/@saundarya",
    handle: "@saundarya",
  },
  {
    name: "LeetCode",
    icon: Code,
    url: "https://leetcode.com/saun09",
    handle: "saun09",
  },
];

const ContactChamber = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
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
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-playfair font-bold mb-4">
            Final Chamber: Contact
          </h2>
          <p className="text-xl text-muted-foreground">
            Let's Build Something Timeless
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="museum-frame p-8 bg-card/95 backdrop-blur-sm animate-fade-in-up">
            <h3 className="text-2xl font-playfair font-bold mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <Input
                  id="name"
                  placeholder="Your name"
                  className="bg-background/50"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  className="bg-background/50"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Your message..."
                  rows={6}
                  className="bg-background/50"
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                size="lg"
              >
                <Mail className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>
          </Card>

          {/* Social Links & Info */}
          <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            {/* Direct Contact */}
            <Card className="museum-frame p-8 bg-card/95 backdrop-blur-sm">
              <h3 className="text-2xl font-playfair font-bold mb-6">Direct Contact</h3>
              <div className="space-y-4">
                <a
                  href="mailto:saundarya.subramaniam@example.com"
                  className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
                >
                  <div className="p-2 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <span>saundarya.subramaniam@somaiya.edu</span>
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
          </div>
        </div>

        {/* Footer Plaque */}
        <div className="mt-16 text-center">
          <div className="inline-block p-8 bg-card/80 backdrop-blur-sm rounded-lg border-2 border-accent/20">
            <p className="text-sm text-muted-foreground font-playfair italic">
              © 2025 Saundarya Subramaniam — The Art of Intelligence
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactChamber;
