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
            Highlights from banking, cloud, and analytical science.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
            {profile.portfolio.note}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {profile.portfolioHighlights.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="card-surface flex flex-col rounded-2xl p-8"
            >
              <p className="section-label text-[var(--faint)]">{item.eyebrow}</p>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl text-[var(--text)]">
                {item.title}
              </h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--muted)]">{item.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-[var(--border)] bg-[color-mix(in_oklab,var(--bg-elevated)_55%,transparent)] px-3 py-1 text-xs font-medium text-[var(--muted)]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card-surface mt-10 rounded-2xl p-8 sm:p-10"
        >
          <p className="text-sm leading-relaxed text-[var(--muted)]">
            Prefer a live thread? Reach out on LinkedIn or email—links below in the footer work on every
            device.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[#1a1510] transition hover:brightness-105"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="focus-ring inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-6 py-3 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]"
            >
              Email
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
