import React from "react";
import { ExternalLink } from "lucide-react";
import { JOURNEY } from "@/data/journey";
import { Reveal } from "@/components/effects/Reveal";

export function JourneySection() {
  return (
    <section
      id="experience"
      className="border-t border-[var(--border)] bg-[var(--section-alt)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1080px] px-6">
        <Reveal>
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              Experience & Timeline
            </p>
            <h2 className="font-display text-3xl font-semibold text-[var(--text-main)] sm:text-4xl">
              Education, Releases & Milestones
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {JOURNEY.map((entry) => (
            <div
              key={entry.id}
              className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline"
            >
              <div className="font-mono-tabular text-xs font-medium text-[var(--highlight-warm)] md:col-span-2">
                {entry.date}
              </div>
              <div className="md:col-span-4 space-y-1">
                <h3 className="font-display text-base font-semibold text-[var(--text-main)]">
                  {entry.title}
                </h3>
                <p className="text-xs text-[var(--text-tertiary)]">{entry.kind}</p>
              </div>
              <div className="md:col-span-6 space-y-2">
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {entry.description}
                </p>
                {entry.linkHref && entry.linkLabel && (
                  <a
                    href={entry.linkHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
                  >
                    <span>{entry.linkLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
