"use client";

import { motion, useAnimationFrame } from "framer-motion";
import { useRef, type CSSProperties } from "react";

const arcs = [
  { start: "18%", deg: 120, duration: 12 },
  { start: "40%", deg: -140, duration: 16 },
  { start: "62%", deg: 220, duration: 10 }
];

const sparks = Array.from({ length: 14 }).map((_, i) => ({
  id: `spark-${i}`,
  size: 6 + (i % 3) * 2,
  duration: 4 + (i % 5),
  delay: (i * 0.37) % 2.2
}));

export function TeaserSequence() {
  const ref = useRef<HTMLDivElement>(null);
  useAnimationFrame((t) => {
    if (!ref.current) return;
    const speed = 0.00006;
    const rotation = (t * speed) % 360;
    ref.current.style.setProperty("--teaser-rotation", `${rotation}deg`);
  });

  return (
    <section className="teaser">
      <div className="section-head">
        <h2>Animated Teaser</h2>
        <p>
          A stylized motion preview that can be developed into the cold open of
          episode one or used as a channel bumper.
        </p>
      </div>

      <div className="teaser__panel">
        <div className="teaser__orbital" ref={ref}>
          <motion.span
            className="teaser__core"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          />
          {arcs.map((arc, index) => (
            <motion.span
              key={index}
              className="teaser__arc"
              style={{ "--start": arc.start } as CSSProperties}
              animate={{ rotate: [0, arc.deg, 0] }}
              transition={{
                repeat: Infinity,
                duration: arc.duration,
                ease: "easeInOut",
                delay: index * 0.8
              }}
            />
          ))}
          <motion.span
            className="teaser__ship"
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          >
            <span />
          </motion.span>
        </div>

        <div className="teaser__sparks">
          {sparks.map((spark) => (
            <motion.span
              key={spark.id}
              className="teaser__spark"
              style={{ width: spark.size, height: spark.size }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0.6, 1.6, 0.6],
                y: [0, -40, 0]
              }}
              transition={{
                repeat: Infinity,
                duration: spark.duration,
                delay: spark.delay,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        <motion.div
          className="teaser__caption"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
        >
          <span className="teaser__label">Channel bumper concept</span>
          <h3>
            &ldquo;When rhythm meets rebellion, the cosmos dances to their
            command.&rdquo;
          </h3>
          <p>
            The teaser pulses with synchronized light trails, revealing the Star
            Rangers iconography before transitioning into logo and tune-in
            messaging.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
