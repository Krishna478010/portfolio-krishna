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
  const tabRefs = useRef<Partial<Record<FolderId, HTMLButtonElement | null>>>({});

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
      {/* Docked Obsidian Spine */}
      <m.div
        layoutId={reducedMotion ? undefined : "portfolio-box-spine"}
        transition={
          reducedMotion
            ? { duration: 0.15 }
            : { type: "spring", duration: 0.42, bounce: 0 }
        }
        className="border-b border-sheet/12 bg-obsidian text-sheet"
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 md:px-10">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onBackToBox}
              className="focus-on-dark inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[4px] border border-sheet/20 px-2.5 py-1.5 font-mono text-xs text-sheet transition-colors hover:border-sheet/50 hover:bg-sheet/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Portfolio Box</span>
              <span className="sm:hidden">Box</span>
            </button>

            <span
              className="hidden h-4 w-px bg-sheet/20 md:block"
              aria-hidden="true"
            />

            <p className="truncate font-sans text-xs font-medium text-sheet/90 sm:text-sm">
              <span className="hidden lg:inline">
                {PORTFOLIO_PROFILE.fullName}
              </span>
              <span className="lg:hidden">Krishna Maha Putra</span>
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onToggleFullDossier}
              className="focus-on-dark inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-[4px] border border-sheet/20 px-2.5 py-1.5 text-xs font-medium text-sheet transition-colors hover:border-sheet/45 hover:bg-sheet/10"
            >
              {view === "full-dossier" ? (
                <>
                  <FolderOpen
                    className="h-3.5 w-3.5 text-manila"
                    aria-hidden="true"
                  />
                  <span>Folders</span>
                </>
              ) : (
                <>
                  <Layers
                    className="h-3.5 w-3.5 text-manila"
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
              className="focus-on-dark inline-flex min-h-[36px] items-center gap-1 rounded-[4px] bg-crimson px-3 py-1.5 text-xs font-medium text-sheet transition-colors hover:bg-crimson-dark"
            >
              <span>CV</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </m.div>

      {/* Persistent Tactile 5-Folder Tab Bar */}
      <div className="border-b border-obsidian/15 bg-desk/95 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-3 pt-2.5 sm:px-6 md:px-10">
          <div
            role="tablist"
            aria-label="Portfolio dossier folders"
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
                  className={`relative flex min-h-[44px] shrink-0 cursor-pointer items-baseline gap-2 rounded-t-[8px] px-3.5 py-2.5 text-left transition-all sm:flex-1 sm:justify-between sm:px-4 ${
                    isSelected
                      ? "-mb-px z-10 border border-b-0 border-obsidian/20 bg-sheet pb-3 text-obsidian shadow-[0_-2px_8px_rgba(17,17,17,0.06)]"
                      : `${folder.tabBgClass} ${folder.tabInkClass} ${folder.tabBorderClass} border-b-0 opacity-90 hover:opacity-100`
                  } ${
                    !isSelected && folder.id === "contact" ? "focus-on-dark" : ""
                  }`}
                >
                  {/* Colored top accent strip on selected white tab */}
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] rounded-t-[8px]"
                      style={{ backgroundColor: folder.accentHex }}
                    />
                  )}

                  <span className="flex items-baseline gap-2">
                    <span
                      className={`font-mono text-[11px] font-medium tabular-nums ${
                        isSelected ? "text-crimson" : folder.tabMetaClass
                      }`}
                    >
                      {folder.index}
                    </span>
                    <span className="font-display text-sm font-bold tracking-[0.06em] uppercase sm:text-[15px]">
                      <span className="sm:hidden">{folder.shortLabel}</span>
                      <span className="hidden sm:inline">{folder.label}</span>
                    </span>
                  </span>

                  <span
                    className={`hidden font-mono text-[10px] tabular-nums lg:inline ${
                      isSelected ? "text-graphite" : folder.tabMetaClass
                    }`}
                  >
                    {folder.mobileStat}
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
