import React from "react";
import { PROFILE } from "@/data/profile";
import { Reveal } from "@/components/effects/Reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-[var(--border)] bg-[var(--section-alt)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1080px] px-6">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left column: Identity & narrative */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                  About
                </p>
                <h2 className="font-display text-3xl font-semibold leading-tight text-[var(--text-main)] sm:text-4xl">
                  Active 2nd-year CSE learner building end-to-end with AI.
                </h2>
              </div>

              <p className="text-[16px] leading-[1.65] font-medium text-[var(--text-main)]">
                {PROFILE.about.lead}
              </p>

              <p className="text-sm leading-[1.7] text-[var(--text-secondary)]">
                {PROFILE.about.body}
              </p>

              <div className="pt-2 space-y-2">
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                  Exploring outside coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.about.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--text-secondary)]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column: 3 structured principle cards */}
            <div className="lg:col-span-7 space-y-4">
              {PROFILE.about.principles.map((item) => (
                <div
                  key={item.step}
                  className="editorial-card grid grid-cols-1 gap-3 p-6 sm:grid-cols-12 sm:items-start"
                >
                  <span className="font-mono-tabular text-sm font-semibold text-[var(--accent)] sm:col-span-2">
                    {item.step}
                  </span>
                  <div className="sm:col-span-10 space-y-1.5">
                    <h3 className="font-display text-lg font-semibold text-[var(--text-main)]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
