"use client";

import { motion } from "framer-motion";

const planets = [
  { size: 380, top: "-140px", left: "-120px", hue: 210 },
  { size: 260, top: "30%", left: "-60px", hue: 180 },
  { size: 420, top: "15%", left: "65%", hue: 260 }
];

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__decor">
        {planets.map((planet, index) => (
          <motion.span
            key={index}
            className="hero__planet"
            style={{
              width: planet.size,
              height: planet.size,
              top: planet.top,
              left: planet.left,
              background:
                "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.65), rgba(255,255,255,0) 60%)",
              filter: `hue-rotate(${planet.hue}deg)`
            }}
            animate={{
              rotate: [0, 10, -6, 0],
              scale: [1, 1.05, 1],
              y: [0, 10, -10, 0]
            }}
            transition={{
              duration: 20 + index * 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
        <motion.span
          className="hero__light"
          animate={{ opacity: [0.4, 0.7, 0.4], scale: [1.1, 1.25, 1.1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="hero__content">
        <motion.span
          className="hero__tag"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Original Animated Series
        </motion.span>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          Star Rangers:
          <span>The Neon Orbit</span>
        </motion.h1>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          A vibrant, music-driven space adventure following a misfit crew of
          teen heroes saving the cosmos one beat drop at a time.
        </motion.p>

        <motion.div
          className="hero__meta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          <div>
            <span>Format</span>
            <strong>10 x 22 min</strong>
          </div>
          <div>
            <span>Genre</span>
            <strong>Sci-Fi | Action Comedy | Musical</strong>
          </div>
          <div>
            <span>Target</span>
            <strong>Y7 - Y12</strong>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
