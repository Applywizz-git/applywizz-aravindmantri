import { motion } from "framer-motion";
import { Cloud, Database, Code, Layers, BarChart3, Container, Settings, FileJson, GitBranch, Workflow } from "lucide-react";

const skillCategories = [
  {
    title: "Cloud Platforms",
    icon: Cloud,
    level: 90,
    skills: ["AWS", "Azure", "GCP"],
    details: "S3, EC2, Lambda, Glue, Data Factory, Databricks, BigQuery, Cloud Storage"
  },
  {
    title: "Big Data & Streaming",
    icon: Layers,
    level: 95,
    skills: ["Spark", "Kafka", "Hadoop", "Airflow"],
    details: "PySpark, Spark SQL, Kafka Streams, Delta Lake, Databricks, Snowflake"
  },
  {
    title: "Databases",
    icon: Database,
    level: 90,
    skills: ["SQL", "NoSQL", "Data Warehousing"],
    details: "Oracle, MySQL, MongoDB, Cassandra, Redshift, Synapse, BigQuery"
  },
  {
    title: "Programming",
    icon: Code,
    level: 92,
    skills: ["Python", "Java", "Scala", "SQL"],
    details: "Shell Scripting, ETL Development, Data Processing"
  },
  {
    title: "ETL & Integration",
    icon: Workflow,
    level: 88,
    skills: ["Azure Data Factory", "AWS Glue", "Talend"],
    details: "DataStage, SSIS, Informatica, Snowpipe"
  },
  {
    title: "Analytics & BI",
    icon: BarChart3,
    level: 85,
    skills: ["Power BI", "Tableau", "Looker"],
    details: "Elasticsearch, Kibana, Grafana"
  },
  {
    title: "DevOps & Containers",
    icon: Container,
    level: 87,
    skills: ["Docker", "Kubernetes", "CI/CD"],
    details: "Jenkins, Terraform, Ansible, GitHub Actions"
  },
  {
    title: "Data Formats & APIs",
    icon: FileJson,
    level: 90,
    skills: ["JSON", "Parquet", "Avro", "REST APIs"],
    details: "XML, ORC, SOAP APIs"
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-20 lg:py-32 relative overflow-hidden bg-muted/20">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-4">
            Tech <span className="text-gradient">Skills</span>
          </h2>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="glass-card p-6 hover:glow-border transition-all duration-300 group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-accent">
                    <IconComponent className="text-white" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-gradient transition-all">
                      {category.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {category.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-md border border-primary/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-muted-foreground">Proficiency</span>
                    <span className="text-sm font-bold text-primary">{category.level}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${category.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                    />
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {category.details}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
