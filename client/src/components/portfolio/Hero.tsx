import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/abstract_dark_tech_background_with_cyan_and_purple_gradients.png";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background" />
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block px-4 py-2 mb-8 rounded-full glass border-primary/30 text-primary text-sm font-medium backdrop-blur-xl"
              data-testid="hero-status"
            >
              Available for opportunities
            </motion.div>
            
            <motion.h1 
              className="text-6xl md:text-8xl font-bold font-heading mb-8 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              data-testid="hero-title"
            >
              Hi, I'm <br />
              <motion.span 
                className="text-gradient block"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                data-testid="hero-name"
              >
                Harshala Patil
              </motion.span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              IT Final Year Student | MERN Stack & Java Enthusiast. 
              Passionate about building scalable solutions and exploring new technologies with a focus on clean code and modern design.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  size="lg" 
                  className="rounded-full text-base h-12 px-8 bg-gradient-to-r from-primary to-secondary hover:shadow-lg transition-shadow" 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}
                  data-testid="button-contact"
                >
                  Get In Touch <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="rounded-full text-base h-12 px-8 border-primary/20 hover:bg-primary/10" 
                  asChild
                >
                  <a href="/Harshala_Patil_Resume.pdf" download="Harshala_Patil_Resume.pdf">
                    Download Resume <Download className="ml-2 w-4 h-4" />
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            {/* Animated decorative elements */}
            <motion.div
              className="flex justify-center gap-8 mb-16 flex-wrap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="glass px-6 py-3 rounded-xl text-sm font-semibold text-primary border-primary/30 backdrop-blur-xl"
              >
                ⚛️ React Developer
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
                className="glass px-6 py-3 rounded-xl text-sm font-semibold text-secondary border-secondary/30 backdrop-blur-xl"
              >
                🚀 MERN Stack
              </motion.div>

              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }}
                className="glass px-6 py-3 rounded-xl text-sm font-semibold text-amber-500 border-amber-500/30 backdrop-blur-xl"
              >
                ☕ Java Enthusiast
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 bg-primary rounded-full" 
          />
        </div>
      </motion.div>
    </section>
  );
}
