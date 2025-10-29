import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { animateScroll as scroll } from "react-scroll";

const socialLinks = [
  { icon: Linkedin, href: "https://linkedin.com/in/aravind-m-", label: "LinkedIn" },
  { icon: Mail, href: "mailto:maravind3122@gmail.com", label: "Email" },
];

export const Footer = () => {
  const scrollToTop = () => {
    scroll.scrollToTop({ duration: 800, smooth: "easeInOutQuart" });
  };

  return (
    <footer className="relative py-12 border-t border-border/50 overflow-hidden">
      {/* Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[hsl(231,20%,38%)] via-[hsl(272,56%,63%)] to-[hsl(316,20%,72%)]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center gap-6">
          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass-card hover:glow-border transition-all"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.label}
              >
                <social.icon className="text-primary" size={20} />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <motion.p
            className="text-center text-muted-foreground"
            animate={{
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            © {new Date().getFullYear()} <span className="font-semibold text-gradient">Aravind Mantri</span>. All rights reserved.
          </motion.p>

          {/* Portfolio Link */}
          <p className="text-sm text-muted-foreground">
           
          </p>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-4 glass-card hover:glow-border transition-all z-50 shadow-2xl"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Scroll to top"
      >
        <ArrowUp className="text-primary" size={24} />
      </motion.button>
    </footer>
  );
};
