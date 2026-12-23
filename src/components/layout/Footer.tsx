"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="no-print border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-display text-sm font-semibold text-[var(--text-main)]">
            {PROFILE.name}
          </p>
          <p className="text-xs text-[var(--text-tertiary)]">
            IIITS Undergraduate · Updated {PROFILE.lastUpdated}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-secondary)]">
          <Link href="/#work" className="hover:text-[var(--text-main)] transition-colors">
            Work
          </Link>
          <Link href="/#about" className="hover:text-[var(--text-main)] transition-colors">
            About
          </Link>
          <Link href="/resume" className="hover:text-[var(--text-main)] transition-colors">
            Résumé
          </Link>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </footer>
  );
}
