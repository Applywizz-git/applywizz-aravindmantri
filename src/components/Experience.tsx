import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    title: "Cloud Data Engineer",
    company: "Experien",
    location: "New York",
    period: "Jan 2024 - Present",
    responsibilities: [
      "Designed scalable ETL pipelines using Azure Data Factory and Databricks, processing multi-terabyte datasets.",
      "Built real-time Kafka ingestion workflows into Azure Data Lake for near real-time analytics.",
      "Optimized Snowflake data models improving query performance for finance and operations teams.",
      "Automated data validation using Python and SQL, ensuring high-quality enterprise datasets.",
      "Led Azure cloud migration with end-to-end validation ensuring zero downtime.",
    ],
  },
  {
    title: "Data Operations Executive",
    company: "Infosys",
    location: "Hyderabad, India",
    period: "Jan 2022 - Jul 2022",
    responsibilities: [
      "Managed hybrid environments (SQL Server, Oracle, BigQuery) maintaining 99.9% availability.",
      "Automated data validation with Python/SQL reducing manual verification by 45%.",
      "Optimized Apache Airflow workflows reducing pipeline failures significantly.",
      "Built Google Data Studio dashboards for SLA compliance and performance monitoring.",
    ],
  },
  {
    title: "Data Engineer",
    company: "Mu Sigma",
    location: "Hyderabad, India",
    period: "Feb 2021 - Dec 2021",
    responsibilities: [
      "Built Azure Data Factory pipelines processing multi-terabyte datasets into Data Lake.",
      "Developed Spark (Scala) applications for data cleansing and aggregation.",
      "Optimized Databricks clusters for improved batch and streaming throughput.",
      "Migrated ETL workflows to Azure Synapse Analytics reducing operational costs.",
      "Containerized ETL apps with Docker ensuring consistent deployments.",
    ],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-20 lg:py-32 relative overflow-hidden bg-muted/20">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
        </motion.div>

        <div className="max-w-6xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="glass-card p-8 lg:p-10 hover:glow-border transition-all duration-300 group"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-2">
                    <Briefcase className="text-primary mt-1 flex-shrink-0" size={24} />
                    <div>
                      <h3 className="text-2xl font-bold text-foreground group-hover:text-gradient transition-all">
                        {exp.title}
                      </h3>
                      <p className="text-lg text-primary font-semibold">
                        {exp.company} | {exp.location}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground mt-2 lg:mt-0">
                  <Calendar size={18} />
                  <span className="font-medium">{exp.period}</span>
                </div>
              </div>

              <ul className="space-y-3">
                {exp.responsibilities.map((resp, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    className="flex items-start gap-3 text-foreground"
                  >
                    <span className="text-primary mt-1.5 flex-shrink-0">▹</span>
                    <span className="leading-relaxed">{resp}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
