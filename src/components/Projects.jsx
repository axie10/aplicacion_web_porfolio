import { motion } from "framer-motion";
import { FiBox } from "react-icons/fi";
import { projects } from "../data/content";
import "./Projects.css";

export default function Projects() {
  return (
    <section id="projects">
      <span className="section-kicker">04 · Projects</span>
      <h2 className="section-title">Blockchain projects</h2>

      <div className="projects-grid">
        {projects.map((project, i) => (
          <motion.div
            key={project.name}
            className="glass-card project-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: i * 0.1, ease: "easeOut" }}
          >
            <div className="project-card__icon">
              <FiBox />
            </div>
            <h3>{project.name}</h3>
            <p className="project-card__subtitle">{project.subtitle}</p>

            <div className="project-card__stack">
              {project.stack.map((tech) => (
                <span key={tech} className="pill">
                  {tech}
                </span>
              ))}
            </div>

            <ul className="project-card__points">
              {project.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>

            <p className="project-card__demonstrates">
              <strong>Demonstrates:</strong> {project.demonstrates}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
