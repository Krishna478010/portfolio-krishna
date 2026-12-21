"use client";

import {
  useCallback,
  useEffect,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { ArrowUpRight, Layers, Printer } from "lucide-react";
import {
  FOLDERS,
  FOLDER_IDS,
  getFolderMeta,
  isFolderId,
  type FolderId,
} from "@/data/folders";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { PortfolioBoxStage } from "@/components/v2/PortfolioBoxStage";
import { FolderTabRail } from "@/components/v2/FolderTabRail";
import { DossierSheet } from "@/components/v2/DossierSheet";

type PortfolioState =
  | { view: "box-overview"; lastOpenedFolderId?: FolderId }
  | { view: "folder-open"; activeFolderId: FolderId }
  | { view: "full-dossier"; returnFolderId?: FolderId };

type PortfolioEvent =
  | { type: "OPEN_FOLDER"; folderId: FolderId }
  | { type: "CLOSE_TO_BOX" }
  | { type: "OPEN_FULL_DOSSIER" }
  | { type: "SYNC_FROM_URL"; state: PortfolioState };

function portfolioReducer(
  state: PortfolioState,
  event: PortfolioEvent
): PortfolioState {
  switch (event.type) {
    case "OPEN_FOLDER":
      return { view: "folder-open", activeFolderId: event.folderId };
    case "CLOSE_TO_BOX": {
      const last =
        state.view === "folder-open"
          ? state.activeFolderId
          : state.view === "full-dossier"
            ? state.returnFolderId
            : state.lastOpenedFolderId;
      return { view: "box-overview", lastOpenedFolderId: last };
    }
    case "OPEN_FULL_DOSSIER": {
      const returnId =
        state.view === "folder-open"
          ? state.activeFolderId
          : state.view === "box-overview"
            ? state.lastOpenedFolderId
            : state.returnFolderId;
      return { view: "full-dossier", returnFolderId: returnId };
    }
    case "SYNC_FROM_URL":
      return event.state;
  }
}

function parseStateFromLocation(): PortfolioState {
  if (typeof window === "undefined") return { view: "box-overview" };

  const params = new URLSearchParams(window.location.search);
  const queryFolder = params.get("folder")?.toLowerCase() ?? "";
  if (queryFolder === "all") return { view: "full-dossier" };
  if (isFolderId(queryFolder)) {
    return { view: "folder-open", activeFolderId: queryFolder };
  }

  const rawHash = window.location.hash.replace(/^#/, "").toLowerCase();
  if (rawHash === "all") return { view: "full-dossier" };
  if (isFolderId(rawHash)) {
    return { view: "folder-open", activeFolderId: rawHash };
  }

  return { view: "box-overview" };
}

function getTargetHash(state: PortfolioState): string {
  if (state.view === "folder-open") return `#${state.activeFolderId}`;
  if (state.view === "full-dossier") return "#all";
  return "";
}

interface PortfolioWorkspaceProps {
  dossiers: Record<FolderId, ReactNode>;
}

export function PortfolioWorkspace({ dossiers }: PortfolioWorkspaceProps) {
  const [state, dispatch] = useReducer(portfolioReducer, {
    view: "box-overview",
  });
  const [announcement, setAnnouncement] = useState("");
  const sheetHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const folderButtonRefs = useRef<
    Partial<Record<FolderId, HTMLButtonElement | null>>
  >({});
  const shouldFocusHeadingRef = useRef(false);
  const shouldRestoreBoxFocusRef = useRef(false);

  // Sync URL hash or ?folder= on mount + listen to Back/Forward
  useEffect(() => {
    const initial = parseStateFromLocation();
    if (initial.view !== "box-overview") {
      dispatch({ type: "SYNC_FROM_URL", state: initial });
      // Normalize ?folder= into canonical #hash
      if (window.location.search.includes("folder=")) {
        const cleanUrl = `${window.location.pathname}${getTargetHash(initial)}`;
        window.history.replaceState(null, "", cleanUrl);
      }
    }

    const onUrlChange = () => {
      dispatch({ type: "SYNC_FROM_URL", state: parseStateFromLocation() });
    };

    window.addEventListener("popstate", onUrlChange);
    window.addEventListener("hashchange", onUrlChange);
    return () => {
      window.removeEventListener("popstate", onUrlChange);
      window.removeEventListener("hashchange", onUrlChange);
    };
  }, []);

  // Update document title & manage accessibility focus on view changes
  useEffect(() => {
    if (state.view === "folder-open") {
      const meta = getFolderMeta(state.activeFolderId);
      document.title = `${meta.label} · ${PORTFOLIO_PROFILE.fullName}`;
      setAnnouncement(`Opened ${meta.label} folder`);

      if (shouldFocusHeadingRef.current) {
        shouldFocusHeadingRef.current = false;
        window.requestAnimationFrame(() => {
          sheetHeadingRef.current?.focus({ preventScroll: true });
        });
      }
    } else if (state.view === "full-dossier") {
      document.title = `Complete Portfolio · ${PORTFOLIO_PROFILE.fullName}`;
      setAnnouncement("Viewing complete portfolio dossier");
    } else {
      document.title = `${PORTFOLIO_PROFILE.fullName} — Portfolio Archive`;
      setAnnouncement("Returned to Portfolio Box cover");

      if (shouldRestoreBoxFocusRef.current && state.lastOpenedFolderId) {
        shouldRestoreBoxFocusRef.current = false;
        const targetId = state.lastOpenedFolderId;
        window.requestAnimationFrame(() => {
          folderButtonRefs.current[targetId]?.focus();
        });
      }
    }
  }, [state]);

  const pushHistory = useCallback((next: PortfolioState) => {
    if (typeof window === "undefined") return;
    const hash = getTargetHash(next);
    if (window.location.hash !== hash) {
      const nextUrl = `${window.location.pathname}${hash}`;
      window.history.pushState(null, "", nextUrl);
    }
  }, []);

  const openFolder = useCallback(
    (folderId: FolderId, fromBox = false) => {
      shouldFocusHeadingRef.current = fromBox;
      const next: PortfolioState = {
        view: "folder-open",
        activeFolderId: folderId,
      };
      dispatch({ type: "OPEN_FOLDER", folderId });
      pushHistory(next);

      if (typeof window !== "undefined" && window.scrollY > 40) {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }
    },
    [pushHistory]
  );

  const closeToBox = useCallback(() => {
    shouldRestoreBoxFocusRef.current = true;
    const next: PortfolioState = { view: "box-overview" };
    dispatch({ type: "CLOSE_TO_BOX" });
    pushHistory(next);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pushHistory]);

  const openFullDossier = useCallback(() => {
    const next: PortfolioState = { view: "full-dossier" };
    dispatch({ type: "OPEN_FULL_DOSSIER" });
    pushHistory(next);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pushHistory]);

  const toggleFullDossier = useCallback(() => {
    if (state.view === "full-dossier") {
      openFolder(state.returnFolderId ?? "about", false);
    } else {
      openFullDossier();
    }
  }, [state, openFolder, openFullDossier]);

  // Global keyboard shortcuts: Escape -> Box, 1-5 -> Folder (respecting open <dialog>)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (document.querySelector("dialog[open]")) return;

      if (e.key === "Escape" && state.view !== "box-overview") {
        e.preventDefault();
        closeToBox();
        return;
      }

      const digitIdx = Number(e.key) - 1;
      if (digitIdx >= 0 && digitIdx < FOLDER_IDS.length) {
        e.preventDefault();
        openFolder(FOLDER_IDS[digitIdx], state.view === "box-overview");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [state.view, closeToBox, openFolder]);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen overflow-x-clip">
          {/* Pre-mounted polite live region for screen readers */}
          <div role="status" aria-live="polite" className="sr-only">
            {announcement}
          </div>

          {/* Minimal Top Utility Strip when viewing the Closed Portfolio Box */}
          {state.view === "box-overview" && (
            <header className="no-print mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:px-10">
              <div className="flex items-center gap-2 font-mono text-xs text-graphite">
                <span
                  className="inline-block h-2 w-2 rounded-full bg-crimson"
                  aria-hidden="true"
                />
                <span className="font-medium text-obsidian">
                  KMP · ARCHIVE 2026
                </span>
              </div>

              <nav
                aria-label="Quick external links"
                className="flex items-center gap-4 text-xs font-medium text-graphite sm:gap-6"
              >
                <button
                  type="button"
                  onClick={openFullDossier}
                  className="hidden cursor-pointer items-center gap-1.5 text-obsidian transition-colors hover:text-crimson sm:inline-flex"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View All</span>
                </button>
                <a
                  href={PORTFOLIO_PROFILE.links.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-obsidian"
                >
                  LinkedIn
                </a>
                <a
                  href={PORTFOLIO_PROFILE.links.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-obsidian"
                >
                  GitHub
                </a>
                <a
                  href={PORTFOLIO_PROFILE.links.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-obsidian underline decoration-crimson/50 transition-colors hover:text-crimson"
                >
                  <span>CV</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </nav>
            </header>
          )}

          {/* Docked Obsidian Spine + Persistent 5-Tab Bar when opened */}
          {state.view !== "box-overview" && (
            <FolderTabRail
              view={state.view}
              activeFolderId={
                state.view === "folder-open" ? state.activeFolderId : undefined
              }
              onSelectFolder={(id) => openFolder(id, false)}
              onBackToBox={closeToBox}
              onToggleFullDossier={toggleFullDossier}
            />
          )}

          <main id="main-content">
            {/* STATE 0: Closed Archival Portfolio Box */}
            {state.view === "box-overview" && (
              <div className="no-print">
                <PortfolioBoxStage
                  onOpenFolder={(id) => openFolder(id, true)}
                  onOpenFullDossier={openFullDossier}
                  folderButtonRefs={folderButtonRefs}
                />
              </div>
            )}

            {/* STATE 1: Single Opened Dossier Folder */}
            {state.view === "folder-open" && (
              <div className="no-print">
                <DossierSheet
                  folderId={state.activeFolderId}
                  headingRef={sheetHeadingRef}
                  onSelectFolder={(id) => openFolder(id, false)}
                  onBackToBox={closeToBox}
                >
                  {dossiers[state.activeFolderId]}
                </DossierSheet>
              </div>
            )}

            {/* STATE 2: Complete Full-Page Dossier Mode (#all) */}
            {state.view === "full-dossier" && (
              <div className="no-print mx-auto max-w-6xl space-y-10 px-3 py-8 sm:px-6 md:px-10 md:py-12">
                <div className="flex flex-col justify-between gap-4 border border-obsidian/15 bg-sheet px-6 py-6 shadow-dossier-sheet sm:flex-row sm:items-center sm:px-10">
                  <div>
                    <p className="font-mono text-xs tracking-[0.08em] text-crimson uppercase">
                      Complete Archival Record · 01–05
                    </p>
                    <h1 className="mt-1 font-display text-3xl font-bold text-obsidian uppercase sm:text-4xl">
                      {PORTFOLIO_PROFILE.fullName}
                    </h1>
                    <p className="mt-1 text-sm text-graphite">
                      {PORTFOLIO_PROFILE.roleLine}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-[4px] border border-obsidian/20 bg-desk px-3.5 py-2 text-xs font-medium text-obsidian transition-colors hover:border-obsidian sm:self-center"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Print / Save PDF</span>
                  </button>
                </div>

                {FOLDERS.map((folder) => (
                  <section
                    key={folder.id}
                    id={folder.id}
                    className="border border-obsidian/15 bg-sheet shadow-dossier-sheet"
                  >
                    <div
                      aria-hidden="true"
                      className="h-[3px] w-full"
                      style={{ backgroundColor: folder.accentHex }}
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule px-6 py-6 sm:px-10">
                      <div>
                        <p className="font-mono text-xs text-graphite uppercase tabular-nums">
                          Folio {folder.index} / 05 · {folder.documentTitle}
                        </p>
                        <h2 className="mt-1 font-display text-3xl font-bold text-obsidian uppercase">
                          {folder.label}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => openFolder(folder.id, false)}
                        className="cursor-pointer font-mono text-xs text-crimson underline decoration-crimson/40 hover:text-crimson-dark"
                      >
                        Focus folder →
                      </button>
                    </div>
                    <div className="px-6 py-8 sm:px-10">
                      {dossiers[folder.id]}
                    </div>
                  </section>
                ))}
              </div>
            )}

            {/* Print-only & SEO SSR-rendered complete dossier archive */}
            <div className="hidden print-only-block">
              <div className="mb-6 border-b-2 border-obsidian pb-4">
                <h1 className="font-display text-3xl font-bold uppercase text-obsidian">
                  {PORTFOLIO_PROFILE.fullName}
                </h1>
                <p className="mt-1 text-sm text-graphite">
                  {PORTFOLIO_PROFILE.roleLine}
                </p>
              </div>
              {FOLDERS.map((folder) => (
                <section
                  key={`print-${folder.id}`}
                  data-dossier-panel={folder.id}
                  className="mb-8 border-b border-rule pb-6"
                >
                  <h2 className="mb-4 font-display text-2xl font-bold uppercase text-obsidian">
                    {folder.index} · {folder.label}
                  </h2>
                  {dossiers[folder.id]}
                </section>
              ))}
            </div>
          </main>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
