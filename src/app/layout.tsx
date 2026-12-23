import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { FilterProvider } from "@/components/providers/FilterProvider";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Ch. Ruthvik Raj — Portfolio | IIIT Sri City",
  description:
    "Portfolio of Ch. Ruthvik Raj, B.Tech 2nd Year student at IIIT Sri City building Android apps, live client websites, and browser extensions with AI-assisted development.",
  openGraph: {
    title: "Ch. Ruthvik Raj — Portfolio",
    description:
      "B.Tech 2nd Year at IIIT Sri City. Building real products across Android, web, and browser extensions with AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className="h-full antialiased">
      <body className="min-h-full flex flex-col selection:bg-[var(--accent)] selection:text-white">
        <ThemeProvider>
          <FilterProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--btn-primary-bg)] focus:text-[var(--btn-primary-fg)] focus:text-sm focus:font-medium"
            >
              Skip to content
            </a>
            <Navbar />
            <div id="main-content" className="flex-1 flex flex-col">
              {children}
            </div>
          </FilterProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
