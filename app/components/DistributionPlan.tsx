"use client";

import { motion } from "framer-motion";

const beats = [
  {
    title: "Channel Promo",
    detail: "30s bumper cutdowns, hero IDs, schedule lower-thirds.",
    time: "T-8 Weeks"
  },
  {
    title: "Digital Rollout",
    detail: "Motion comic teasers for socials, AR filter using character masks.",
    time: "T-4 Weeks"
  },
  {
    title: "Premiere Event",
    detail: "Interactive livestream with live mixing from Kip Orbit voice actor.",
    time: "Launch Week"
  },
  {
    title: "Evergreen Content",
    detail: "Loopable lo-fi beats playlist, BTS choreo shorts, fan remixes.",
    time: "Post Launch"
  }
];

export function DistributionPlan() {
  return (
    <section className="distribution">
      <div className="section-head">
        <h2>Launch &amp; Distribution Plan</h2>
        <p>
          Crafted for multi-platform storytelling that leads audiences from
          broadcast to digital experiences and merchandising touchpoints.
        </p>
      </div>

      <div className="distribution__timeline">
        {beats.map((beat, index) => (
          <motion.div
            key={beat.title}
            className="distribution__beat"
            initial={{ opacity: 0, x: index % 2 === 0 ? -22 : 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
          >
            <span className="distribution__time">{beat.time}</span>
            <h3>{beat.title}</h3>
            <p>{beat.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
