import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { Download, Database, Cloud, Code, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  const floatingIcons = [
    { Icon: Database, delay: 0, position: "top-20 left-[10%]" },
    { Icon: Cloud, delay: 0.2, position: "top-40 right-[15%]" },
    { Icon: Code, delay: 0.4, position: "bottom-32 left-[15%]" },
    { Icon: GitBranch, delay: 0.6, position: "bottom-20 right-[10%]" },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/20"></div>
      
      {/* Floating Elements */}
      {floatingIcons.map(({ Icon, delay, position }, index) => (
        <motion.div
          key={index}
          className={`absolute ${position} text-primary/20 hidden lg:block`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay, duration: 0.6 }}
        >
          <Icon size={48} className="floating" />
        </motion.div>
      ))}

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-5xl lg:text-7xl font-extrabold mb-4">
                Aravind <span className="text-gradient">Mantri</span>
              </h1>
              <h2 className="text-2xl lg:text-3xl font-bold text-primary mb-6">
                Data Engineer
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-muted-foreground leading-relaxed max-w-2xl"
            >
              Results-oriented Data Engineer with 3+ years designing scalable, cloud-native data platforms across Azure, AWS, and GCP. Expert in ETL/ELT pipelines, real-time streaming with Spark, Kafka, and Databricks. Proficient in Python, SQL, Scala with proven track record delivering cost-efficient solutions across multiple industries.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="projects" spy={true} smooth={true} offset={-80} duration={500}>
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-[hsl(231,20%,38%)] to-[hsl(272,56%,63%)] hover:opacity-90 text-white font-semibold px-8 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  View Projects
                </Button>
              </Link>
              
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-primary hover:bg-primary hover:text-primary-foreground font-semibold px-8"
                asChild
              >
                <a href="/resume.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - Profile Image */}
<motion.div
  initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
  animate={{ opacity: 1, scale: 1, rotate: 0 }}
  transition={{ duration: 0.8, delay: 0.3 }}
  className="relative flex justify-center"
>
  <div className="relative">
    <motion.div
      className="absolute inset-0 bg-gradient-to-r from-[hsl(231,20%,38%)] to-[hsl(272,56%,63%)] rounded-full blur-3xl opacity-30"
      animate={{
        scale: [1, 1.1, 1],
        opacity: [0.3, 0.5, 0.3],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
    <div className="relative w-64 h-64 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary shadow-2xl">
      <img
        src="/image.jpeg"
        alt="Aravind Mantri"
        className="object-cover w-full h-full"
      />
    </div>
  </div>
</motion.div>

        </div>
      </div>
    </section>
  );
};
