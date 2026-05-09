// src/components/Internship.jsx  (Experience section)
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { internship } from "../data/portfolioData";
import "../styles/Internship.css";

export default function Internship() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section className="experience" id="experience">
      <div className="experience-inner">
        {/* Header */}
        <motion.div
          ref={headerRef}
          className="experience-header"
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          <span className="section-tag">Experience</span>
          <h2 className="section-title">
            Work <span>Experience</span>
          </h2>
          <p className="section-subtitle">
            Practical industry experience gained during my internship.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="timeline" ref={ref}>
          <motion.div
            className="timeline-item"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Dot */}
            <div className="timeline-dot">💼</div>

            {/* Content */}
            <div className="glass-card timeline-content">
              <div className="timeline-meta">
                <span className="timeline-company">@ {internship.company}</span>
                <span className="timeline-period">{internship.period}</span>
              </div>
              <h3 className="timeline-role">{internship.role}</h3>
              <ul className="timeline-points">
                {internship.points.map((pt, i) => (
                  <li key={i}>
                    <span className="timeline-bullet" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="timeline-tags">
                {["React.js", "Python", "Flask", "MySQL", "REST API", "Git"].map(
                  (tag) => (
                    <span key={tag} className="timeline-tag">
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* Education as second timeline item */}
          <motion.div
            className="timeline-item"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="timeline-dot">🎓</div>
            <div className="glass-card timeline-content">
              <div className="timeline-meta">
                <span className="timeline-company">Education</span>
                <span className="timeline-period">2022 – 2026</span>
              </div>
              <h3 className="timeline-role">
                B.Tech Information Technology
              </h3>
              <ul className="timeline-points">
                <li>
                  <span className="timeline-bullet" />
                  Sri Balaji Chockalingam Engineering College, Tamil Nadu
                </li>
                <li>
                  <span className="timeline-bullet" />
                  Presented research at National Level Conference — Autonomous Log Investigation System
                </li>
                <li>
                  <span className="timeline-bullet" />
                  Built full-stack projects integrating React.js and Python Flask throughout the program
                </li>
              </ul>
              <div className="timeline-tags">
                {["B.Tech", "Information Technology", "National Conference", "2026"].map(
                  (tag) => (
                    <span key={tag} className="timeline-tag">
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
