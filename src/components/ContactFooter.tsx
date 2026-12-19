"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section
        id="contact"
        className="border-t border-paper-hairline bg-paper py-20 text-paper-ink md:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left narrative invite */}
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-paper-ink sm:text-4xl">
                Contact
              </h2>
              <p className="mt-5 text-base leading-[1.7] text-paper-muted">
                Open to full-time opportunities in Data Analytics, Data Science,
                Data Engineering, and AI / Workflow Automation, as well as
                selected freelance web and dashboard projects.
              </p>
              <p className="mt-6 text-sm font-medium text-paper-ink">
                {PORTFOLIO_PROFILE.fullName}
              </p>
              <p className="mt-1 text-xs text-paper-muted">
                {PORTFOLIO_PROFILE.education.degree} ·{" "}
                {PORTFOLIO_PROFILE.education.institution}
              </p>
            </div>

            {/* Right crisp hairline direct channels */}
            <div className="lg:col-span-7">
              <ul className="divide-y divide-paper-hairline border-y border-paper-hairline">
                {/* WhatsApp */}
                <li className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
                  <span className="text-xs font-medium text-paper-muted">
                    WhatsApp
                  </span>
                  <a
                    href={PORTFOLIO_PROFILE.links.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-display text-lg font-medium text-paper-ink transition-colors hover:text-paper-signal tabular-nums"
                  >
                    <span>{PORTFOLIO_PROFILE.links.phoneDisplay}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>

                {/* Email with 1-click Copy + Mailto */}
                <li className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
                  <span className="text-xs font-medium text-paper-muted">
                    Email
                  </span>
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={`mailto:${PORTFOLIO_PROFILE.links.email}`}
                      className="font-display text-base font-medium text-paper-ink transition-colors hover:text-paper-signal sm:text-lg"
                    >
                      {PORTFOLIO_PROFILE.links.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 border border-paper-hairline bg-paper-card px-2.5 py-1 text-xs text-paper-muted transition-colors hover:border-paper-hairline-strong hover:text-paper-ink"
                    >
                      {copied ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-paper-signal"
                            aria-hidden="true"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </li>

                {/* LinkedIn */}
                <li className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
                  <span className="text-xs font-medium text-paper-muted">
                    LinkedIn
                  </span>
                  <a
                    href={PORTFOLIO_PROFILE.links.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-display text-lg font-medium text-paper-ink transition-colors hover:text-paper-signal"
                  >
                    <span>linkedin.com/in/agung-krishna</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>

                {/* GitHub */}
                <li className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
                  <span className="text-xs font-medium text-paper-muted">
                    GitHub
                  </span>
                  <a
                    href={PORTFOLIO_PROFILE.links.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-display text-lg font-medium text-paper-ink transition-colors hover:text-paper-signal"
                  >
                    <span>github.com/Krishna478010</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>

                {/* CV & Supporting Documents */}
                <li className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
                  <span className="text-xs font-medium text-paper-muted">
                    Documents
                  </span>
                  <a
                    href={PORTFOLIO_PROFILE.links.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-display text-lg font-medium text-paper-ink transition-colors hover:text-paper-signal"
                  >
                    <span>CV &amp; Supporting Documents (Google Drive)</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Calm minimal dark footer strip */}
      <footer className="border-t border-hairline bg-canvas text-ink-muted">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 py-8 text-xs sm:flex-row sm:items-center md:px-10">
          <p className="text-ink">{PORTFOLIO_PROFILE.fullName}</p>
          <div className="flex items-center gap-6">
            <span>{PORTFOLIO_PROFILE.education.institution}</span>
            <a
              href="#top"
              className="inline-flex items-center gap-1 text-ink-muted transition-colors hover:text-highlight"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
