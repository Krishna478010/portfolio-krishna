"use client";

import { useEffect, useRef } from "react";
import { m, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, FolderOpen, Layers } from "lucide-react";
import { FOLDERS, type FolderId } from "@/data/folders";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

interface FolderTabRailProps {
  view: "folder-open" | "full-dossier";
  activeFolderId?: FolderId;
  onSelectFolder: (folderId: FolderId) => void;
  onBackToBox: () => void;
  onToggleFullDossier: () => void;
}

export function FolderTabRail({
  view,
  activeFolderId,
  onSelectFolder,
  onBackToBox,
  onToggleFullDossier,
}: FolderTabRailProps) {
  const reducedMotion = useReducedMotion();
  const tabRefs = useRef<Partial<Record<FolderId, HTMLButtonElement | null>>>(
    {}
  );

  // Keep active tab centered cleanly on mobile horizontal strip
  useEffect(() => {
    if (view !== "folder-open" || !activeFolderId) return;
    const node = tabRefs.current[activeFolderId];
    if (node) {
      node.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeFolderId, view, reducedMotion]);

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % FOLDERS.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + FOLDERS.length) % FOLDERS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = FOLDERS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const target = FOLDERS[nextIdx];
      onSelectFolder(target.id);
      tabRefs.current[target.id]?.focus();
    }
  };

  return (
    <header className="no-print sticky top-0 z-30">
      {/* Cohesive Tactile Cream & Burgundy Docked Header */}
      <m.div
        initial={reducedMotion ? false : { y: -56 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", duration: 0.4, bounce: 0 }}
        className="border-b border-[#8e6f54]/25 bg-gradient-to-b from-[#faf4e8]/96 to-[#f1e6d5]/96 text-oxblood-ink backdrop-blur-md"
      >
        <div className="mx-auto flex h-14 max-w-[1340px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onBackToBox}
              className="focus-on-cream inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#8e6f54]/35 bg-sheet/85 px-3 py-1.5 text-xs font-medium text-oxblood-ink shadow-[0_1px_2px_rgba(62,38,20,0.08)] transition-colors hover:border-burgundy hover:text-burgundy"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Portfolio Box</span>
              <span className="sm:hidden">Box</span>
            </button>

            <span
              className="hidden h-4 w-px bg-[#8e6f54]/30 md:block"
              aria-hidden="true"
            />

            <p className="truncate font-sans text-xs font-semibold text-oxblood-ink sm:text-sm">
              <span className="hidden lg:inline">
                {PORTFOLIO_PROFILE.fullName}
              </span>
              <span className="lg:hidden">Krishna Maha Putra</span>
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onToggleFullDossier}
              className="focus-on-cream inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[#8e6f54]/35 bg-sheet/80 px-3 py-1.5 text-xs font-medium text-oxblood-ink transition-colors hover:border-burgundy hover:text-burgundy"
            >
              {view === "full-dossier" ? (
                <>
                  <FolderOpen
                    className="h-3.5 w-3.5 text-burgundy"
                    aria-hidden="true"
                  />
                  <span>Folders</span>
                </>
              ) : (
                <>
                  <Layers
                    className="h-3.5 w-3.5 text-burgundy"
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline">View All</span>
                  <span className="sm:hidden">All</span>
                </>
              )}
            </button>

            <a
              href={PORTFOLIO_PROFILE.links.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-on-cream inline-flex min-h-[36px] items-center gap-1 rounded-full bg-gradient-to-b from-[#872622] to-[#711d1a] px-3.5 py-1.5 text-xs font-semibold text-linen shadow-[inset_0_1px_0_rgba(255,232,222,0.32),0_1.5px_0_#440e0d] transition-all hover:from-[#922a26] hover:to-[#79201d]"
            >
              <span>CV</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </m.div>

      {/* Clean 2-Tone Folder Tab Strip (No sub-text clutter) */}
      <div className="border-b border-[#8e6f54]/20 bg-desk/95 backdrop-blur-sm">
        <div className="mx-auto max-w-[1340px] px-3 pt-2.5 sm:px-6 lg:px-10">
          <div
            role="tablist"
            aria-label="Portfolio section folders"
            className="no-scrollbar flex flex-nowrap items-end gap-1.5 overflow-x-auto sm:gap-2"
          >
            {FOLDERS.map((folder, idx) => {
              const isSelected =
                view === "folder-open" && activeFolderId === folder.id;

              return (
                <button
                  key={folder.id}
                  ref={(el) => {
                    tabRefs.current[folder.id] = el;
                  }}
                  id={`tab-${folder.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${folder.id}`}
                  tabIndex={
                    view === "folder-open"
                      ? isSelected
                        ? 0
                        : -1
                      : idx === 0
                        ? 0
                        : -1
                  }
                  onClick={() => onSelectFolder(folder.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`focus-on-cream relative flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-t-[8px] px-4 py-2 text-center transition-all sm:flex-1 ${
                    isSelected
                      ? `z-10 -mb-px pb-3 shadow-[0_-4px_12px_rgba(62,38,20,0.10)] ${folder.tabBgClass} ${folder.tabInkClass} ${folder.tabBorderClass} border-b-0`
                      : `${folder.tabBgClass} ${folder.tabInkClass} ${folder.tabBorderClass} mt-1.5 border-b-0 opacity-70 hover:mt-0.5 hover:opacity-95`
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] font-medium tabular-nums ${folder.tabMetaClass}`}
                  >
                    {folder.index}
                  </span>
                  <span className="font-display text-sm font-bold tracking-[0.06em] uppercase sm:text-[15.5px]">
                    <span className="sm:hidden">{folder.shortLabel}</span>
                    <span className="hidden sm:inline">{folder.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
