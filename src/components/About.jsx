// src/components/About.jsx
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FiMapPin, FiCalendar, FiCode } from "react-icons/fi";
import { personalInfo, education, internship } from "../data/portfolioData";
import "../styles/About.css";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] },
  }),
};

function AnimatedSection({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={delay}
      variants={fadeUp}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-inner">
        <AnimatedSection>
          <div className="about-header">
            <span className="section-tag">About Me</span>
            <h2 className="section-title">
              Building the web,<br />
              <span>one commit at a time</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="about-grid">
          {/* Left – Summary */}
          <AnimatedSection delay={0.1}>
            <div className="glass-card about-summary-card">
              <div className="about-quote">"</div>
              <p className="about-summary-text">
                {personalInfo.summary}
              </p>
              <p className="about-summary-text">
                Currently pursuing <strong>B.Tech in Information Technology</strong> and
                actively seeking fresher software engineering roles where I can contribute
                meaningfully from day one.
              </p>
              <div className="about-highlights">
                <div className="about-highlight-item">
                  <div className="about-highlight-icon">
                    <FiMapPin />
                  </div>
                  {personalInfo.location}
                </div>
                <div className="about-highlight-item">
                  <div className="about-highlight-icon">
                    <FiCalendar />
                  </div>
                  Expected Graduation: 2026
                </div>
                <div className="about-highlight-item">
                  <div className="about-highlight-icon">
                    <FiCode />
                  </div>
                  Open to Remote &amp; Hybrid Roles
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right – Education + Internship */}
          <div className="about-right">
            <AnimatedSection delay={0.2}>
              <div className="glass-card about-edu-card">
                <div className="about-card-label">Education</div>
                <div className="about-edu-degree">{education.degree}</div>
                <div className="about-edu-college">{education.college}</div>
                <div className="about-edu-college">{education.location}</div>
                <span className="about-edu-period">{education.period}</span>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="glass-card about-intern-card">
                <div className="about-card-label">Internship</div>
                <div className="about-intern-role">{internship.role}</div>
                <div className="about-intern-company">@ {internship.company}</div>
                <ul className="about-intern-points">
                  {internship.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
