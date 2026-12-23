import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";

export function HeroSection() {
  return (
    <section className="pt-16 pb-20 lg:pt-24 lg:pb-24">
      <div className="mx-auto grid max-w-[1080px] grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:items-center">
        {/* Left: Editorial introduction */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1 text-xs font-medium text-[var(--accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span>{PROFILE.eyebrow}</span>
          </div>

          <h1 className="font-display text-[36px] font-bold leading-[1.08] text-[var(--text-main)] sm:text-[48px] lg:text-[52px]">
            {PROFILE.headline}
          </h1>

          <p className="max-w-[540px] text-[16px] leading-[1.65] text-[var(--text-secondary)] sm:text-[17px]">
            {PROFILE.subline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#work"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 text-sm font-medium text-[var(--btn-primary-fg)] hover:opacity-90 transition-opacity"
            >
              <span>View Shipped Work</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </a>

            <Link
              href="/resume"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-sm font-medium text-[var(--text-main)] hover:border-[var(--accent)] transition-colors"
            >
              <span>Read Résumé</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.6} />
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-[var(--text-secondary)]">
            {!PROFILE.githubUrl.includes("[your-") && (
              <>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 hover:text-[var(--text-main)] transition-colors"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <span className="text-[var(--border-strong)]">/</span>
              </>
            )}
            {!PROFILE.linkedinUrl.includes("[your-") && (
              <>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 hover:text-[var(--text-main)] transition-colors"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <span className="text-[var(--border-strong)]">/</span>
              </>
            )}
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-[var(--text-main)] hover:text-[var(--accent)] transition-colors"
            >
              <Mail className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.6} />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>

        {/* Right: Deep Pine-Charcoal At-a-Glance Dossier Card */}
        <div className="lg:col-span-5">
          <div className="rounded-[16px] border border-[var(--dossier-border)] bg-[var(--dossier-bg)] p-6 text-[var(--dossier-fg)] shadow-lg divide-y divide-[var(--dossier-border)]">
            <div className="pb-4 flex items-center justify-between gap-2">
              <span className="font-mono-tabular text-xs uppercase tracking-wider text-[var(--dossier-muted)]">
                Profile Summary
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Active Builder
              </span>
            </div>

            <div className="py-3.5 space-y-1">
              <p className="text-xs text-[var(--dossier-muted)]">Status</p>
              <p className="text-sm font-medium">{PROFILE.dossier.status}</p>
            </div>

            <div className="py-3.5 space-y-1">
              <p className="text-xs text-[var(--dossier-muted)]">Shipped Across</p>
              <p className="text-sm">{PROFILE.dossier.focus}</p>
            </div>

            <div className="py-3.5 space-y-1">
              <p className="text-xs text-[var(--dossier-muted)]">Approach</p>
              <p className="text-sm text-[var(--dossier-muted)]">{PROFILE.dossier.workflow}</p>
            </div>

            <div className="pt-3.5 flex items-center justify-between text-xs text-[var(--dossier-muted)]">
              <span>Campus</span>
              <span className="font-medium text-[var(--dossier-fg)]">
                {PROFILE.dossier.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
