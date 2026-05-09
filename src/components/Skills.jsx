// src/components/Skills.jsx
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "../data/portfolioData";
import "../styles/Skills.css";

const techStack = [
  "React.js", "Python", "Flask", "MySQL", "MongoDB",
  "JavaScript", "HTML5", "CSS3", "Git", "REST API",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
  },
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section className="skills" id="skills">
      <div className="skills-inner">
        {/* Header */}
        <motion.div
          ref={headerRef}
          className="skills-header"
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          <span className="section-tag">Technical Skills</span>
          <h2 className="section-title">
            My <span>Tech Arsenal</span>
          </h2>
          <p className="section-subtitle">
            Technologies I work with to build scalable, modern web applications.
          </p>
        </motion.div>

        {/* Skill Cards Grid */}
        <motion.div
          ref={ref}
          className="skills-grid"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {skills.map((group, idx) => (
            <motion.div
              key={group.category}
              className="glass-card skill-card"
              variants={cardVariants}
              whileHover={{ y: -6 }}
            >
              <span className="skill-card-icon">{group.icon}</span>
              <div className="skill-card-category">{group.category}</div>
              <div className="skill-tags">
                {group.items.map((item, i) => (
                  <span
                    key={item}
                    className={`skill-tag${i < 2 ? " featured" : ""}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tech bar */}
        <motion.div
          className="skills-tech-bar"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <span className="skills-tech-bar-label">Core Stack</span>
          <div className="skills-tech-bar-divider" />
          <div className="skills-tech-icons">
            {techStack.map((tech) => (
              <span key={tech} className="skills-tech-item">
                <span className="skills-tech-item-dot" />
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
