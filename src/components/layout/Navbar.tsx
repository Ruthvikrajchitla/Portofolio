"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useTheme } from "@/components/providers/ThemeProvider";

const LINKS = [
  { id: "work", label: "Work", href: "/#work" },
  { id: "about", label: "About", href: "/#about" },
  { id: "stack", label: "Stack", href: "/#stack" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    const elements = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const currentSection = pathname === "/" ? activeSection : "";

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-[1080px] items-center justify-between px-6"
      >
        <div className="flex items-center gap-3">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="font-display text-[15px] font-semibold text-[var(--text-main)] hover:opacity-75 transition-opacity"
          >
            {PROFILE.name}
          </Link>
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs text-[var(--text-secondary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-ok)]" />
            IIIT Sri City
          </span>
        </div>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-1">
          {LINKS.map((link) => {
            const active = currentSection === link.id;
            return (
              <Link
                key={link.id}
                href={link.href}
                className={`inline-flex min-h-[38px] items-center rounded-lg px-3 text-sm transition-colors ${
                  active
                    ? "bg-[var(--surface-muted)] font-medium text-[var(--text-main)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-main)] transition-colors"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" strokeWidth={1.6} />
            ) : (
              <Sun className="h-4 w-4" strokeWidth={1.6} />
            )}
          </button>

          <Link
            href="/resume"
            className="hidden sm:inline-flex h-10 items-center rounded-lg bg-[var(--btn-primary-bg)] px-4 text-sm font-medium text-[var(--btn-primary-fg)] hover:opacity-90 transition-opacity"
          >
            Résumé
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-main)]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.6} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--bg)] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-lg px-2 text-base font-medium text-[var(--text-main)] hover:bg-[var(--surface-muted)]"
              >
                <span>{link.label}</span>
              </Link>
            ))}
            <Link
              href="/resume"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--btn-primary-bg)] px-4 text-sm font-medium text-[var(--btn-primary-fg)]"
            >
              View Résumé
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
