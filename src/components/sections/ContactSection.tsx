"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, Send } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";
import { Reveal } from "@/components/effects/Reveal";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (honeypot.trim().length > 0) {
      setSubmitted(true);
      return;
    }
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please share a brief note (at least 10 characters).");
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="contact" className="border-t border-[var(--border)] py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1080px] grid-cols-1 gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-5">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[var(--text-main)] sm:text-4xl">
              Let’s connect.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Open to internships, product collaborations, and learning opportunities. Typical
              response within {PROFILE.replyTime}.
            </p>
          </Reveal>

          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[var(--status-ok)]" strokeWidth={1.6} />
                  <span>Copied {PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.6} />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm text-[var(--text-secondary)]">
              {!PROFILE.githubUrl.includes("[your-") && (
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--text-main)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              )}
              {!PROFILE.linkedinUrl.includes("[your-") && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--text-main)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              )}
              <Link href="/resume" className="hover:text-[var(--text-main)]">
                Résumé
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-4 py-4">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-[var(--status-ok)]">
                  <Check className="h-4 w-4" strokeWidth={1.6} />
                  <span>Message validated</span>
                </p>
                <h3 className="font-display text-xl font-semibold text-[var(--text-main)]">
                  Thank you, {name || "there"}.
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  Client-side validation succeeded. Connect Formspree or Resend in production to
                  deliver messages to your inbox.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-[var(--border)] px-4 text-sm font-medium text-[var(--text-main)]"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--text-secondary)]">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="min-h-[42px] w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm text-[var(--text-main)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--border-strong)] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[var(--text-secondary)]">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="min-h-[42px] w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm text-[var(--text-main)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--border-strong)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-msg" className="block text-xs font-medium text-[var(--text-secondary)]">
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about an internship, project, or collaboration..."
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5 text-sm text-[var(--text-main)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--border-strong)] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-red-600 dark:text-red-400">
                    {error}
                  </p>
                )}

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 text-sm font-medium text-[var(--btn-primary-fg)] hover:opacity-90 transition-opacity"
                  >
                    <Send className="h-4 w-4" strokeWidth={1.6} />
                    <span>Send message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
