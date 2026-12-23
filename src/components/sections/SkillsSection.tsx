"use client";

import React from "react";
import { ExternalLink } from "lucide-react";
import { LEARNING_NOW, SKILL_GROUPS, SKILLS } from "@/data/skills";
import { PROJECTS } from "@/data/projects";
import { useProjectFilter } from "@/components/providers/FilterProvider";
import { Reveal } from "@/components/effects/Reveal";

export function SkillsSection() {
  const { selectedSkill, setSelectedSkill } = useProjectFilter();
  const activeItem = SKILLS.find((s) => s.name === selectedSkill);
  const matchingProjects = activeItem
    ? PROJECTS.filter((p) => activeItem.linkedProjectSlugs.includes(p.slug))
    : [];

  return (
    <section id="stack" className="border-t border-[var(--border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1080px] px-6">
        <Reveal>
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              Technical Knowledge
            </p>
            <h2 className="font-display text-3xl font-semibold text-[var(--text-main)] sm:text-4xl">
              Foundations, Stack & Honest Levels
            </h2>
            <p className="max-w-xl text-sm text-[var(--text-secondary)]">
              Select any skill to highlight the live builds where I applied it—no percentage bars,
              just an honest snapshot as a 2nd-year CSE learner.
            </p>
          </div>
        </Reveal>

        {activeItem && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--accent)] bg-[var(--surface)] p-4">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-semibold text-[var(--text-main)]">{activeItem.name}</span>
              <span className="text-[var(--text-tertiary)]">·</span>
              <span className="text-[var(--accent)] font-medium">{activeItem.level}</span>
              {matchingProjects.length > 0 && (
                <>
                  <span className="text-[var(--text-tertiary)]">·</span>
                  <span className="text-[var(--text-secondary)]">Used in:</span>
                  {matchingProjects.map((p) => (
                    <a
                      key={p.slug}
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--text-main)] hover:border-[var(--accent)]"
                    >
                      <span>{p.title}</span>
                      <ExternalLink className="h-3 w-3 text-[var(--accent)]" strokeWidth={1.6} />
                    </a>
                  ))}
                </>
              )}
            </div>

            <div className="flex items-center gap-3 text-xs">
              <a href="#work" className="font-medium text-[var(--accent)] hover:underline">
                Filter in Projects ↑
              </a>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="text-[var(--text-secondary)] hover:text-[var(--text-main)]"
              >
                Clear
              </button>
            </div>
          </div>
        )}

        <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {SKILL_GROUPS.map((group) => {
            const list = SKILLS.filter((s) => s.group === group);
            if (list.length === 0) return null;
            return (
              <div
                key={group}
                className="grid grid-cols-1 gap-4 py-5 md:grid-cols-12 md:items-center"
              >
                <h3 className="text-sm font-semibold text-[var(--text-main)] md:col-span-3">
                  {group}
                </h3>
                <div className="flex flex-wrap gap-2 md:col-span-9">
                  {list.map((skill) => {
                    const active = selectedSkill === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setSelectedSkill(active ? null : skill.name)}
                        aria-pressed={active}
                        className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 text-sm transition-colors ${
                          active
                            ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                            : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-main)] hover:border-[var(--accent)]"
                        }`}
                      >
                        <span className="font-medium">{skill.name}</span>
                        <span
                          className={`text-xs ${
                            active ? "opacity-85" : "text-[var(--highlight-warm)]"
                          }`}
                        >
                          {skill.level}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="grid grid-cols-1 gap-4 py-5 md:grid-cols-12 md:items-center">
            <h3 className="text-sm font-semibold text-[var(--accent)] md:col-span-3">
              Currently exploring
            </h3>
            <div className="flex flex-wrap gap-2 md:col-span-9">
              {LEARNING_NOW.map((topic) => (
                <span
                  key={topic}
                  className="rounded-lg border border-[var(--border)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-medium text-[var(--accent)]"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
