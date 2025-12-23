import { motion } from "framer-motion";

export default function Skills() {
  const allSkills = [
    { name: "Java", color: "from-orange-500 to-red-500" },
    { name: "JavaScript", color: "from-yellow-400 to-amber-500" },
    { name: "React.js", color: "from-cyan-400 to-blue-500" },
    { name: "Node.js", color: "from-green-500 to-emerald-500" },
    { name: "Python", color: "from-blue-400 to-indigo-500" },
    { name: "TypeScript", color: "from-blue-600 to-cyan-500" },
    { name: "Express.js", color: "from-gray-400 to-slate-500" },
    { name: "MongoDB", color: "from-green-600 to-teal-500" },
    { name: "MySQL", color: "from-blue-700 to-cyan-600" },
    { name: "Tailwind CSS", color: "from-cyan-500 to-blue-600" },
    { name: "HTML5", color: "from-orange-600 to-red-500" },
    { name: "CSS3", color: "from-purple-500 to-pink-500" },
    { name: "Git", color: "from-red-600 to-orange-600" },
    { name: "GitHub", color: "from-gray-600 to-gray-800" },
    { name: "REST APIs", color: "from-indigo-500 to-purple-600" },
    { name: "Power BI", color: "from-yellow-600 to-orange-600" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.6, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 12,
      },
    }),
  };

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">Skills & Technologies</h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-secondary to-primary mx-auto rounded-full" />
          <p className="text-muted-foreground text-lg mt-6">Proficient in modern tech stack</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto"
        >
          {allSkills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.15,
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              className={`group relative px-6 py-3 rounded-full font-semibold text-white cursor-default overflow-hidden backdrop-blur-xl border border-white/20 hover:border-white/40 transition-all`}
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-r ${skill.color} opacity-80 group-hover:opacity-100 transition-opacity blur-sm -z-10`} />
              <div className={`absolute inset-0 bg-gradient-to-r ${skill.color} opacity-90 group-hover:opacity-100 transition-opacity -z-10`} />
              
              {/* Animated shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/40 to-white/0 opacity-0 group-hover:opacity-100"
                animate={{
                  x: ["0%", "100%"],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              
              <span className="relative z-10 text-sm">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
