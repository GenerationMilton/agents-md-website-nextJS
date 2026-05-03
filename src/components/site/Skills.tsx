"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-28 border-y border-[var(--border)] bg-[color-mix(in_oklab,var(--bg-elevated)_55%,var(--bg))] px-4 py-16 sm:px-6"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl">
        <p className="section-label">Capabilities</p>
        <h2
          id="skills-heading"
          className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-2xl tracking-tight text-[var(--text)] sm:text-3xl"
        >
          Core strengths & tooling
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          Stack and aptitudes aligned with current banking delivery—backend, frontend, cloud, search, and
          AI-assisted development.
        </p>
        <div className="mt-10 flex flex-wrap gap-2 sm:gap-3">
          {profile.coreSkills.map((skill, i) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03, duration: 0.35 }}
              className="rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-4 py-2 text-xs font-medium tracking-wide text-[var(--text)] shadow-sm sm:text-sm"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
