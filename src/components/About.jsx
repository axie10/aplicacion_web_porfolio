import { motion } from "framer-motion";
import { profile, stats } from "../data/content";
import SectionKicker from "./SectionKicker";
import Counter from "./Counter";
import "./About.css";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" },
};

export default function About() {
  return (
    <section id="about">
      <SectionKicker index="0x01" label="About" />
      <h2 className="section-title">Who I am</h2>

      <motion.div className="glass-card" style={{ padding: "2rem" }} {...fadeUp}>
        <p style={{ fontSize: "1.05rem" }}>{profile.summary}</p>
      </motion.div>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="glass-card stats-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
          >
            <span className="stats-card__value gradient-text">
              <Counter value={stat.value} suffix={stat.suffix} />
            </span>
            <span className="stats-card__label">{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
