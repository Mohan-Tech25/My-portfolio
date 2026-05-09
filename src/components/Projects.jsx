// src/components/Projects.jsx
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects } from "../data/portfolioData";
import "../styles/Projects.css";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1] },
  },
};

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section className="projects" id="projects">
      <div className="projects-inner">
        {/* Header */}
        <motion.div
          ref={headerRef}
          className="projects-header"
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          <span className="section-tag">Featured Projects</span>
          <h2 className="section-title">
            Things I've <span>Built</span>
          </h2>
          <p className="section-subtitle">
            A selection of projects that showcase my skills in full-stack development,
            API design, and UI engineering.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          ref={ref}
          className="projects-grid"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="glass-card project-card"
              variants={cardVariants}
              whileHover={{ y: -8 }}
            >
              <div className="project-card-top" />
              <div className="project-card-body">
                {/* Number + Badge */}
                <div className="project-number">
                  <span>0{project.id} /</span>
                  {project.highlight && (
                    <span className="project-highlight-badge">{project.highlight}</span>
                  )}
                </div>

                {/* Title */}
                <h3 className="project-title">{project.title}</h3>

                {/* Description */}
                <p className="project-desc">{project.description}</p>

                {/* Tech Stack */}
                <div className="project-tech">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="project-tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="project-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-btn project-btn-github"
                  >
                    <FiGithub /> GitHub
                  </a>
                  <span
                    className={`project-btn project-btn-live${!project.live ? " project-btn-disabled" : ""}`}
                    title={!project.live ? "Live demo coming soon" : "View live demo"}
                  >
                    <FiExternalLink />
                    {project.live ? "Live Demo" : "Coming Soon"}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
