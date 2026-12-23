import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="max-w-md w-full space-y-4 text-center">
        <p className="font-mono-tabular text-xs text-[var(--text-tertiary)]">404</p>
        <h1 className="font-display text-3xl font-semibold text-[var(--text-main)]">
          Page not found
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          The page you requested doesn’t exist or may have moved.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 text-sm font-medium text-[var(--btn-primary-fg)]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
