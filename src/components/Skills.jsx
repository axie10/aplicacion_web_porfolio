import { motion } from "framer-motion";
import { skills } from "../data/content";
import SectionKicker from "./SectionKicker";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills">
      <SectionKicker index="0x03" label="Skills" />
      <h2 className="section-title">Tech I work with</h2>

      <div className="skills-grid">
        {skills.map((group, i) => (
          <motion.div
            key={group.category}
            className="glass-card skills-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
          >
            <h3>{group.category}</h3>
            <div className="skills-card__tags">
              {group.items.map((item) => (
                <span key={item} className="pill pill--tag">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
