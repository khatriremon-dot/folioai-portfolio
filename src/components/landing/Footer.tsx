"use client";

import { useAppStore } from "@/lib/store";

export default function Footer() {
  const setView = useAppStore((s) => s.setView);

  return (
    <footer className="border-t bg-gray-50/50 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setView("landing")}
              className="flex items-center gap-2 text-lg font-bold text-foreground"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xs font-bold">
                F
              </span>
              FolioAI
            </button>
            <span className="text-sm text-muted-foreground">
              &copy; 2026 All rights reserved.
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <button className="hover:text-foreground transition-colors">
              Privacy
            </button>
            <button className="hover:text-foreground transition-colors">
              Terms
            </button>
            <button className="hover:text-foreground transition-colors">
              Contact
            </button>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
