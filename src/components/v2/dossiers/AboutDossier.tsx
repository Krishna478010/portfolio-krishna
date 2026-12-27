import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { PROFILE_IMAGE } from "@/data/projectImages";
import { BinderClipSvg } from "@/components/v2/ArchivalArtifacts";

const CONCISE_BIO_PARAGRAPHS = [
  "My name is Anak Agung Gede Bagus Krishna Maha Putra, a Management Information Systems graduate from President University (2023–2026). My work sits where data analytics meets practical automation and software engineering.",
  "Before entering digital banking, I worked close to real operations — training warehouse teams across five cities for HM Sampoerna & ASSA, building a real-time production dashboard with PT Kalbio Global Medika, and creating 3D Blender engine learning tools alongside a Power BI tracker at Toyota Motor Manufacturing Indonesia.",
  "At PT Superbank Indonesia, I first mapped personal data flows and RoPA records in the Data Protection Officer team before moving into Credit Risk Analytics, where I build daily, weekly, and monthly n8n, SQL, Python, and JavaScript automation workflows plus secured loan risk triggers. Outside banking, I also ship full-stack web apps as a freelancer, including an end-to-end business platform for Inko Ubud Wellness Spa.",
];

export function AboutDossier() {
  return (
    <div className="space-y-10">
      {/* Landscape Editorial Spread: Portrait Left + Concise 3-Paragraph Story Right */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Clean Clipped Studio Portrait (Zero caption / REF / year below photo) */}
        <div className="mx-auto w-full max-w-[300px] pt-3 lg:col-span-4 lg:mx-0">
          <div className="relative border border-[#8e6f54]/25 bg-[#f5ecd9] p-3 shadow-[0_6px_18px_rgba(48,26,14,0.10)]">
            <div className="pointer-events-none absolute -top-7 left-1/2 z-10 -translate-x-1/2">
              <BinderClipSvg className="h-11 w-9 drop-shadow-sm" />
            </div>
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-sheet">
              <Image
                src={PROFILE_IMAGE}
                alt={PORTFOLIO_PROFILE.fullName}
                fill
                placeholder="blur"
                loading="eager"
                sizes="(max-width: 1024px) 300px, 320px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Concise 3-Paragraph Narrative */}
        <div className="space-y-5 lg:col-span-8">
          <div>
            <h2 className="font-sans text-2xl font-semibold leading-snug tracking-[-0.015em] text-oxblood-ink sm:text-[1.7rem]">
              {PORTFOLIO_PROFILE.fullName}
            </h2>
            <p className="mt-1 text-sm font-medium text-burgundy">
              {PORTFOLIO_PROFILE.currentPositionLine}
            </p>
          </div>

          <div className="space-y-3.5 text-[15px] leading-[1.72] text-graphite">
            {CONCISE_BIO_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* Direct Profile Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm">
            <a
              href={PORTFOLIO_PROFILE.links.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-burgundy underline decoration-burgundy/40 transition-colors hover:text-burgundy-hover hover:decoration-burgundy"
            >
              <span>CV &amp; Supporting Documents</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO_PROFILE.links.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-oxblood-ink transition-colors hover:text-burgundy"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO_PROFILE.links.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-oxblood-ink transition-colors hover:text-burgundy"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Landscape 3-Column Horizontal Summary Strip */}
      <div className="grid grid-cols-1 gap-4 border-t border-[#8e6f54]/20 pt-8 md:grid-cols-3">
        <div className="rounded-[4px] border border-[#8e6f54]/20 bg-[#f7f1e6]/65 p-5">
          <p className="text-xs font-medium text-burgundy">Education</p>
          <p className="mt-1.5 text-sm font-semibold text-oxblood-ink">
            {PORTFOLIO_PROFILE.education.institution}
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-graphite">
            {PORTFOLIO_PROFILE.education.degree} (
            {PORTFOLIO_PROFILE.education.period})
          </p>
        </div>

        <div className="rounded-[4px] border border-[#8e6f54]/20 bg-[#f7f1e6]/65 p-5">
          <p className="text-xs font-medium text-burgundy">Focus Areas</p>
          <p className="mt-1.5 text-sm font-semibold text-oxblood-ink">
            Data &amp; AI Automation
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-graphite">
            {PORTFOLIO_PROFILE.interestsLine}
          </p>
        </div>

        <div className="rounded-[4px] border border-[#8e6f54]/20 bg-[#f7f1e6]/65 p-5">
          <p className="text-xs font-medium text-burgundy">Availability</p>
          <p className="mt-1.5 text-sm font-semibold text-oxblood-ink">
            Open for Opportunities
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-graphite">
            Full-time Data / Automation roles and selected freelance web
            projects.
          </p>
        </div>
      </div>
    </div>
  );
}
