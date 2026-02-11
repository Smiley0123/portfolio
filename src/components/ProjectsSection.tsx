import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, ShoppingCart, Cloud, Bug } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    tech: "React + Laravel",
    icon: ShoppingCart,
    description:
      "Built a small-scale e-commerce site with React frontend and Laravel backend. Integrated payment gateway simulation; improved checkout workflow with responsive UI and caching, reducing cart abandonment in testing by 20%.",
  },
  {
    title: "Weather App",
    tech: "OpenWeather API · PHP · JavaScript",
    icon: Cloud,
    description:
      "Developed a weather dashboard pulling live data from OpenWeather API using PHP and JavaScript server-side rendering. Implemented location-based forecasts with caching and prefetching for fast load and dynamic updates.",
  },
  {
    title: "Web Scraper",
    tech: "Python",
    icon: Bug,
    description:
      "Built a Python web scraper for structured data extraction; enabled client to process datasets 50% faster vs manual collection.",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding bg-card/30">
      <div className="container mx-auto max-w-4xl" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl md:text-4xl font-bold mb-2"
        >
          Featured <span className="text-gradient">Projects</span>
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: 60 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="h-1 bg-primary rounded-full mb-10"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.15 }}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:-translate-y-1 glow-border"
            >
              <div className="flex items-center justify-between mb-4">
                <proj.icon className="text-primary" size={28} />
                <ExternalLink className="text-muted-foreground group-hover:text-primary transition-colors" size={18} />
              </div>
              <h3 className="text-lg font-semibold mb-1">{proj.title}</h3>
              <p className="text-primary font-mono text-xs mb-3">{proj.tech}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{proj.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
