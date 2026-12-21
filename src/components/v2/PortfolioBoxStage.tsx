"use client";

import { useState, type RefObject } from "react";
import Image from "next/image";
import { m, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { FOLDERS, type FolderId } from "@/data/folders";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { PROFILE_IMAGE } from "@/data/projectImages";
import { ArchivalSealSvg, BinderClipSvg } from "@/components/v2/ArchivalArtifacts";

interface PortfolioBoxStageProps {
  onOpenFolder: (folderId: FolderId) => void;
  onOpenFullDossier: () => void;
  folderButtonRefs: RefObject<Partial<Record<FolderId, HTMLButtonElement | null>>>;
}

export function PortfolioBoxStage({
  onOpenFolder,
  onOpenFullDossier,
  folderButtonRefs,
}: PortfolioBoxStageProps) {
  const [hoveredId, setHoveredId] = useState<FolderId | null>(null);
  const reducedMotion = useReducedMotion();

  const springConfig = reducedMotion
    ? { duration: 0.15 }
    : { type: "spring" as const, duration: 0.36, bounce: 0 };

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-56px)] w-full max-w-5xl flex-col items-center justify-center px-4 py-8 sm:px-6 md:py-12">
      {/* ================================================================
          DESKTOP & TABLET: Physical Archival Filing Box + 5 Staggered Tabs
         ================================================================ */}
      <div className="hidden w-full max-w-[900px] md:block">
        {/* Back box cavity holding the 5 physical folder ears */}
        <div className="relative mx-4 rounded-t-[14px] bg-cavity px-4 pt-14 pb-12 shadow-[inset_0_14px_26px_rgba(0,0,0,0.55)]">
          {/* Subtle inner rim label positioned in unobstructed right cavity space */}
          <div className="pointer-events-none absolute right-6 top-3.5 flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-archival-grey/85 uppercase">
            <span>ARCHIVE DRAWER</span>
            <span>·</span>
            <span>05 DOSSIERS INDEXED</span>
          </div>

          {/* 5 Staggered Clickable Folder Tabs */}
          <div
            className="grid grid-cols-5 items-end gap-2.5"
            role="group"
            aria-label="Portfolio section folders"
          >
            {FOLDERS.map((folder) => {
              const isPeeking = hoveredId === folder.id;
              const baseHeight =
                folder.tier === "tall" ? "h-[136px]" : "h-[120px]";

              return (
                <m.button
                  key={folder.id}
                  ref={(el) => {
                    folderButtonRefs.current[folder.id] = el;
                  }}
                  type="button"
                  onClick={() => onOpenFolder(folder.id)}
                  onMouseEnter={() => setHoveredId(folder.id)}
                  onMouseLeave={() =>
                    setHoveredId((curr) => (curr === folder.id ? null : curr))
                  }
                  onFocus={() => setHoveredId(folder.id)}
                  onBlur={() =>
                    setHoveredId((curr) => (curr === folder.id ? null : curr))
                  }
                  animate={{
                    y: isPeeking && !reducedMotion ? -26 : 0,
                  }}
                  whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                  transition={springConfig}
                  className={`group relative flex ${baseHeight} w-full cursor-pointer flex-col justify-between rounded-t-[10px] px-3.5 pb-12 pt-3 text-left shadow-folder-tab transition-shadow ${folder.tabBgClass} ${folder.tabInkClass} ${folder.tabBorderClass} ${
                    folder.id === "contact" ? "focus-on-dark" : ""
                  }`}
                  aria-label={`Open ${folder.index} ${folder.label} folder — ${folder.teaser}`}
                >
                  {/* Restrained physical artifact peeking from 01 ABOUT */}
                  {folder.id === "about" && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-6 right-2.5 z-10 block rotate-[3deg] transition-transform duration-300 group-hover:rotate-0"
                    >
                      <BinderClipSvg className="absolute -top-3.5 left-1/2 z-10 h-5 w-4 -translate-x-1/2" />
                      <span className="block h-10 w-8 overflow-hidden border border-obsidian/15 bg-warm p-0.5 shadow-sm">
                        <Image
                          src={PROFILE_IMAGE}
                          alt=""
                          width={32}
                          height={40}
                          className="h-full w-full object-cover object-top"
                        />
                      </span>
                    </span>
                  )}

                  {/* Restrained technical spec slip peeking from 03 PROJECTS */}
                  {folder.id === "projects" && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-4 right-2.5 z-0 -rotate-[2deg] border border-obsidian/15 bg-desk px-1.5 py-0.5 font-mono text-[8.5px] font-medium tracking-[0.06em] text-obsidian shadow-xs transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-0"
                    >
                      SQL → n8n → ECL
                    </span>
                  )}

                  {/* Top tab ear folio + label */}
                  <div className="relative z-10 flex items-baseline justify-between gap-1">
                    <span
                      className={`font-mono text-[11px] font-medium tabular-nums ${folder.tabMetaClass}`}
                    >
                      {folder.index}
                    </span>
                    <span
                      className={`font-mono text-[10px] opacity-65 tabular-nums ${folder.tabMetaClass}`}
                    >
                      [{folder.keyHint}]
                    </span>
                  </div>

                  <div className="relative z-10 mt-1">
                    <span className="block font-display text-[17px] font-bold tracking-[0.06em] uppercase leading-none">
                      {folder.label}
                    </span>
                    <span
                      className={`mt-1.5 block line-clamp-2 text-[11px] leading-snug transition-opacity duration-150 ${
                        isPeeking ? "opacity-100" : "opacity-0"
                      } ${folder.tabMetaClass}`}
                    >
                      {folder.teaser}
                    </span>
                  </div>
                </m.button>
              );
            })}
          </div>
        </div>

        {/* Front Obsidian Portfolio Box Facade overlapping folder bases */}
        <m.div
          layoutId={reducedMotion ? undefined : "portfolio-box-spine"}
          transition={
            reducedMotion
              ? { duration: 0.15 }
              : { type: "spring", duration: 0.44, bounce: 0 }
          }
          className="relative z-20 -mt-12 rounded-[12px] border border-sheet/12 bg-obsidian px-10 pb-9 pt-8 text-sheet shadow-archival-box"
        >
          {/* Archival centered thumb-cutout notch along top box lip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-3.5 w-24 -translate-x-1/2 rounded-b-full border-x border-b border-sheet/15 bg-cavity"
          />

          {/* Top Masthead: Massive PORTFOLIO + Circular Crimson Seal */}
          <div className="flex items-start justify-between gap-6 border-b border-sheet/15 pb-6">
            <div>
              <h1 className="font-display text-[4.5rem] font-bold leading-[0.9] tracking-[-0.02em] text-sheet lg:text-[5.25rem]">
                PORTFOLIO
              </h1>
            </div>
            <ArchivalSealSvg className="h-[78px] w-[78px] shrink-0 text-crimson" />
          </div>

          {/* Identity Block */}
          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-sans text-2xl font-semibold tracking-[-0.015em] text-sheet">
                {PORTFOLIO_PROFILE.fullName}
              </p>
              <p className="mt-1.5 text-sm font-medium text-manila">
                {PORTFOLIO_PROFILE.roleLine}
              </p>
              <p className="mt-3 max-w-xl text-xs leading-relaxed text-archival-grey">
                {PORTFOLIO_PROFILE.education.degree},{" "}
                {PORTFOLIO_PROFILE.education.institution} (
                {PORTFOLIO_PROFILE.education.period}) · Credit Risk Analytics
                Intern, PT Superbank Indonesia.
              </p>
            </div>

            {/* Primary Actions on Box Cover */}
            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenFolder("projects")}
                className="focus-on-dark inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-crimson px-4 py-2.5 text-sm font-medium text-sheet transition-colors hover:bg-crimson-dark active:scale-[0.98]"
              >
                <span>Open Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenFullDossier}
                className="focus-on-dark inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border border-sheet/20 px-3.5 py-2.5 text-sm font-medium text-sheet transition-colors hover:border-sheet/45 hover:bg-sheet/5"
              >
                <Layers className="h-3.5 w-3.5 text-manila" aria-hidden="true" />
                <span>View All</span>
              </button>
            </div>
          </div>

          {/* Verified Organization Strip */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-sheet/12 pt-4 text-xs text-archival-grey">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {PORTFOLIO_PROFILE.institutions.map((org) => (
                <span key={org}>{org}</span>
              ))}
            </div>
            <a
              href={PORTFOLIO_PROFILE.links.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-on-dark inline-flex items-center gap-1 font-mono text-[11px] text-sheet transition-colors hover:text-manila"
            >
              <span>CV &amp; Docs</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </m.div>

        {/* Quiet keyboard & interaction prompt */}
        <p className="mt-5 text-center font-mono text-xs text-graphite">
          Select any folder tab above to open its dossier · Press{" "}
          <span className="text-obsidian">1–5</span> to jump directly
        </p>
      </div>

      {/* ================================================================
          MOBILE (< md): Vertical Stacked Archival Drawer Box
         ================================================================ */}
      <div className="w-full max-w-md md:hidden">
        {/* Obsidian Box Cover */}
        <div className="relative rounded-t-[12px] border border-sheet/12 bg-obsidian px-5 pb-6 pt-6 text-sheet shadow-archival-box">
          <div className="flex items-start justify-between gap-3 border-b border-sheet/15 pb-4">
            <h1 className="font-display text-5xl font-bold leading-[0.9] tracking-[-0.02em] text-sheet">
              PORTFOLIO
            </h1>
            <ArchivalSealSvg className="h-14 w-14 shrink-0 text-crimson" />
          </div>

          <p className="mt-4 font-sans text-lg font-semibold leading-snug text-sheet">
            {PORTFOLIO_PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs font-medium text-manila">
            {PORTFOLIO_PROFILE.roleLine}
          </p>
          <p className="mt-2.5 text-xs leading-relaxed text-archival-grey">
            PT Superbank Indonesia · President University (2023–2026)
          </p>
        </div>

        {/* Vertical Stacked Tactile Folders Emerging from Box Lip */}
        <div
          className="rounded-b-[12px] bg-cavity px-2.5 pb-3 pt-2 shadow-archival-box"
          role="group"
          aria-label="Portfolio section folders"
        >
          <div className="flex flex-col">
            {FOLDERS.map((folder, idx) => (
              <button
                key={folder.id}
                type="button"
                onClick={() => onOpenFolder(folder.id)}
                className={`relative flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-3 rounded-t-[10px] px-4 py-3.5 text-left shadow-folder-tab transition-transform active:scale-[0.99] ${
                  idx > 0 ? "-mt-1.5" : ""
                } ${folder.tabBgClass} ${folder.tabInkClass} ${
                  folder.tabBorderClass
                } ${folder.id === "contact" ? "focus-on-dark rounded-b-[8px]" : ""}`}
                style={{ zIndex: idx + 1 }}
              >
                <div className="flex items-baseline gap-3">
                  <span
                    className={`font-mono text-xs font-medium tabular-nums ${folder.tabMetaClass}`}
                  >
                    {folder.index}
                  </span>
                  <span className="font-display text-xl font-bold tracking-[0.05em] uppercase">
                    {folder.label}
                  </span>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-[11px] ${folder.tabMetaClass}`}
                >
                  <span>{folder.mobileStat}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between px-1 text-xs text-graphite">
          <button
            type="button"
            onClick={onOpenFullDossier}
            className="inline-flex items-center gap-1.5 font-medium text-obsidian underline decoration-rule-strong"
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View all sections</span>
          </button>
          <a
            href={PORTFOLIO_PROFILE.links.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-obsidian"
          >
            <span>Open CV</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
