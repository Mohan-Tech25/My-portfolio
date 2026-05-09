// src/components/Hero.jsx
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight } from "react-icons/fi";
import "../styles/Hero.css";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] },
});

export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* Animated background */}
      <div className="hero-bg">
        <div className="hero-grid" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
        <div className="hero-scanline" />
      </div>

      <div className="hero-content">
        {/* Badge */}
        <motion.div {...fadeUp(0.1)}>
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Available for Opportunities
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1 className="hero-name" {...fadeUp(0.2)}>
          Hi, I'm{" "}
          <span className="hero-name-accent">Mohan</span>
          <br />
          Munusamy
        </motion.h1>

        {/* Typing Role */}
        <motion.div className="hero-role-wrapper" {...fadeUp(0.35)}>
          <span className="hero-role-prefix">$ dev --role</span>
          <TypeAnimation
            sequence={[
              "Full Stack Developer",
              2500,
              "React.js Engineer",
              2500,
              "Flask API Developer",
              2500,
              "Problem Solver",
              2500,
            ]}
            wrapper="span"
            speed={55}
            deletionSpeed={70}
            repeat={Infinity}
            className="hero-type-cursor"
          />
        </motion.div>

        {/* Summary */}
        <motion.p className="hero-summary" {...fadeUp(0.45)}>
          Motivated Full Stack Web Developer building modern web applications with{" "}
          <strong style={{ color: "var(--cyan)" }}>React.js</strong> and{" "}
          <strong style={{ color: "var(--cyan)" }}>Python Flask</strong>. Passionate
          about clean code, great UX, and scalable REST APIs.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div className="hero-cta" {...fadeUp(0.55)}>
          <a href="#contact" className="btn btn-primary">
            <FiMail /> Get In Touch
          </a>
          <a href="#projects" className="btn btn-outline">
            View Projects <FiArrowRight />
          </a>
          <a
            href="/resume.pdf"
            className="btn btn-outline"
            download
            style={{ borderColor: "rgba(139,92,246,0.5)", color: "var(--purple-accent)" }}
          >
            <FiDownload /> Resume
          </a>
        </motion.div>

        {/* Socials */}
        <motion.div className="hero-socials" {...fadeUp(0.65)}>
          <span className="hero-socials-label">Find me</span>
          <a
            href="https://github.com/mohanmunusamy"
            target="_blank"
            rel="noreferrer"
            className="hero-social-link"
            aria-label="GitHub"
          >
            <FiGithub />
          </a>
          <a
            href="https://linkedin.com/in/mohanmunusamy"
            target="_blank"
            rel="noreferrer"
            className="hero-social-link"
            aria-label="LinkedIn"
          >
            <FiLinkedin />
          </a>
          <a
            href="mailto:mohan@example.com"
            className="hero-social-link"
            aria-label="Email"
          >
            <FiMail />
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div className="hero-stats" {...fadeUp(0.75)}>
          <div className="hero-stat">
            <span className="hero-stat-num">3+</span>
            <span className="hero-stat-label">Projects Built</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-num">2+</span>
            <span className="hero-stat-label">Tech Stacks</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-num">1</span>
            <span className="hero-stat-label">Conf. Presented</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-num">4</span>
            <span className="hero-stat-label">Years Studying</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <span>Scroll</span>
        <div className="hero-scroll-line" />
      </motion.div>
    </section>
  );
}
