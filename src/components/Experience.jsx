import { motion } from "framer-motion";
import { experience } from "../data/content";
import SectionKicker from "./SectionKicker";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience">
      <SectionKicker index="0x02" label="Experience" />
      <h2 className="section-title">Where I've worked</h2>

      <div className="timeline">
        {experience.map((job, i) => (
          <motion.div
            key={job.company}
            className="timeline__item"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: i * 0.1, ease: "easeOut" }}
          >
            <div className="timeline__marker" />
            <div className="glass-card timeline__card">
              <div className="timeline__head">
                <h3>{job.company}</h3>
                <span className="pill">{job.totalPeriod}</span>
              </div>

              <div className="timeline__positions">
                {job.positions.map((pos) => (
                  <div key={pos.role + pos.period} className="timeline__position">
                    <div className="timeline__position-head">
                      <h4>{pos.role}</h4>
                      <span className="timeline__position-period">
                        {pos.period}
                        {pos.location ? ` · ${pos.location}` : ""}
                      </span>
                    </div>
                    {pos.points.length > 0 && (
                      <ul className="timeline__points">
                        {pos.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
