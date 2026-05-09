// src/components/Footer.jsx
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import "../styles/Footer.css";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="footer-inner">
        {/* Logo */}
        <div className="footer-logo">
          <span>M</span>ohan Munusamy
        </div>

        {/* Tagline */}
        <div className="footer-tagline">Full Stack Web Developer · Tamil Nadu</div>

        {/* Nav */}
        <nav className="footer-nav">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="footer-nav-link"
              onClick={(e) => { e.preventDefault(); scrollTo(item.href); }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Socials */}
        <div className="footer-socials">
          <a href="https://github.com/mohanmunusamy" target="_blank" rel="noreferrer" className="footer-social" aria-label="GitHub">
            <FiGithub />
          </a>
          <a href="https://linkedin.com/in/mohanmunusamy" target="_blank" rel="noreferrer" className="footer-social" aria-label="LinkedIn">
            <FiLinkedin />
          </a>
          <a href="mailto:mohan@example.com" className="footer-social" aria-label="Email">
            <FiMail />
          </a>
        </div>

        <div className="footer-divider" />

        {/* Copyright */}
        <p className="footer-copy">
          © {year} <span>Mohan Munusamy</span>. Designed &amp; Built with React.js + Vite
        </p>
      </div>
    </motion.footer>
  );
}
