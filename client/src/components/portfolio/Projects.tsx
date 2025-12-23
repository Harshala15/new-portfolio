import { motion } from "framer-motion";
import { ExternalLink, Github, Code2, Database, Brain, ShoppingCart, Building2, Briefcase } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

export default function Projects() {
  const projects = [
    {
      title: "Resume Builder",
      description: "Full-stack resume-building web app with authentication, customizable templates, and PDF export. Improved UI responsiveness resulting in faster resume creation.",
      tags: ["React.js", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
      icon: <Code2 className="w-10 h-10 text-primary" />,
      link: "https://github.com/Harshala15/Resume-Builder",
      github: "https://github.com/Harshala15/Resume-Builder",
      date: "June 2025–July 2025"
    },
    {
      title: "Mayra Fashion – E-Commerce Website",
      description: "Built an e-commerce website using HTML, CSS, and JavaScript, strengthening fundamentals in layout design, styling, responsiveness, and interactivity. Developed a complete UI structure from scratch with DOM-based features.",
      tags: ["HTML", "CSS", "JavaScript"],
      icon: <ShoppingCart className="w-10 h-10 text-primary" />,
      link: "https://mayrafashion.vercel.app/",
      github: "#",
      date: "June 2024 – July 2024"
    },
    {
      title: "Real Estate Website",
      description: "Developed a responsive real estate web platform using React.js and Tailwind CSS with optimized reusable components. Reduced page load times by 0.8 seconds and improved user engagement by 25% through property filtering and search functionality.",
      tags: ["React.js", "Tailwind CSS"],
      icon: <Building2 className="w-10 h-10 text-secondary" />,
      link: "https://reactjsrealestate15.vercel.app/",
      github: "#",
      date: "February 2025 – March 2025"
    },
    {
      title: "3D Kidney Vasculature Segmentation",
      description: "Deep learning model for kidney vasculature segmentation using 14k+ CT images. Benchmarked U-Net, SegNet, and Transformers for improved accuracy.",
      tags: ["Python", "TensorFlow", "PyTorch", "Deep Learning"],
      icon: <Brain className="w-10 h-10 text-secondary" />,
      link: "#",
      github: "#"
    },
    {
      title: "Chronic Kidney Disease (CKD) Analysis",
      description: "Analyzed clinical CKD data using Power BI and Python to uncover risk patterns. Created interactive dashboards for healthcare analytics.",
      tags: ["Power BI", "Python", "PCA", "Healthcare Analytics"],
      icon: <Database className="w-10 h-10 text-primary" />,
      link: "https://github.com/Harshala15/powerbi-ckd-analysis",
      github: "https://github.com/Harshala15/powerbi-ckd-analysis",
      date: "Dec 2025–Dec 2025"
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground">A selection of my recent work</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="glass-card border-none h-full flex flex-col hover:-translate-y-2 transition-transform duration-300">
                <CardHeader className="relative pb-0 pt-6 px-6">
                  <div className="mb-4 bg-background/50 w-16 h-16 rounded-2xl flex items-center justify-center border border-white/10">
                    {project.icon}
                  </div>
                  <h3 className="text-2xl font-bold font-heading">{project.title}</h3>
                  {project.date && (
                    <p className="text-xs text-muted-foreground mt-2">{project.date}</p>
                  )}
                </CardHeader>
                <CardContent className="pt-4 flex-grow">
                  <p className="text-muted-foreground mb-6 line-clamp-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-none">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex gap-3">
                  {project.link !== "#" && (
                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 gap-2" asChild>
                      <a href={project.link} target="_blank" rel="noopener noreferrer" data-testid={`button-view-project-${index}`}>
                        <ExternalLink className="w-4 h-4" />
                        View Project
                      </a>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
