import { profile } from "@/data/profile";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--border)] px-4 py-12 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-[family-name:var(--font-display)] text-lg text-[var(--text)]">
            {profile.name}
          </p>
          <p className="mt-1 text-sm text-[var(--muted)]">{profile.location}</p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring text-[var(--muted)] transition hover:text-[var(--accent)]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="focus-ring text-[var(--muted)] transition hover:text-[var(--accent)]"
          >
            Email
          </a>
          <a href="#top" className="focus-ring text-[var(--muted)] transition hover:text-[var(--text)]">
            Back to top
          </a>
        </div>
        <p className="text-xs text-[var(--faint)]">© {year} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
