import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";

const Contact = () => {
  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
    { icon: Twitter, label: "Twitter", href: "https://twitter.com" },
  ];

  return (
    <section id="contact" className="relative py-20 px-4 bg-gradient-mesh overflow-hidden">
      <div className="floating-shapes" />
      <div className="container mx-auto max-w-3xl text-center relative z-10">
        <div className="animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-xl text-muted-foreground mb-8">
            I'm always interested in hearing about new projects and opportunities.
            Feel free to reach out!
          </p>
          
          <Button 
            size="lg" 
            className="text-lg mb-12 shadow-elegant hover:shadow-glow transition-all gap-2"
            asChild
          >
            <a href="mailto:hello@example.com">
              <Mail className="w-5 h-5" />
              Send Me an Email
            </a>
          </Button>
          
          <div className="flex justify-center gap-4">
            {socialLinks.map((link, index) => (
              <Button
                key={index}
                variant="outline"
                size="icon"
                className="w-12 h-12 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                asChild
              >
                <a 
                  href={link.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label={link.label}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
