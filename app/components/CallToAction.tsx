"use client";

import { motion } from "framer-motion";

export function CallToAction() {
  return (
    <section className="cta">
      <motion.div
        className="cta__panel"
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        <h2>Ready to greenlight the next channel headliner?</h2>
        <p>
          Star Rangers: The Neon Orbit delivers repeatable action, chart-ready
          music hooks, and boundless branding potential across broadcast,
          streaming, and live experiences.
        </p>
        <div className="cta__actions">
          <a href="mailto:launch@starrangers.show" className="cta__button">
            Request Pitch Bible
          </a>
          <a
            href="https://agentic-993b6868.vercel.app"
            className="cta__button cta__button--ghost"
          >
            View Channel Preview
          </a>
        </div>
      </motion.div>
    </section>
  );
}
