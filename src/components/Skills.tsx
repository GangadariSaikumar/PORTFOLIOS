import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
    category: "Frontend",
    skills: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vue.js", "HTML", "CSS", "JavaScript"]
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "Python", "FastAPI", "PostgreSQL", "MongoDB", "REST APIs", "JWT", "Authentication"]
  },
  {
    category: "Tools & Others",
    skills: ["Git", "GitHub", "Docker", "Figma", "AWS", "CI/CD", "VS Code", "Postman"]
  }
  ];

  return (
    <section id="skills" className="relative py-20 px-4 bg-gradient-mesh overflow-hidden">
      <div className="floating-shapes" />
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Technologies</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A diverse toolkit for building modern web applications
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className="animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-2xl font-semibold mb-4 text-center">{category.category}</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {category.skills.map((skill, skillIndex) => (
                  <Badge 
                    key={skillIndex} 
                    variant="secondary"
                    className="text-base py-2 px-4 hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
