import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export const Education = () => {
  return (
    <section id="education" className="py-20 lg:py-32 relative overflow-hidden bg-muted/20">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-4">
            Education <span className="text-gradient">Path</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8 lg:p-10 hover:glow-border transition-all duration-300 group"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-primary to-accent">
                <GraduationCap className="text-white" size={32} />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground group-hover:text-gradient transition-all mb-2">
                  Masters in Information Systems Management
                </h3>
                <p className="text-lg text-primary font-semibold mb-4">Marist University</p>
                
                <div className="flex flex-wrap gap-4 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar size={18} />
                    <span>Aug 2022 - May 2024</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={18} />
                    <span>USA</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-accent rounded-full"></div>
              <div className="pl-6">
                <p className="text-foreground/90 leading-relaxed">
                  Advanced graduate program in information systems management, data engineering, 
                  and cloud architecture with specialization in big data technologies and enterprise solutions.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
