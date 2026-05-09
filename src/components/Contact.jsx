// src/components/Contact.jsx
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiSend, FiMapPin } from "react-icons/fi";
import "../styles/Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const contentRef = useRef(null);
  const contentInView = useInView(contentRef, { once: true, margin: "-80px" });

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, wire this to EmailJS, Formspree, etc.
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        {/* Header */}
        <motion.div
          ref={headerRef}
          className="contact-header"
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          <span className="section-tag">Contact</span>
          <h2 className="section-title">
            Let's <span>Work Together</span>
          </h2>
          <p className="section-subtitle">
            Actively seeking fresher software engineering roles. Reach out if you'd
            like to connect or collaborate.
          </p>
        </motion.div>

        <div className="contact-grid" ref={contentRef}>
          {/* Left – Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={contentInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="glass-card contact-info">
              <h3 className="contact-info-title">
                Open to new<br />opportunities
              </h3>
              <p className="contact-info-desc">
                Whether you have a project, a role, or just want to talk code — my inbox
                is always open.
              </p>

              <div className="contact-items">
                <a href="mailto:mohan@example.com" className="contact-item">
                  <div className="contact-item-icon"><FiMail /></div>
                  <div className="contact-item-text">
                    <span className="contact-item-label">Email</span>
                    <span className="contact-item-value">mohan@example.com</span>
                  </div>
                </a>
                <a href="https://github.com/mohanmunusamy" target="_blank" rel="noreferrer" className="contact-item">
                  <div className="contact-item-icon"><FiGithub /></div>
                  <div className="contact-item-text">
                    <span className="contact-item-label">GitHub</span>
                    <span className="contact-item-value">github.com/mohanmunusamy</span>
                  </div>
                </a>
                <a href="https://linkedin.com/in/mohanmunusamy" target="_blank" rel="noreferrer" className="contact-item">
                  <div className="contact-item-icon"><FiLinkedin /></div>
                  <div className="contact-item-text">
                    <span className="contact-item-label">LinkedIn</span>
                    <span className="contact-item-value">linkedin.com/in/mohanmunusamy</span>
                  </div>
                </a>
                <div className="contact-item">
                  <div className="contact-item-icon"><FiMapPin /></div>
                  <div className="contact-item-text">
                    <span className="contact-item-label">Location</span>
                    <span className="contact-item-value">Tiruvannamalai, Tamil Nadu</span>
                  </div>
                </div>
              </div>

              <div className="contact-socials">
                <a href="https://github.com/mohanmunusamy" target="_blank" rel="noreferrer" className="contact-social" aria-label="GitHub">
                  <FiGithub />
                </a>
                <a href="https://linkedin.com/in/mohanmunusamy" target="_blank" rel="noreferrer" className="contact-social" aria-label="LinkedIn">
                  <FiLinkedin />
                </a>
                <a href="mailto:mohan@example.com" className="contact-social" aria-label="Email">
                  <FiMail />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right – Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={contentInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="glass-card contact-form-card">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="form-input"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-input"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    className="form-input"
                    placeholder="Job opportunity / Collaboration..."
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    placeholder="Tell me about the role or project..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {submitted && (
                  <div className="form-status success">
                    ✓ Message sent! I'll get back to you soon.
                  </div>
                )}

                <button type="submit" className="btn btn-primary form-submit">
                  <FiSend /> Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
