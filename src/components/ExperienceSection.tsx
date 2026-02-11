import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Software Developer",
    company: "Appinitial Technology",
    location: "Ahmedabad, India",
    period: "Jan 2024 – Present",
    points: [
      "Built and shipped production modules using Laravel; modularized components reduced code duplication by 25%.",
      "Developed REST APIs with Laravel and Core PHP; optimized backend queries in MySQL to cut response time by 180ms.",
      "Improved UI accessibility and responsiveness; boosted Lighthouse scores by 12–15 points.",
      "Worked in a 6-person agile team with 95% on-time delivery rate.",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "Concetto Labs Software Services Pvt. Ltd.",
    location: "Ahmedabad, India",
    period: "Dec 2022 – Apr 2023",
    points: [
      "Developed dynamic UI features for 3+ client projects in PHP, HTML/CSS, and JavaScript.",
      "Optimized frontend layouts, improving average page performance by 10%.",
      "Assisted backend engineers in API integration testing.",
    ],
  },
  {
    role: "Android Development Intern",
    company: "PraxWare Technologies",
    location: "Ahmedabad, India",
    period: "Aug 2021",
    points: [
      "Completed Android development internship, building UI screens and Java-based event handling.",
      "Explored Android SDK lifecycle, gaining first exposure to mobile app development.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "CreArt Solution OPC Pvt. Ltd.",
    location: "Ahmedabad, India",
    period: "Jun 2020 – Jul 2020",
    points: [
      "Delivered PHP/MySQL applications supporting client operations and dashboards.",
      "Refactored PHP logic and caching mechanisms; accelerated page rendering by 20%.",
      "Automated content management features, reducing manual updates by 30%.",
    ],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding">
      <div className="container mx-auto max-w-4xl" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl md:text-4xl font-bold mb-2"
        >
          Work <span className="text-gradient">Experience</span>
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: 60 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="h-1 bg-primary rounded-full mb-10"
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.15 }}
                className="relative pl-12 md:pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-2 md:left-4 top-1 w-5 h-5 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                  <Briefcase size={10} className="text-primary" />
                </div>

                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold">{exp.role}</h3>
                      <p className="text-primary font-mono text-sm">{exp.company}</p>
                    </div>
                    <p className="text-muted-foreground text-sm font-mono mt-1 md:mt-0">{exp.period}</p>
                  </div>
                  <p className="text-muted-foreground text-xs mb-3">{exp.location}</p>
                  <ul className="space-y-2">
                    {exp.points.map((pt, j) => (
                      <li key={j} className="text-sm text-secondary-foreground flex gap-2">
                        <span className="text-primary mt-1 shrink-0">▹</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
