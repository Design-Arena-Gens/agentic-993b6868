"use client";

import { motion } from "framer-motion";

const episodes = [
  {
    title: "Pilot: Beats of Destiny",
    hook:
      "Nova discovers a mysterious synth that unlocks dormant cosmic frequencies.",
    stakes: "Shields failing across the galaxy; tempo-tagged villains emerge."
  },
  {
    title: "Cosmic Clash at Club Nebula",
    hook:
      "The crew must DJ undercover at an outlaw asteroid to decrypt a sonic map.",
    stakes: "Failure tips the balance toward the rhythm raiders."
  },
  {
    title: "Echoes of Andromeda",
    hook:
      "A haunting signal leads the team to a derelict orbital city with looping time riffs.",
    stakes: "Get trapped in a temporal encore or break the cycle forever."
  },
  {
    title: "Neon Night Parade",
    hook:
      "The Rangers protect a cultural festival while balancing their secret identities.",
    stakes: "Public trust hangs in the balance — and the parade floats explode."
  }
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export function EpisodeCarousel() {
  return (
    <section className="episodes">
      <div className="section-head">
        <h2>Season One Arc</h2>
        <p>
          Each episode fuses high-energy action with music-driven battle
          choreography, advancing a serialized mystery while keeping episodic
          stakes accessible.
        </p>
      </div>

      <motion.div
        className="episode-grid"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
      >
        {episodes.map((episode, index) => (
          <motion.article
            key={episode.title}
            className="episode-card"
            variants={item}
          >
            <div className="episode-card__number">
              <span>EP</span>
              <strong>{index + 1}</strong>
            </div>
            <h3>{episode.title}</h3>
            <p className="episode-card__hook">{episode.hook}</p>
            <p className="episode-card__stakes">
              <span>Stakes:</span> {episode.stakes}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
