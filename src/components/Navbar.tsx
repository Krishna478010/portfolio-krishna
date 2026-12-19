"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 md:px-10">
        <a
          href="#top"
          className="font-display text-sm font-semibold tracking-[-0.01em] text-highlight transition-colors hover:text-ink"
        >
          <span className="lg:hidden">Krishna Maha Putra</span>
          <span className="hidden lg:inline">{PORTFOLIO_PROFILE.fullName}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink-muted transition-colors hover:text-highlight"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PORTFOLIO_PROFILE.links.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 border-l border-hairline pl-6 text-sm font-medium text-highlight transition-colors hover:text-signal"
          >
            <span>CV</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hairline text-ink transition-colors hover:border-hairline-strong hover:text-highlight md:hidden"
        >
          {open ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-hairline bg-surface px-6 py-5 md:hidden"
        >
          <ul className="flex flex-col gap-3.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block text-sm text-ink-muted transition-colors hover:text-highlight"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="border-t border-hairline pt-3">
              <a
                href={PORTFOLIO_PROFILE.links.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-highlight"
              >
                <span>Open CV &amp; Supporting Docs</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
