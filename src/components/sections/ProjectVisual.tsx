import React from "react";
import { ProjectItem } from "@/types/portfolio";

export function ProjectVisual({ kind }: { kind: ProjectItem["visualKind"] }) {
  if (kind === "polytechnic") {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-5">
        <div className="grid h-full grid-cols-12 items-center gap-4">
          {/* Android phone frame */}
          <div className="col-span-5 h-full rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-3 flex flex-col justify-between shadow-sm">
            <div className="flex items-center justify-between text-[9px] text-[var(--text-tertiary)]">
              <span className="font-semibold text-[var(--text-main)]">Polytechnic</span>
              <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[8px] font-medium text-[var(--accent)]">
                Firebase
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="rounded-md bg-[var(--surface-muted)] p-2">
                <p className="text-[8px] text-[var(--text-tertiary)]">Attendance</p>
                <p className="font-mono-tabular text-xs font-semibold text-[var(--accent)]">
                  92.4%
                </p>
              </div>
              <div className="rounded-md bg-[var(--surface-muted)] p-2">
                <p className="text-[8px] text-[var(--text-tertiary)]">Project & Marks</p>
                <p className="text-[10px] font-medium text-[var(--text-main)]">Synced Live</p>
              </div>
            </div>
            <div className="rounded bg-[var(--btn-primary-bg)] py-1 text-center text-[8px] font-medium text-[var(--btn-primary-fg)]">
              Student View
            </div>
          </div>

          {/* Admin / Firebase summary */}
          <div className="col-span-7 h-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 flex flex-col justify-between shadow-sm">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 text-[10px]">
              <span className="font-medium text-[var(--text-main)]">College Records</span>
              <span className="text-[var(--accent)] font-medium">Play Store</span>
            </div>
            <div className="space-y-1.5 text-[10px]">
              <div className="flex justify-between rounded bg-[var(--surface-muted)] px-2.5 py-1.5">
                <span className="text-[var(--text-secondary)]">Assign Attendance</span>
                <span className="font-mono-tabular text-[var(--text-main)]">Admin</span>
              </div>
              <div className="flex justify-between rounded bg-[var(--surface-muted)] px-2.5 py-1.5">
                <span className="text-[var(--text-secondary)]">Subject & Project Marks</span>
                <span className="font-mono-tabular text-[var(--text-main)]">Live DB</span>
              </div>
            </div>
            <p className="text-[9px] text-[var(--text-tertiary)]">
              com.ruthvikraj.polytechnicmanager
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "heavenonearth") {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[#F4F1EA] p-5 text-[#18181B]">
        <div className="flex h-full flex-col justify-between rounded-lg border border-[#E2DDD2] bg-[#FFFDF9] p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#EFECE4] pb-2 text-[10px] text-[#71717A]">
            <span className="font-display font-semibold text-[#18181B]">Heaven On Earth</span>
            <span className="font-mono-tabular text-[9px] text-[#0F766E]">
              heavenonearth.org.in
            </span>
          </div>
          <div className="space-y-1.5 py-2">
            <p className="text-[9px] uppercase tracking-[0.16em] text-[#0F766E]">
              Worship Band · Official Site
            </p>
            <p className="font-display text-lg font-semibold leading-tight text-[#18181B]">
              Sound, worship & community live on custom domain.
            </p>
          </div>
          <div className="flex items-center justify-between border-t border-[#EFECE4] pt-2 text-[9px] text-[#52525B]">
            <span>Architected & Deployed</span>
            <span className="font-medium text-[#18181B]">Handed over to band</span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "docsai") {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-5">
        <div className="relative flex h-full flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 text-[10px]">
            <span className="font-medium text-[var(--text-main)]">
              ChatGPT · Claude · Gemini
            </span>
            <span className="font-mono-tabular text-[9px] text-[var(--accent)]">
              Web Extension
            </span>
          </div>

          <div className="space-y-2 py-2">
            <div className="w-4/5 rounded-lg bg-[var(--surface-muted)] px-3 py-1.5 text-[10px] text-[var(--text-secondary)]">
              Formatted AI thread preserved cleanly...
            </div>
            <div className="ml-auto w-3/4 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-[10px] text-[var(--text-main)]">
              Code blocks, tables & visual hierarchy intact
            </div>
          </div>

          {/* Floating export button */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-[9px] text-[var(--text-tertiary)]">PDF & Docs Export</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-3 py-1 text-[9px] font-semibold text-white shadow-sm">
              Export PDF / Docs
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "humynex") {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[#EAE6DF] p-5 text-[#1C1917]">
        <div className="flex h-full flex-col justify-between rounded-lg border border-[#DBD5CA] bg-[#FAF8F5] p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#EAE5DC] pb-2 text-[10px]">
            <span className="font-display font-semibold tracking-tight text-[#1C1917]">
              HUMYNEX STUDIO
            </span>
            <span className="text-[9px] text-[#78716C]">Interiors & Spaces</span>
          </div>
          <div className="grid grid-cols-12 items-center gap-3 py-1">
            <div className="col-span-7 space-y-1">
              <p className="font-display text-base font-semibold leading-tight text-[#1C1917]">
                Thoughtful interior architecture.
              </p>
              <p className="text-[10px] text-[#57534E]">
                Live showcase built & hosted for an interior design studio.
              </p>
            </div>
            <div className="col-span-5 aspect-[4/3] rounded bg-gradient-to-br from-[#D6CFC2] via-[#C2B7A3] to-[#9C8E78] p-2 flex items-end">
              <span className="rounded bg-[#FAF8F5]/90 px-1.5 py-0.5 text-[8px] font-medium text-[#1C1917]">
                Studio Live
              </span>
            </div>
          </div>
          <div className="border-t border-[#EAE5DC] pt-2 text-[9px] text-[#78716C]">
            Deployed on live domain
          </div>
        </div>
      </div>
    );
  }

  // hanoi
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-5">
      <div className="flex h-full flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 text-[10px]">
          <span className="font-medium text-[var(--text-main)]">Tower of Hanoi</span>
          <span className="text-[9px] font-medium text-[var(--accent)]">Android Game</span>
        </div>

        {/* Minimal 3-peg Tower of Hanoi visual */}
        <div className="grid grid-cols-3 items-end gap-3 px-4 py-3">
          <div className="flex flex-col items-center gap-1">
            <div className="h-2.5 w-8 rounded-sm bg-[var(--accent)]" />
            <div className="h-2.5 w-12 rounded-sm bg-[var(--accent)]/80" />
            <div className="h-2.5 w-16 rounded-sm bg-[var(--btn-primary-bg)]" />
            <div className="h-1 w-full rounded bg-[var(--border-strong)]" />
          </div>
          <div className="flex flex-col items-center">
            <div className="h-10 w-1 rounded-t bg-[var(--border-strong)]" />
            <div className="h-1 w-full rounded bg-[var(--border-strong)]" />
          </div>
          <div className="flex flex-col items-center">
            <div className="h-10 w-1 rounded-t bg-[var(--border-strong)]" />
            <div className="h-1 w-full rounded bg-[var(--border-strong)]" />
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] text-[var(--text-tertiary)]">
          <span>Android Studio · Simple UI</span>
          <span>com.Ruthvik.towerofhanoi</span>
        </div>
      </div>
    </div>
  );
}
