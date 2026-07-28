import { motion } from "framer-motion";
import { profile } from "../data/content";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" },
};

export default function About() {
  return (
    <section id="about">
      <span className="section-kicker">01 · About</span>
      <h2 className="section-title">Who I am</h2>

      <motion.div className="glass-card" style={{ padding: "2rem" }} {...fadeUp}>
        <p style={{ fontSize: "1.05rem" }}>{profile.summary}</p>
      </motion.div>
    </section>
  );
}
