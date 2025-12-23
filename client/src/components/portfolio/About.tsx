import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Code, Database, Globe, Layers } from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: <Globe className="w-8 h-8 text-primary" />,
      title: "Web Development",
      description: "Building responsive, modern web applications using React.js and Tailwind CSS."
    },
    {
      icon: <Database className="w-8 h-8 text-secondary" />,
      title: "Backend Systems",
      description: "Creating robust RESTful APIs with Node.js, Express, and MongoDB."
    },
    {
      icon: <Code className="w-8 h-8 text-primary" />,
      title: "Clean Code",
      description: "Writing maintainable, scalable code following OOP principles and best practices."
    },
    {
      icon: <Layers className="w-8 h-8 text-secondary" />,
      title: "Problem Solving",
      description: "Applying deep learning and algorithms to solve complex real-world problems."
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I am a B.Tech IT student at Rajarambapu Institute Of Technology with a CGPA of 8.67. 
            My passion lies in full-stack development and exploring new technologies. 
            I have hands-on experience in building scalable solutions and a strong foundation in MERN stack and Java.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="glass-card border-none hover:bg-white/5 transition-colors duration-300 h-full">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="mb-4 p-3 bg-white/5 rounded-full backdrop-blur-sm">
                    {card.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                  <p className="text-sm text-muted-foreground">{card.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
