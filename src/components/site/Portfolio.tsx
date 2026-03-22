"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="scroll-mt-28 px-4 py-20 sm:px-6 sm:py-28"
      aria-labelledby="portfolio-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
        >
          <p className="section-label">Portfolio</p>
          <h2
            id="portfolio-heading"
            className="mt-4 font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--text)] sm:text-4xl"
          >
            Selected work, coming soon.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
            {profile.portfolio.note} This space will host case studies, repositories, and interactive
            demos as they are released.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="card-surface mt-12 overflow-hidden rounded-2xl"
        >
          <div className="grid gap-0 lg:grid-cols-[1.2fr_1fr]">
            <div className="relative min-h-[220px] bg-[color-mix(in_oklab,var(--accent)_12%,var(--bg-elevated))] p-10 sm:p-12">
              <div className="absolute inset-0 grid-overlay opacity-30" aria-hidden />
              <p className="relative section-label text-[var(--muted)]">Reserved</p>
              <p className="relative mt-6 font-[family-name:var(--font-display)] text-2xl text-[var(--text)] sm:text-3xl">
                Your next flagship project.
              </p>
              <p className="relative mt-4 max-w-md text-sm leading-relaxed text-[var(--muted)]">
                Placeholder panel for screenshots, architecture diagrams, and outcomes. Designed to
                plug in real content without restructuring the page.
              </p>
            </div>
            <div className="flex flex-col justify-center border-t border-[var(--border)] p-10 sm:border-l sm:border-t-0 sm:p-12">
              <p className="text-sm text-[var(--muted)]">
                When you are ready, add a live URL or a dedicated portfolio route—this section already
                anchors navigation and social sharing.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <span className="inline-flex items-center justify-center rounded-full border border-dashed border-[var(--border-strong)] px-6 py-3 text-sm text-[var(--faint)]">
                  Link pending
                </span>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center justify-center rounded-full bg-[var(--bg-card)] px-6 py-3 text-sm font-medium text-[var(--text)] ring-1 ring-[var(--border-strong)] transition hover:ring-[var(--accent)]"
                >
                  Stay updated on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
