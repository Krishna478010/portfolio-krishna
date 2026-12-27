import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { PROFILE_IMAGE } from "@/data/projectImages";
import { BinderClipSvg } from "@/components/v2/ArchivalArtifacts";

const HUMAN_BIO_PARAGRAPHS = [
  "I am Anak Agung Gede Bagus Krishna Maha Putra, a Management Information Systems graduate from President University (2023–2026). I focus on data analytics, workflow automation, and building practical software tools that cut down repetitive manual work.",
  "Before joining digital banking, I worked on operational and manufacturing projects. I trained Distribution Assistants on Warehouse Management Systems across five cities for HM Sampoerna and ASSA, built a live operations dashboard with PT Kalbio Global Medika, and created 3D Blender engine learning modules alongside a Power BI training dashboard at Toyota Motor Manufacturing Indonesia.",
  "At PT Superbank Indonesia, I started in the Data Protection Officer team mapping personal data flows and checking RoPA records across business units. I later moved into Credit Risk Analytics, where I build daily, weekly, and monthly workflows with n8n, SQL, Python, and JavaScript, along with SQL triggers for the secured loan product. Outside my internship, I also take on freelance full-stack web projects, including a business management system for Inko Ubud Wellness Spa.",
];

export function AboutDossier() {
  return (
    <div className="space-y-10">
      {/* Landscape Editorial Spread: Portrait Left + Concise 3-Paragraph Story Right */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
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

        <div className="space-y-5 lg:col-span-8">
          <div>
            <h2 className="font-sans text-2xl font-semibold leading-snug tracking-[-0.015em] text-oxblood-ink sm:text-[1.7rem]">
              {PORTFOLIO_PROFILE.fullName}
            </h2>
            <p className="mt-1 text-sm font-medium text-burgundy">
              {PORTFOLIO_PROFILE.currentPositionLine}
            </p>
          </div>

          <div className="space-y-3.5 text-justify text-[15px] leading-[1.72] text-graphite">
            {HUMAN_BIO_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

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
        <div className="rounded-[6px] border border-[#8e6f54]/20 bg-[#f7f1e6]/65 p-5">
          <p className="text-xs font-medium text-burgundy">Education</p>
          <p className="mt-1.5 text-sm font-semibold text-oxblood-ink">
            {PORTFOLIO_PROFILE.education.institution}
          </p>
          <p className="mt-1 text-justify text-xs leading-relaxed text-graphite">
            {PORTFOLIO_PROFILE.education.degree} (
            {PORTFOLIO_PROFILE.education.period})
          </p>
        </div>

        <div className="rounded-[6px] border border-[#8e6f54]/20 bg-[#f7f1e6]/65 p-5">
          <p className="text-xs font-medium text-burgundy">Focus Areas</p>
          <p className="mt-1.5 text-sm font-semibold text-oxblood-ink">
            Data &amp; AI Automation
          </p>
          <p className="mt-1 text-justify text-xs leading-relaxed text-graphite">
            {PORTFOLIO_PROFILE.interestsLine}
          </p>
        </div>

        <div className="rounded-[6px] border border-[#8e6f54]/20 bg-[#f7f1e6]/65 p-5">
          <p className="text-xs font-medium text-burgundy">Availability</p>
          <p className="mt-1.5 text-sm font-semibold text-oxblood-ink">
            Open for Opportunities
          </p>
          <p className="mt-1 text-justify text-xs leading-relaxed text-graphite">
            Full-time Data and Automation roles, plus selected freelance web
            projects.
          </p>
        </div>
      </div>
    </div>
  );
}
