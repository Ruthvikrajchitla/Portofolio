"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";

export function ResumeActions() {
  return (
    <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
      <Link
        href="/"
        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)]"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
        <span>Back to Portfolio</span>
      </Link>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-4 text-sm font-medium text-[var(--btn-primary-fg)] hover:opacity-90 transition-opacity"
        >
          <Printer className="h-4 w-4" strokeWidth={1.6} />
          <span>Save / Print PDF</span>
        </button>
      </div>
    </div>
  );
}
