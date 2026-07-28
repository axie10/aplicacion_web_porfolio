import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../data/content";
import SectionKicker from "./SectionKicker";
import "./Contact.css";

export default function Contact() {
  return (
    <section id="contact">
      <SectionKicker index="0x07" label="Contact" />
      <h2 className="section-title">Let's build something</h2>

      <motion.div
        className="glass-card contact-card"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="contact-card__text">
          I'm actively looking for opportunities in blockchain engineering —
          smart contract development, DeFi protocols, and Web3 applications.
          Based in {profile.location}. Let's talk.
        </p>

        <div className="contact-card__actions">
          <a href={profile.socials.email} className="btn btn-primary">
            <FiMail /> {profile.email}
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            <FiLinkedin /> LinkedIn
          </a>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            <FiGithub /> GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
}
