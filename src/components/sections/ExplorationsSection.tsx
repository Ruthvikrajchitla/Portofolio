import React from "react";
import { LAB_EXPERIMENTS, STORY_DRAFT } from "@/data/labAndStories";
import { Reveal } from "@/components/effects/Reveal";

export function ExplorationsSection() {
  return (
    <section className="border-t border-[var(--border)] bg-[var(--section-alt)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1080px] px-6">
        <Reveal>
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              Ongoing Fields & Writing
            </p>
            <h2 className="font-display text-3xl font-semibold text-[var(--text-main)] sm:text-4xl">
              AI Agents, Game Concepts & Stories
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* AI Agents & Game Dev */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {LAB_EXPERIMENTS.map((item) => (
              <article
                key={item.id}
                className="editorial-card flex flex-col justify-between gap-4 p-6"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--text-tertiary)]">{item.domain}</span>
                    <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-medium text-[var(--accent)]">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[var(--text-main)]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>
                </div>
                <p className="border-t border-[var(--border)] pt-3 text-xs text-[var(--text-tertiary)]">
                  {item.hardProblem}
                </p>
              </article>
            ))}
          </div>

          {/* Reverse Crime Thriller card with pine-charcoal dark emphasis */}
          <div className="lg:col-span-5">
            <article className="flex h-full flex-col justify-between gap-6 rounded-[14px] border border-[var(--dossier-border)] bg-[var(--dossier-bg)] p-6 text-[var(--dossier-fg)] shadow-md">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--dossier-muted)]">{STORY_DRAFT.genre}</span>
                  <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 font-medium text-amber-300">
                    {STORY_DRAFT.status}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[var(--dossier-fg)]">
                  {STORY_DRAFT.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--dossier-muted)]">
                  {STORY_DRAFT.teaser}
                </p>
              </div>
              <p className="border-t border-[var(--dossier-border)] pt-3 text-xs text-[var(--dossier-muted)]">
                {STORY_DRAFT.note}
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
