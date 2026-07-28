import { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import {
  FiArrowDown,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";
import { profile, roles } from "../data/content";
import Typewriter from "./Typewriter";
import "./Hero.css";

const NetworkScene = lazy(() => import("./NetworkScene"));

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__canvas">
        <Suspense fallback={null}>
          <NetworkScene />
        </Suspense>
      </div>

      <div className="hero__overlay" />

      <motion.div
        className="hero__content"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <span className="pill hero__pill">
          <span className="hero__pulse" /> Open to remote Blockchain roles
        </span>

        <h1 className="hero__title">
          Hi, I'm <span className="gradient-text">{profile.name}</span>
        </h1>
        <p className="hero__subtitle">
          <Typewriter words={roles} />
        </p>

        <p className="hero__desc">
          Software Engineer building secure, gas-optimized decentralized
          applications — from DEX architecture to DeFi lending protocols —
          backed by 2.5+ years of production frontend engineering.
        </p>

        <div className="hero__actions">
          <a href="#projects" className="btn btn-primary">
            View Projects
          </a>
          <a href="#contact" className="btn btn-ghost">
            Get in Touch
          </a>
          <a href="/CV_JoséManuelMosqueteAbreu.pdf" download className="btn btn-ghost">
            <FiDownload /> Download CV
          </a>
        </div>

        <div className="hero__socials">
          <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <FiGithub />
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FiLinkedin />
          </a>
          <a href={profile.socials.email} aria-label="Email">
            <FiMail />
          </a>
        </div>
      </motion.div>

      <a href="#about" className="hero__scroll" aria-label="Scroll down">
        <FiArrowDown />
      </a>
    </section>
  );
}
