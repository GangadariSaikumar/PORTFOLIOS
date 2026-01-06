import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with payment integration and inventory management.",
      tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
      github: "https://github.com/GangadariSaikumar/Emart",
      demo: "https://emart-eight-beta.vercel.app/"
    },
    {
      title: "Employee Leave Management System",
      description: "A web-based platform for managing employee leaves, approvals, and reports.",
      tags: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
      github: "https://github.com/GangadariSaikumar/Employee-Leave-System-Management",
      demo: "https://employee-leave-system-management.vercel.app/"
    },
    {
      title: "Car Rental System",
      description: "A full-stack web app to book and manage car rentals with user authentication and admin dashboard.",
      tags: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind"],
      github: "#",
      demo: "#"
    },
    {
      title: "Quiz Application",
      description: "Interactive quiz web app with multiple categories, scoring system, and result tracking.",
      tags: ["React", "Tailwind CSS", "Firebase"],
      github: "https://github.com/GangadariSaikumar/Quiz-website",
      demo: "https://quiz-website-virid.vercel.app/"
    }
  ]; // ✅ Properly close the array

  return (
    <section id="projects" className="relative py-20 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A selection of recent work showcasing my skills and creativity
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="border-2 hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 group animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-base">{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm" className="gap-2">
                      <Github className="w-4 h-4" />
                      Code
                    </Button>
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <Button size="sm" className="gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Demo
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
