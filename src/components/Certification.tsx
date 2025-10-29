import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certifications = [
  {
    name: "IBM Data Engineering Professional Certificate",
    platform: "Coursera",
    organization: "IBM",
  },
  {
    name: "Google Cloud Professional Data Engineer",
    platform: "Coursera",
    organization: "Google Cloud",
  },
  {
    name: "AWS Data Analytics Specialty Certification",
    platform: "LinkedIn Learning",
    organization: "Amazon Web Services",
  },
  {
    name: "Microsoft Azure Data Engineer Associate",
    platform: "LinkedIn Learning",
    organization: "Microsoft",
  },
  {
    name: "Data Engineering with Python and SQL",
    platform: "DataCamp",
    organization: "DataCamp",
  },
  {
    name: "Big Data Fundamentals with Hadoop and Spark",
    platform: "Coursera",
    organization: "Coursera",
  },
];

export const Certification = () => {
  return (
    <section id="certification" className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-4">
            Certifications <span className="text-gradient">Earned</span>
          </h2>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-6 hover:scale-105 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity pulse-glow"></div>
              
              <div className="relative z-10">
                <Award className="text-primary mb-4 group-hover:scale-110 transition-transform" size={40} />
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-gradient transition-all">
                  {cert.name}
                </h3>
                <p className="text-sm text-primary font-semibold mb-1">{cert.organization}</p>
                <p className="text-xs text-muted-foreground">{cert.platform}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
