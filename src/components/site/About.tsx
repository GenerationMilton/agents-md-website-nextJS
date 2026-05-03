"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

export function About() {
  return (
    <section id="about" className="scroll-mt-28 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div {...fade}>
          <p className="section-label">About</p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--text)] sm:text-4xl">
            Precision from the lab to production.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <motion.div {...fade} transition={{ ...fade.transition, delay: 0.08 }} className="space-y-6">
            {profile.summary.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                {p}
              </p>
            ))}
          </motion.div>

          <motion.aside
            {...fade}
            transition={{ ...fade.transition, delay: 0.15 }}
            className="card-surface rounded-2xl p-8"
          >
            <p className="section-label">Operating model</p>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--muted)]">
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cool)]" />
                Ship with observability, automation, and clear ownership across environments.
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                Bridge stakeholders: services in Java and Spring, front ends in Angular, with clear contracts and observability.
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--muted)]" />
                Quality mindset inherited from GMP-heavy labs—documentation, validation, and traceability.
              </li>
            </ul>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
