import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { ArchivalSealSvg } from "@/components/v2/ArchivalArtifacts";
import { CopyEmailButton } from "@/components/v2/dossiers/CopyEmailButton";

export function ContactDossier() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
      {/* Left Column: Direct Availability Statement & Primary Actions */}
      <div className="space-y-6 lg:col-span-5">
        <p className="font-sans text-xl font-semibold leading-[1.35] text-obsidian sm:text-2xl">
          Open to full-time Data, Analytics, and AI / Workflow Automation roles
          — plus selected freelance builds.
        </p>

        <p className="text-sm leading-[1.7] text-graphite">
          If you are hiring for Data Analyst, Data Engineering, Credit Risk
          Analytics, or n8n/SQL automation teams — or want to discuss a custom
          web or BI dashboard project — reach out directly via WhatsApp or
          email.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={`mailto:${PORTFOLIO_PROFILE.links.email}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] bg-crimson px-5 py-2.5 text-sm font-medium text-sheet transition-colors hover:bg-crimson-dark active:scale-[0.98]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email Krishna</span>
          </a>

          <CopyEmailButton email={PORTFOLIO_PROFILE.links.email} />
        </div>

        <div className="border-t border-rule pt-5 text-xs leading-relaxed text-graphite">
          <p className="font-semibold text-obsidian">
            {PORTFOLIO_PROFILE.fullName}
          </p>
          <p className="mt-0.5">
            {PORTFOLIO_PROFILE.education.degree} ·{" "}
            {PORTFOLIO_PROFILE.education.institution} (
            {PORTFOLIO_PROFILE.education.period})
          </p>
        </div>
      </div>

      {/* Right Column: Heavy Obsidian Letterpress Calling Card */}
      <div className="lg:col-span-7">
        <div className="relative rounded-[8px] border border-obsidian bg-obsidian p-6 text-sheet shadow-archival-box sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-sheet/15 pb-5">
            <div>
              <p className="font-mono text-[11px] tracking-[0.1em] text-manila uppercase">
                Direct Dispatch Card
              </p>
              <h2 className="mt-1.5 font-sans text-lg font-semibold text-sheet sm:text-xl">
                {PORTFOLIO_PROFILE.fullName}
              </h2>
              <p className="mt-1 text-xs text-archival-grey">
                {PORTFOLIO_PROFILE.roleLine}
              </p>
            </div>
            <ArchivalSealSvg className="h-14 w-14 shrink-0 text-crimson" />
          </div>

          <ul className="mt-2 divide-y divide-sheet/12">
            {/* WhatsApp */}
            <li>
              <a
                href={PORTFOLIO_PROFILE.links.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-on-dark group flex min-h-[52px] flex-col justify-between gap-1 py-3.5 transition-colors hover:text-manila sm:flex-row sm:items-center"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs text-archival-grey">
                  <MessageCircle
                    className="h-3.5 w-3.5 text-manila"
                    aria-hidden="true"
                  />
                  <span>WHATSAPP</span>
                </span>
                <span className="inline-flex items-center gap-2 font-sans text-base font-medium text-sheet group-hover:text-manila tabular-nums">
                  <span>{PORTFOLIO_PROFILE.links.phoneDisplay}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </li>

            {/* Email */}
            <li>
              <a
                href={`mailto:${PORTFOLIO_PROFILE.links.email}`}
                className="focus-on-dark group flex min-h-[52px] flex-col justify-between gap-1 py-3.5 transition-colors hover:text-manila sm:flex-row sm:items-center"
              >
                <span className="font-mono text-xs text-archival-grey">
                  EMAIL
                </span>
                <span className="inline-flex items-center gap-2 break-all font-sans text-sm font-medium text-sheet group-hover:text-manila sm:text-base">
                  <span>{PORTFOLIO_PROFILE.links.email}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </span>
              </a>
            </li>

            {/* LinkedIn */}
            <li>
              <a
                href={PORTFOLIO_PROFILE.links.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-on-dark group flex min-h-[52px] flex-col justify-between gap-1 py-3.5 transition-colors hover:text-manila sm:flex-row sm:items-center"
              >
                <span className="font-mono text-xs text-archival-grey">
                  LINKEDIN
                </span>
                <span className="inline-flex items-center gap-2 font-sans text-base font-medium text-sheet group-hover:text-manila">
                  <span>linkedin.com/in/agung-krishna</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </li>

            {/* GitHub */}
            <li>
              <a
                href={PORTFOLIO_PROFILE.links.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-on-dark group flex min-h-[52px] flex-col justify-between gap-1 py-3.5 transition-colors hover:text-manila sm:flex-row sm:items-center"
              >
                <span className="font-mono text-xs text-archival-grey">
                  GITHUB
                </span>
                <span className="inline-flex items-center gap-2 font-sans text-base font-medium text-sheet group-hover:text-manila">
                  <span>github.com/Krishna478010</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </li>

            {/* CV & Supporting Documents */}
            <li>
              <a
                href={PORTFOLIO_PROFILE.links.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-on-dark group flex min-h-[52px] flex-col justify-between gap-1 py-3.5 transition-colors hover:text-manila sm:flex-row sm:items-center"
              >
                <span className="font-mono text-xs text-archival-grey">
                  DOCUMENTS
                </span>
                <span className="inline-flex items-center gap-2 font-sans text-base font-medium text-sheet group-hover:text-manila">
                  <span>CV &amp; Supporting Docs (Google Drive)</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
