"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-24 pt-32 sm:px-6 sm:pb-32 sm:pt-40"
    >
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="section-label mb-6"
        >
          Enterprise craft · deliberate motion
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
          className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.05] tracking-tight text-[var(--text)]"
        >
          {profile.name.split(" ")[0]}{" "}
          <span className="italic text-[color-mix(in_oklab,var(--text)_88%,var(--accent))]">
            {profile.name.split(" ").slice(1).join(" ") || "R."}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--faint)]"
        >
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden />
            {profile.location}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.36 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-8 py-3 text-sm font-medium text-[#1a1510] transition hover:brightness-110"
          >
            Connect on LinkedIn
          </a>
          <a
            href="#portfolio"
            className="focus-ring inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-8 py-3 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]"
          >
            View portfolio
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="accent-rule mt-20 max-w-3xl"
        />
      </div>
    </section>
  );
}
