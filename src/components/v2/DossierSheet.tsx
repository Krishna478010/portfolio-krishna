"use client";

import type { ReactNode, RefObject } from "react";
import { m, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Folder } from "lucide-react";
import { FOLDERS, getFolderMeta, type FolderId } from "@/data/folders";

interface DossierSheetProps {
  folderId: FolderId;
  headingRef?: RefObject<HTMLHeadingElement | null>;
  onSelectFolder: (folderId: FolderId) => void;
  onBackToBox: () => void;
  children: ReactNode;
}

export function DossierSheet({
  folderId,
  headingRef,
  onSelectFolder,
  onBackToBox,
  children,
}: DossierSheetProps) {
  const reducedMotion = useReducedMotion();
  const meta = getFolderMeta(folderId);
  const currentIdx = FOLDERS.findIndex((f) => f.id === folderId);
  const prevFolder = currentIdx > 0 ? FOLDERS[currentIdx - 1] : null;
  const nextFolder =
    currentIdx < FOLDERS.length - 1 ? FOLDERS[currentIdx + 1] : null;

  return (
    <m.section
      key={folderId}
      id={`panel-${folderId}`}
      role="tabpanel"
      aria-labelledby={`tab-${folderId}`}
      data-dossier-panel={folderId}
      initial={
        reducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 40, rotateX: 8, scale: 0.985 }
      }
      animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      transition={
        reducedMotion
          ? { duration: 0.14 }
          : { type: "spring", duration: 0.48, bounce: 0 }
      }
      style={{ transformPerspective: 1500, transformOrigin: "50% 0%" }}
      className="mx-auto w-full max-w-[1340px] px-3 pb-16 pt-0 sm:px-6 lg:px-10 md:pb-20"
    >
      {/* 2-Tone Folder Backing (Burgundy on 01/03/05, Cream on 02/04) */}
      <div
        className={`relative rounded-b-[12px] p-2 shadow-dossier-sheet sm:p-3 ${meta.tabBgClass} ${meta.tabBorderClass} border-t-0`}
      >
        {/* Crisp Warm White Portfolio Sheet inside the Folder */}
        <div className="relative rounded-[4px] border border-[#8e6f54]/18 bg-[#fdfbf7] shadow-[0_2px_10px_rgba(48,26,14,0.08)]">
          {/* Clean Minimal Section Header (zero Folio/Esc clutter) */}
          <div className="flex items-baseline justify-between gap-4 border-b border-[#8e6f54]/18 px-6 py-6 sm:px-10 lg:px-12">
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="font-display text-4xl font-bold leading-none tracking-[-0.015em] text-oxblood-ink uppercase outline-none sm:text-5xl"
            >
              {meta.label}
            </h1>
            <span className="font-mono text-xs font-medium text-oxblood-lit/70 tabular-nums">
              {meta.index}
            </span>
          </div>

          {/* Spacious Landscape Reading Area */}
          <div className="px-6 py-8 sm:px-10 lg:px-12 lg:py-10">{children}</div>

          {/* Clean Adjacent Section Footer */}
          <nav
            aria-label="Adjacent section navigation"
            className="no-print flex flex-wrap items-center justify-between gap-4 border-t border-[#8e6f54]/18 bg-[#f7f1e6]/65 px-6 py-4 sm:px-10 lg:px-12"
          >
            <div>
              {prevFolder ? (
                <button
                  type="button"
                  onClick={() => onSelectFolder(prevFolder.id)}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-oxblood-ink transition-colors hover:text-burgundy"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{prevFolder.label}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBackToBox}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-graphite transition-colors hover:text-oxblood-ink"
                >
                  <Folder className="h-4 w-4" aria-hidden="true" />
                  <span>Portfolio Box</span>
                </button>
              )}
            </div>

            <div>
              {nextFolder ? (
                <button
                  type="button"
                  onClick={() => onSelectFolder(nextFolder.id)}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-oxblood-ink transition-colors hover:text-burgundy"
                >
                  <span>{nextFolder.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBackToBox}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-burgundy transition-colors hover:text-burgundy-hover"
                >
                  <span>Portfolio Box</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </nav>
        </div>
      </div>
    </m.section>
  );
}
