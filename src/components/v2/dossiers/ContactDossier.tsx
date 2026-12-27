import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { CopyEmailButton } from "@/components/v2/dossiers/CopyEmailButton";

export function ContactDossier() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
      {/* Left: Simple Warm Thank You Note */}
      <div className="space-y-5 lg:col-span-5">
        <h2 className="font-sans text-2xl font-semibold leading-snug text-oxblood-ink sm:text-3xl">
          Thank you for visiting my portfolio.
        </h2>
        <p className="text-justify text-[15px] leading-[1.7] text-graphite">
          If you would like to discuss opportunities in Data Analytics, Data
          Science, Data Engineering, AI and Workflow Automation, or a freelance
          project, feel free to reach out through any of the channels here.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={`mailto:${PORTFOLIO_PROFILE.links.email}`}
            className="focus-on-cream inline-flex min-h-[42px] items-center gap-2 rounded-[4px] bg-gradient-to-b from-[#872622] to-[#711d1a] px-5 py-2 text-sm font-medium text-linen shadow-[inset_0_1px_0_rgba(255,232,222,0.32),0_1.5px_0_#440e0d] transition-all hover:from-[#922a26] hover:to-[#79201d]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Send Email</span>
          </a>
          <CopyEmailButton email={PORTFOLIO_PROFILE.links.email} />
        </div>
      </div>

      {/* Right: Clean Landscape Contact Information Grid (Zero Stamp, Zero Clutter) */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
        <a
          href={PORTFOLIO_PROFILE.links.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-on-cream group flex flex-col justify-between rounded-[4px] border border-[#8e6f54]/25 bg-[#f7f1e6]/70 p-5 transition-colors hover:border-burgundy"
        >
          <div className="flex items-center justify-between text-xs font-medium text-burgundy">
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </div>
          <p className="mt-3 font-sans text-base font-semibold text-oxblood-ink tabular-nums">
            {PORTFOLIO_PROFILE.links.phoneDisplay}
          </p>
        </a>

        <a
          href={`mailto:${PORTFOLIO_PROFILE.links.email}`}
          className="focus-on-cream group flex flex-col justify-between rounded-[4px] border border-[#8e6f54]/25 bg-[#f7f1e6]/70 p-5 transition-colors hover:border-burgundy"
        >
          <div className="flex items-center justify-between text-xs font-medium text-burgundy">
            <span>Email</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </div>
          <p className="mt-3 break-all font-sans text-sm font-semibold text-oxblood-ink">
            {PORTFOLIO_PROFILE.links.email}
          </p>
        </a>

        <a
          href={PORTFOLIO_PROFILE.links.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-on-cream group flex flex-col justify-between rounded-[4px] border border-[#8e6f54]/25 bg-[#f7f1e6]/70 p-5 transition-colors hover:border-burgundy"
        >
          <div className="flex items-center justify-between text-xs font-medium text-burgundy">
            <span>LinkedIn</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </div>
          <p className="mt-3 font-sans text-sm font-semibold text-oxblood-ink">
            linkedin.com/in/agung-krishna
          </p>
        </a>

        <a
          href={PORTFOLIO_PROFILE.links.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-on-cream group flex flex-col justify-between rounded-[4px] border border-[#8e6f54]/25 bg-[#f7f1e6]/70 p-5 transition-colors hover:border-burgundy"
        >
          <div className="flex items-center justify-between text-xs font-medium text-burgundy">
            <span>GitHub</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </div>
          <p className="mt-3 font-sans text-sm font-semibold text-oxblood-ink">
            github.com/Krishna478010
          </p>
        </a>

        <a
          href={PORTFOLIO_PROFILE.links.driveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-on-cream group flex items-center justify-between rounded-[4px] border border-[#8e6f54]/25 bg-[#f7f1e6]/70 p-5 transition-colors hover:border-burgundy sm:col-span-2"
        >
          <div>
            <p className="text-xs font-medium text-burgundy">Documents</p>
            <p className="mt-1 font-sans text-sm font-semibold text-oxblood-ink">
              CV &amp; Supporting Documents (Google Drive)
            </p>
          </div>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-burgundy transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </div>
  );
}
