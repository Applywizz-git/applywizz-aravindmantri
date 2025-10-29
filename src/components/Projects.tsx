import { motion } from "framer-motion";

const projects = [
  {
    title: "Real-Time Life Insurance Analytics Platform",
    image: "/image1.png",
    description: [
      "Built Kafka streaming pipelines into Azure Data Lake reducing reporting latency by 20%.",
      "Developed Databricks Spark jobs processing structured/unstructured data, increasing throughput by 35%.",
      "Created Power BI dashboards with DAX measures boosting executive adoption by 25%.",
    ],
    tech: ["Kafka", "Azure Data Lake", "Databricks", "Spark", "Python", "Power BI", "DAX"],
  },
  {
    title: "Cloud-Native ETL Migration",
    image: "/image2.png",
    description: [
      "Migrated ETL workflows to AWS Glue and Lambda achieving scalable cloud pipelines.",
      "Refactored batch jobs to serverless Spark/Python accelerating ingestion by 30%.",
      "Automated deployments with Jenkins CI/CD improving consistency by 35%.",
    ],
    tech: ["AWS Glue", "Lambda", "S3", "RDS", "DynamoDB", "Spark", "Python", "Jenkins", "Docker"],
  },
  {
    title: "Life Sciences Data Platform & ETL Automation",
    image: "/image3.png",
    description: [
      "Built Azure Data Factory pipelines to Synapse Analytics reducing delays by 30%.",
      "Developed Spark (Scala) apps for cleansing/aggregation improving quality by 25%.",
      "Optimized Databricks clusters and containerized workloads with Docker.",
    ],
    tech: ["Azure Data Factory", "Synapse Analytics", "Spark", "Scala", "Databricks", "Docker"],
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-tl from-accent/5 via-transparent to-primary/5"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-4">
            Key <span className="text-gradient">Projects</span>
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <div className="max-w-6xl mx-auto space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`grid lg:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              {/* Project Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 + 0.2 }}
                className={`relative ${index % 2 === 1 ? "lg:col-start-2" : ""}`}
              >
                <div className="aspect-video rounded-2xl overflow-hidden shadow-xl relative group">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
                </div>
              </motion.div>

              {/* Project Content */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
                className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}
              >
                <div className="space-y-4">
                  <h3 className="text-3xl font-bold text-foreground">
                    {project.title}
                  </h3>

                  <ul className="space-y-3">
                    {project.description.map((desc, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-foreground/90">
                        <span className="text-primary mt-1.5 flex-shrink-0">▹</span>
                        <span className="leading-relaxed">{desc}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
