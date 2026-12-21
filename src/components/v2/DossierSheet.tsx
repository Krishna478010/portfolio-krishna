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
          : { opacity: 0, y: 70, rotateX: 14, scale: 0.97 }
      }
      animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      transition={
        reducedMotion
          ? { duration: 0.14 }
          : { type: "spring", duration: 0.55, bounce: 0 }
      }
      style={{ transformPerspective: 1400, transformOrigin: "50% 0%" }}
      className="mx-auto w-full max-w-6xl px-3 pb-16 pt-0 sm:px-6 md:px-10 md:pb-24"
    >
      {/* Folder cover backing: the dossier is a sheet resting inside its folder */}
      <div
        className={`relative rounded-b-[10px] p-1.5 shadow-dossier-sheet sm:p-2.5 ${meta.tabBgClass}`}
      >
        {/* Second sheet edge peeking behind the main paper */}
        <div
          aria-hidden="true"
          className="absolute inset-x-4 bottom-0.5 top-3 rotate-[0.4deg] border border-obsidian/10 bg-[#F3F1EC] sm:inset-x-6"
        />
      <div className="relative border border-obsidian/12 bg-sheet shadow-[0_2px_6px_rgba(17,17,17,0.08)]">
        {/* Colored top binding bar matching active folder */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full"
          style={{ backgroundColor: meta.accentHex }}
        />

        {/* Dossier Sheet Masthead */}
        <div className="flex flex-col justify-between gap-4 border-b border-rule px-5 py-7 sm:px-10 md:flex-row md:items-end md:px-12 md:py-9">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-graphite uppercase tabular-nums">
              Folio {meta.index} / 05 · {meta.documentTitle}
            </p>
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="mt-1.5 font-display text-4xl font-bold leading-[1.02] tracking-[-0.015em] text-obsidian uppercase outline-none sm:text-5xl"
            >
              {meta.label}
            </h1>
          </div>

          <p className="no-print font-mono text-xs text-graphite">
            <span className="hidden sm:inline">
              Press <span className="text-obsidian">Esc</span> to return to
              Portfolio Box
            </span>
          </p>
        </div>

        {/* Generous Uncramped Reading Sheet Content */}
        <div className="px-5 py-8 sm:px-10 md:px-12 md:py-12">{children}</div>

        {/* Bottom Folio Step Navigation */}
        <nav
          aria-label="Adjacent dossier navigation"
          className="no-print flex flex-wrap items-center justify-between gap-4 border-t border-rule bg-desk/60 px-5 py-5 sm:px-10 md:px-12"
        >
          <div>
            {prevFolder ? (
              <button
                type="button"
                onClick={() => onSelectFolder(prevFolder.id)}
                className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-obsidian transition-colors hover:text-crimson"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>
                  {prevFolder.index} · {prevFolder.label}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onBackToBox}
                className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-graphite transition-colors hover:text-obsidian"
              >
                <Folder className="h-4 w-4" aria-hidden="true" />
                <span>Back to Portfolio Box</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onBackToBox}
            className="hidden cursor-pointer font-mono text-xs text-graphite underline decoration-rule-strong transition-colors hover:text-obsidian sm:inline"
          >
            Return to Box Cover
          </button>

          <div>
            {nextFolder ? (
              <button
                type="button"
                onClick={() => onSelectFolder(nextFolder.id)}
                className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-obsidian transition-colors hover:text-crimson"
              >
                <span>
                  {nextFolder.index} · {nextFolder.label}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onBackToBox}
                className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-crimson transition-colors hover:text-crimson-dark"
              >
                <span>Return to Portfolio Box</span>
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
