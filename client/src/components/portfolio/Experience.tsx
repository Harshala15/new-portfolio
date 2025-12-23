import { motion } from "framer-motion";
import { Calendar, Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-black/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-3xl mx-auto relative border-l-2 border-primary/20 pl-8 ml-4 md:ml-auto md:pl-0">
          {/* Item 1 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 relative md:ml-12"
          >
            <div className="absolute -left-[41px] md:-left-[59px] top-0 bg-background p-1 border-2 border-primary rounded-full">
              <Briefcase className="w-5 h-5 text-primary" />
            </div>
            
            <div className="glass-card p-6 rounded-xl hover:border-primary/50 transition-colors">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">Web Development Intern</h3>
                  <p className="text-primary font-medium">Meta Craftlab Private Limited</p>
                </div>
                <div className="flex items-center text-sm text-muted-foreground mt-2 md:mt-0">
                  <Calendar className="w-4 h-4 mr-2" />
                  June 2024 – July 2024
                </div>
              </div>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Developed an SVG Placeholder Generator using HTML, CSS, and JavaScript, improving rendering speed by 20%.</li>
                <li>Collaborated in an Agile team using Git and GitHub for version control.</li>
                <li>Achieved 3rd rank in the summer internship program for technical excellence.</li>
              </ul>
            </div>
          </motion.div>

          {/* Item 2 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-12 relative md:ml-12"
          >
             <div className="absolute -left-[41px] md:-left-[59px] top-0 bg-background p-1 border-2 border-secondary rounded-full">
              <Briefcase className="w-5 h-5 text-secondary" />
            </div>
            
            <div className="glass-card p-6 rounded-xl hover:border-secondary/50 transition-colors">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">Member</h3>
                  <p className="text-secondary font-medium">Google Developer Groups (GDG) Club</p>
                </div>
                <div className="flex items-center text-sm text-muted-foreground mt-2 md:mt-0">
                  <Calendar className="w-4 h-4 mr-2" />
                  April 2024 - Present
                </div>
              </div>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Contributed to collaborative coding sessions and peer learning initiatives.</li>
                <li>Participated in community events and workshops.</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
