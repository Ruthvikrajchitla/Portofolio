"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/achievements";
import { AchievementItem } from "@/types/portfolio";
import { Reveal } from "@/components/effects/Reveal";

export function AchievementsSection() {
  const [selected, setSelected] = useState<AchievementItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section id="credentials" className="border-t border-[var(--border)] py-20 lg:py-28">
      <div className="mx-auto max-w-[1080px] px-6">
        <Reveal>
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              Credentials
            </p>
            <h2 className="font-display text-3xl font-semibold text-[var(--text-main)] sm:text-4xl">
              Certificates & Courses
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((item) => (
            <article
              key={item.id}
              className="editorial-card flex flex-col justify-between gap-4 p-6"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[var(--text-tertiary)]">
                  <span className="font-medium text-[var(--accent)]">{item.issuer}</span>
                  <span className="font-mono-tabular text-[var(--highlight-warm)]">{item.date}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[var(--text-main)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">{item.whyItMatters}</p>
              </div>

              <button
                type="button"
                onClick={() => setSelected(item)}
                className="inline-flex min-h-[38px] items-center gap-1 self-start text-sm font-medium text-[var(--text-main)] hover:text-[var(--accent)]"
              >
                <span>View verification</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="credential-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-6 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-md rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[var(--text-tertiary)]">
                  {selected.issuer} · {selected.date}
                </p>
                <h3
                  id="credential-title"
                  className="mt-1 font-display text-lg font-semibold text-[var(--text-main)]"
                >
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            <p className="text-sm text-[var(--text-secondary)]">{selected.whyItMatters}</p>
            <p className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-xs text-[var(--text-secondary)]">
              {selected.credentialSummary}
            </p>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="min-h-[40px] rounded-lg border border-[var(--border)] px-4 text-sm font-medium text-[var(--text-main)]"
              >
                Close
              </button>
              {selected.verifyUrl && (
                <a
                  href={selected.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-4 text-sm font-medium text-[var(--btn-primary-fg)]"
                >
                  <span>Verify certificate</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
