import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";
import { education } from "../data/content";
import SectionKicker from "./SectionKicker";
import "./Education.css";

export default function Education() {
  return (
    <section id="education">
      <SectionKicker index="0x05" label="Education" />
      <h2 className="section-title">Education & training</h2>

      <div className="education-list">
        {education.map((item, i) => (
          <motion.div
            key={item.title}
            className="glass-card education-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
          >
            <div className="education-card__icon">
              <FiAward />
            </div>
            <div className="education-card__body">
              <div className="education-card__head">
                <h3>{item.title}</h3>
                {item.period && <span className="pill">{item.period}</span>}
              </div>
              {item.institution && (
                <p className="education-card__institution">{item.institution}</p>
              )}
              {item.points.length > 0 && (
                <ul className="education-card__points">
                  {item.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
