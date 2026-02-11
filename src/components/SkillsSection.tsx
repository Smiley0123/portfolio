import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "C/C++", "JavaScript", "PHP", "SQL"],
  },
  {
    title: "Web & Frameworks",
    skills: ["HTML", "CSS", "Bootstrap", "jQuery", "Ajax", "ReactJS", "React Native (Expo)", "Laravel", "WordPress"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "phpMyAdmin"],
  },
  {
    title: "Developer Tools",
    skills: ["VS Code", "Eclipse", "PyCharm", "Jupyter", "Google Colab", "NetBeans"],
  },
  {
    title: "Other",
    skills: ["Git", "REST APIs", "Responsive Design"],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding bg-card/30">
      <div className="container mx-auto max-w-4xl" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl md:text-4xl font-bold mb-2"
        >
          Technical <span className="text-gradient">Skills</span>
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: 60 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="h-1 bg-primary rounded-full mb-10"
        />

        <div className="space-y-8">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + ci * 0.1 }}
            >
              <h3 className="font-mono text-primary text-sm font-semibold mb-3 uppercase tracking-wider">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium border border-border hover:border-primary/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
