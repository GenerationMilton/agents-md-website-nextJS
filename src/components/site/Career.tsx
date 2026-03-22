"use client";

import { motion } from "framer-motion";
import type { TimelineEntry } from "@/data/profile";
import { profile } from "@/data/profile";

function EntryCard({ entry }: { entry: TimelineEntry }) {
  const isEdu = entry.kind === "education";
  return (
    <article className="card-surface relative rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <span
            className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest ${
              isEdu
                ? "bg-[color-mix(in_oklab,var(--cool)_18%,transparent)] text-[var(--cool)]"
                : "bg-[color-mix(in_oklab,var(--accent)_18%,transparent)] text-[var(--accent)]"
            }`}
          >
            {isEdu ? "Education" : "Experience"}
          </span>
          <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl text-[var(--text)] sm:text-2xl">
            {entry.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-[var(--muted)]">
            {entry.org}
            {entry.location ? ` · ${entry.location}` : ""}
          </p>
        </div>
        <p className="text-sm tabular-nums text-[var(--faint)]">
          {entry.start} — {entry.end}
        </p>
      </div>
      <ul className="mt-6 space-y-3 border-t border-[var(--border)] pt-6">
        {entry.highlights.map((h, idx) => (
          <li key={idx} className="flex gap-3 text-sm leading-relaxed text-[var(--muted)]">
            <span
              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--border-strong)]"
              aria-hidden
            />
            <span>{h}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Career() {
  const experience = profile.timeline.filter((t) => t.kind === "experience");
  const education = profile.timeline.filter((t) => t.kind === "education");

  return (
    <section id="career" className="scroll-mt-28 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
        >
          <p className="section-label">Career journey</p>
          <h2 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--text)] sm:text-4xl">
            From analytical science to scalable software.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
            A deliberate path: years of regulated laboratory leadership, then a focused pivot into
            engineering where those habits—rigor, documentation, and ownership—carry forward.
          </p>
        </motion.div>

        <div className="mt-16">
          <h3 className="section-label">Experience</h3>
          <div className="relative mt-8 space-y-8">
            <div
              className="absolute left-[11px] top-2 bottom-2 hidden w-px bg-[var(--border)] sm:block"
              aria-hidden
            />
            {experience.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] as const }}
                className="relative sm:pl-12"
              >
                <span
                  className="absolute left-0 top-8 hidden h-3 w-3 rounded-full border-2 border-[var(--bg)] bg-[var(--accent)] shadow-[0_0_0_4px_var(--accent-glow)] sm:block"
                  aria-hidden
                />
                <EntryCard entry={entry} />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h3 className="section-label">Education</h3>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {education.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
              >
                <EntryCard entry={entry} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
