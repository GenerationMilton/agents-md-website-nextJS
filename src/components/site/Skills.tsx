"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export function Skills() {
  return (
    <section className="border-y border-[var(--border)] bg-[color-mix(in_oklab,var(--bg-elevated)_100%,transparent)] px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="section-label">Capabilities</p>
        <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
          {profile.coreSkills.map((skill, i) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03, duration: 0.35 }}
              className="rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-4 py-2 text-xs font-medium tracking-wide text-[var(--text)] sm:text-sm"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
