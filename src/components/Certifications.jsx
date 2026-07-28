import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";
import { certifications } from "../data/content";
import "./Certifications.css";

export default function Certifications() {
  return (
    <section id="certifications">
      <span className="section-kicker">06 · Certifications</span>
      <h2 className="section-title">Courses & certifications</h2>

      <div className="certs-grid">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert}
            className="glass-card certs-card"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: i * 0.06, ease: "easeOut" }}
          >
            <FiCheckCircle className="certs-card__icon" />
            <span>{cert}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
