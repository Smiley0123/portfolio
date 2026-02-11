import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, Linkedin, MapPin } from "lucide-react";

const contacts = [
  { icon: Mail, label: "Email", value: "happypatel042@gmail.com", href: "mailto:happypatel042@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91-9104843123", href: "tel:+919104843123" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/happy-patel-0358991a7", href: "https://linkedin.com/in/happy-patel-0358991a7" },
  { icon: MapPin, label: "Location", value: "Ahmedabad, Gujarat, India", href: "#" },
];

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="section-padding">
      <div className="container mx-auto max-w-4xl" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl md:text-4xl font-bold mb-2"
        >
          Get in <span className="text-gradient">Touch</span>
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: 60 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="h-1 bg-primary rounded-full mb-6"
        />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="text-muted-foreground mb-10 max-w-lg"
        >
          I'm always open to new opportunities and collaborations. Feel free to reach out!
        </motion.p>

        <div className="grid sm:grid-cols-2 gap-4">
          {contacts.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="flex items-center gap-4 p-5 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors group"
            >
              <div className="w-11 h-11 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <c.icon className="text-primary" size={20} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">{c.label}</p>
                <p className="text-sm font-medium text-foreground">{c.value}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
