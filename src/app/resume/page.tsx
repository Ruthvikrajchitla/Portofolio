import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { SKILLS, SKILL_GROUPS } from "@/data/skills";
import { JOURNEY } from "@/data/journey";
import { ACHIEVEMENTS } from "@/data/achievements";
import { ResumeActions } from "@/components/resume/ResumeActions";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: `Résumé — ${PROFILE.name}`,
  description: "Web résumé and printable PDF view.",
};

export default function ResumePage() {
  return (
    <div className="flex flex-1 flex-col">
      <main className="mx-auto w-full max-w-[820px] flex-1 px-6 pt-12 pb-20">
        <ResumeActions />

        <div className="rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10 space-y-8">
          <header className="border-b border-[var(--border)] pb-6 space-y-2">
            <p className="text-xs font-medium text-[var(--text-tertiary)]">{PROFILE.eyebrow}</p>
            <h1 className="font-display text-3xl font-bold text-[var(--text-main)] sm:text-4xl">
              {PROFILE.name}
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">{PROFILE.subline}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 font-mono-tabular text-xs text-[var(--text-secondary)]">
              <span>{PROFILE.email}</span>
              {!PROFILE.githubUrl.includes("[your-") && (
                <>
                  <span>·</span>
                  <span>{PROFILE.githubUrl}</span>
                </>
              )}
              {!PROFILE.linkedinUrl.includes("[your-") && (
                <>
                  <span>·</span>
                  <span>{PROFILE.linkedinUrl}</span>
                </>
              )}
            </div>
          </header>

          <section className="space-y-2">
            <h2 className="text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
              Summary
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {PROFILE.about.lead} {PROFILE.about.body}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
              Education & Experience
            </h2>
            <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {JOURNEY.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-1 py-3 sm:flex-row"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text-main)]">{item.title}</h3>
                    <p className="text-xs text-[var(--text-secondary)]">{item.description}</p>
                  </div>
                  <span className="shrink-0 font-mono-tabular text-xs text-[var(--text-tertiary)]">
                    {item.date}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
              Selected Projects
            </h2>
            <div className="space-y-4">
              {PROJECTS.map((project) => (
                <div key={project.slug} className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-semibold text-[var(--text-main)] hover:text-[var(--accent)]"
                    >
                      {project.title}
                    </a>
                    <span className="font-mono-tabular text-xs text-[var(--text-tertiary)]">
                      {project.status} · {project.theme}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">{project.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
              Technical Stack
            </h2>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
              {SKILL_GROUPS.map((group) => {
                const list = SKILLS.filter((s) => s.group === group);
                if (list.length === 0) return null;
                return (
                  <div key={group}>
                    <span className="font-medium text-[var(--text-main)]">{group}: </span>
                    <span className="text-[var(--text-secondary)]">
                      {list.map((s) => `${s.name} (${s.level})`).join(", ")}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
              Credentials
            </h2>
            <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
              {ACHIEVEMENTS.map((a) => (
                <li key={a.id}>
                  <strong className="font-medium text-[var(--text-main)]">{a.title}</strong> —{" "}
                  {a.issuer} ({a.date})
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
