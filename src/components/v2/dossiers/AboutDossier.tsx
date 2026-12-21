import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_SECTION, PORTFOLIO_PROFILE } from "@/data/portfolio";
import { PROFILE_IMAGE } from "@/data/projectImages";
import { BinderClipSvg } from "@/components/v2/ArchivalArtifacts";

export function AboutDossier() {
  return (
    <div className="space-y-12">
      {/* Asymmetric Editorial Spread: Narrative Left + Binder-Clipped Portrait Right */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="space-y-5 lg:col-span-7">
          <p className="font-sans text-xl font-semibold leading-[1.35] tracking-[-0.015em] text-obsidian sm:text-2xl">
            {ABOUT_SECTION.lead}
          </p>
          <div className="max-w-[65ch] space-y-4 text-base leading-[1.72] text-graphite">
            {ABOUT_SECTION.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Binder-Clipped Studio Portrait Plate */}
        <figure className="mx-auto w-full max-w-[340px] pt-4 lg:col-span-5 lg:mx-0 lg:ml-auto">
          <div className="group relative border border-obsidian/15 bg-warm p-3.5 shadow-dossier-sheet transition-transform duration-300 md:-rotate-[1deg] md:hover:rotate-0">
            {/* Geometric Steel Binder Clip */}
            <div className="pointer-events-none absolute -top-7 left-1/2 z-10 -translate-x-1/2">
              <BinderClipSvg className="h-12 w-10 drop-shadow-sm" />
            </div>

            <div className="relative aspect-[4/5] w-full overflow-hidden border border-obsidian/12 bg-sheet">
              <Image
                src={PROFILE_IMAGE}
                alt={PORTFOLIO_PROFILE.fullName}
                fill
                placeholder="blur"
                loading="eager"
                sizes="(max-width: 1024px) 340px, 320px"
                className="object-cover object-top"
              />
            </div>

            <figcaption className="mt-3 flex items-baseline justify-between gap-2 border-t border-obsidian/12 pt-2.5 font-mono text-[11px] text-graphite">
              <span className="font-medium text-obsidian">REF · KMP-2026</span>
              <span className="tabular-nums">
                {PORTFOLIO_PROFILE.education.period}
              </span>
            </figcaption>
          </div>
        </figure>
      </div>

      {/* Swiss Archival Biodata Ledger */}
      <div className="border-t border-obsidian/15 pt-8">
        <h2 className="font-display text-2xl font-bold tracking-[0.02em] text-obsidian uppercase">
          Biodata &amp; Profile Record
        </h2>

        <dl className="mt-5 divide-y divide-rule border-y border-rule">
          {ABOUT_SECTION.biodata.map((item) => (
            <div
              key={item.label}
              className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
            >
              <dt className="font-mono text-xs font-medium text-graphite sm:col-span-4">
                {item.label}
              </dt>
              <dd className="text-sm font-medium text-obsidian sm:col-span-8">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Direct Verification Links */}
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <a
            href={PORTFOLIO_PROFILE.links.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-crimson underline decoration-crimson/40 transition-colors hover:text-crimson-dark hover:decoration-crimson"
          >
            <span>Open CV &amp; Supporting Documents (Drive)</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PORTFOLIO_PROFILE.links.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-obsidian transition-colors hover:text-crimson"
          >
            <span>View LinkedIn</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PORTFOLIO_PROFILE.links.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-obsidian transition-colors hover:text-crimson"
          >
            <span>Inspect GitHub</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
