"use client";

import React, { useMemo, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { BROADER_EXPLORATIONS_SUMMARY, PROJECTS } from "@/data/projects";
import { ProjectCategory, ProjectStatus } from "@/types/portfolio";
import { useProjectFilter } from "@/components/providers/FilterProvider";
import { ProjectVisual } from "@/components/sections/ProjectVisual";
import { Reveal } from "@/components/effects/Reveal";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Android",
  "Web",
  "Extension",
];

function StatusPill({ status }: { status: ProjectStatus }) {
  const isPlayStore = status === "Play Store";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
        isPlayStore
          ? "bg-[var(--highlight-warm-soft)] text-[var(--highlight-warm)]"
          : "bg-[var(--status-ok-soft)] text-[var(--status-ok)]"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isPlayStore ? "bg-[var(--highlight-warm)]" : "bg-[var(--status-ok)]"
        }`}
      />
      {status}
    </span>
  );
}

export function SelectedWorkSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const { selectedSkill, setSelectedSkill } = useProjectFilter();

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => {
      const catMatch = activeCategory === "All" || p.category === activeCategory;
      const skillMatch = !selectedSkill || p.skillsUsed.includes(selectedSkill);
      return catMatch && skillMatch;
    });
  }, [activeCategory, selectedSkill]);

  return (
    <section id="work" className="border-t border-[var(--border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1080px] px-6">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                Shipped Projects
              </p>
              <h2 className="font-display text-3xl font-semibold text-[var(--text-main)] sm:text-4xl">
                Websites, Apps & Extensions
              </h2>
              <p className="max-w-xl text-sm text-[var(--text-secondary)]">
                Five live products built end-to-end with AI—from Play Store Android releases to
                custom-domain client websites and browser extensions.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects">
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[38px] rounded-lg px-3.5 text-sm transition-colors ${
                      active
                        ? "bg-[var(--btn-primary-bg)] font-medium text-[var(--btn-primary-fg)]"
                        : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {selectedSkill && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--accent)] bg-[var(--surface)] px-4 py-3 text-sm">
            <span className="text-[var(--text-secondary)]">
              Filtered by skill:{" "}
              <strong className="font-medium text-[var(--text-main)]">{selectedSkill}</strong>
            </span>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-2.5 py-1 text-xs font-medium text-[var(--text-main)] hover:border-[var(--border-strong)]"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.6} />
              Clear
            </button>
          </div>
        )}

        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              No shipped project directly matches that filter combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSelectedSkill(null);
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-lg bg-[var(--btn-primary-bg)] px-4 text-sm font-medium text-[var(--btn-primary-fg)]"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-6">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.05}>
                <article className="editorial-card grid grid-cols-1 gap-6 p-6 lg:grid-cols-12 lg:items-center lg:p-7">
                  <div className="lg:col-span-5">
                    <ProjectVisual kind={project.visualKind} />
                  </div>

                  <div className="lg:col-span-7 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs font-medium text-[var(--accent)]">
                        {project.indexLabel} · {project.theme}
                      </span>
                      <StatusPill status={project.status} />
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[var(--text-main)]">
                      {project.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-4 text-sm">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-4 text-xs font-medium text-[var(--btn-primary-fg)] hover:opacity-90 transition-opacity"
                      >
                        <span>{project.liveLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </a>

                      <span className="text-xs text-[var(--text-tertiary)]">{project.role}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {/* Multi-domain exploration callout with subtle left accent */}
        <Reveal>
          <div className="mt-10 rounded-[14px] border border-[var(--border)] border-l-4 border-l-[var(--accent)] bg-[var(--surface)] p-6 sm:p-8 space-y-4">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              Multi-Domain Exploration
            </p>
            <h3 className="font-display text-xl font-semibold text-[var(--text-main)]">
              {BROADER_EXPLORATIONS_SUMMARY.heading}
            </h3>
            <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {BROADER_EXPLORATIONS_SUMMARY.body}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {BROADER_EXPLORATIONS_SUMMARY.areas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-[var(--border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
