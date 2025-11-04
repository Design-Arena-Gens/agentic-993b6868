"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";

const characters = [
  {
    name: "Nova Vega",
    role: "Lead Synth-Striker",
    vibe: "Charismatic prodigy, leader by accident, thrives on improvisation.",
    visual: {
      gradient: "linear-gradient(135deg, #ff8a65, #f6d365)",
      accent: "rgba(255, 138, 101, 0.45)"
    }
  },
  {
    name: "Kip Orbit",
    role: "Tech DJ & Strategist",
    vibe: "Deadpan humor, controls drones through percussion loops.",
    visual: {
      gradient: "linear-gradient(135deg, #74ebd5, #9face6)",
      accent: "rgba(116, 235, 213, 0.35)"
    }
  },
  {
    name: "Zee Flux",
    role: "Rhythm Guardian",
    vibe: "Ex-military, choreographs fight patterns, secretly loves boy bands.",
    visual: {
      gradient: "linear-gradient(135deg, #c471ed, #f64f59)",
      accent: "rgba(244, 79, 89, 0.38)"
    }
  }
];

export function CharacterSpotlight() {
  return (
    <section className="characters">
      <div className="section-head">
        <h2>Meet the Crew</h2>
        <p>
          Distinct silhouettes, contrasting palettes, and complimentary musical
          motifs keep the team instantly recognizable across toys, games, and
          social content.
        </p>
      </div>

      <div className="character-grid">
        {characters.map((character, index) => (
          <motion.article
            key={character.name}
            className="character-card"
            style={{ "--accent": character.visual.accent } as CSSProperties}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.6, delay: index * 0.12 }}
          >
            <div
              className="character-card__avatar"
              style={{ background: character.visual.gradient }}
            >
              <motion.span
                className="character-card__avatar-ring"
                animate={{ rotate: [0, 360] }}
                transition={{
                  repeat: Infinity,
                  duration: 18,
                  ease: "linear"
                }}
              />
              <motion.span
                className="character-card__avatar-core"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 3.2,
                  ease: "easeInOut",
                  delay: index * 0.4
                }}
              />
            </div>
            <h3>{character.name}</h3>
            <p className="character-card__role">{character.role}</p>
            <p className="character-card__vibe">{character.vibe}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
