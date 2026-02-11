import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Layers, Zap } from "lucide-react";

const highlights = [
  { icon: Code, label: "Full-Stack", desc: "React, Laravel, PHP, MySQL" },
  { icon: Zap, label: "Performance", desc: "Optimized APIs & fast UIs" },
  { icon: Layers, label: "Scalable", desc: "Modular & maintainable code" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto max-w-4xl" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl md:text-4xl font-bold mb-2"
        >
          About <span className="text-gradient">Me</span>
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: 60 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="h-1 bg-primary rounded-full mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="text-muted-foreground text-lg leading-relaxed mb-12"
        >
          Software Developer with full-stack experience in building web applications using React, Laravel, Core PHP, and MySQL. 
          Skilled at improving performance, designing scalable APIs, and delivering user-friendly UIs. 
          Experienced in both startup and internship environments, where I contributed to production apps, 
          optimized backend throughput, and improved page load speeds. Seeking opportunities to grow as a versatile engineer on impactful products.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((h, i) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.15 }}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors glow-border"
            >
              <h.icon className="text-primary mb-3" size={28} />
              <h3 className="font-semibold text-lg mb-1">{h.label}</h3>
              <p className="text-muted-foreground text-sm">{h.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
