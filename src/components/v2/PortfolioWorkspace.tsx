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

          {/* Centered Tactile Archival Dock Navbar when viewing the Closed Portfolio Box */}
          {state.view === "box-overview" && (
            <header className="no-print mx-auto flex h-16 max-w-6xl items-center justify-center px-3 pt-1.5 sm:px-6 md:px-10">
              <nav
                aria-label="Primary portfolio links"
                className="relative inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#8e6f54]/35 bg-gradient-to-b from-[#faf4e8]/95 to-[#eee2cf]/95 px-2 py-1.5 text-sm font-medium text-oxblood-ink shadow-[inset_0_1px_0_rgba(255,253,248,0.95),0_2px_0_#d4c2a6,0_8px_20px_rgba(62,38,20,0.10)] backdrop-blur-sm sm:gap-1.5 sm:px-2.5 sm:text-[14.5px]"
              >
                <button
                  type="button"
                  onClick={openFullDossier}
                  className="focus-on-cream inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors hover:bg-[#7f2320]/10 hover:text-burgundy"
                >
                  <Layers
                    className="h-3.5 w-3.5 text-burgundy"
                    aria-hidden="true"
                  />
                  <span>View All</span>
                </button>

                <span
                  aria-hidden="true"
                  className="hidden h-4 w-px bg-[#8e6f54]/30 sm:inline-block"
                />

                <a
                  href={PORTFOLIO_PROFILE.links.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-on-cream inline-flex min-h-[36px] items-center rounded-full px-3.5 py-1.5 transition-colors hover:bg-[#7f2320]/10 hover:text-burgundy"
                >
                  LinkedIn
                </a>
                <a
                  href={PORTFOLIO_PROFILE.links.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-on-cream inline-flex min-h-[36px] items-center rounded-full px-3.5 py-1.5 transition-colors hover:bg-[#7f2320]/10 hover:text-burgundy"
                >
                  GitHub
                </a>

                <span
                  aria-hidden="true"
                  className="hidden h-4 w-px bg-[#8e6f54]/30 sm:inline-block"
                />

                <a
                  href={PORTFOLIO_PROFILE.links.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-on-cream inline-flex min-h-[36px] items-center gap-1 rounded-full bg-gradient-to-b from-[#872622] to-[#711d1a] px-4 py-1.5 font-semibold text-linen shadow-[inset_0_1px_0_rgba(255,232,222,0.32),0_1.5px_0_#440e0d,0_3px_6px_rgba(58,18,12,0.18)] transition-all hover:from-[#922a26] hover:to-[#79201d] active:translate-y-[1px]"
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
              <div className="no-print mx-auto max-w-[1340px] space-y-10 px-3 py-8 sm:px-6 lg:px-10 md:py-10">
                <div className="flex flex-col justify-between gap-4 rounded-[6px] border border-[#8e6f54]/25 bg-[#fdfbf7] px-6 py-6 shadow-dossier-sheet sm:flex-row sm:items-center sm:px-10">
                  <div>
                    <h1 className="font-display text-3xl font-bold text-oxblood-ink uppercase sm:text-4xl">
                      {PORTFOLIO_PROFILE.fullName}
                    </h1>
                    <p className="mt-1 text-sm font-medium text-oxblood-lit">
                      {PORTFOLIO_PROFILE.currentPositionLine} ·{" "}
                      <span className="font-normal text-oxblood">
                        {PORTFOLIO_PROFILE.interestsLine}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="focus-on-cream inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-full border border-[#8e6f54]/35 bg-[#f5ecd9]/75 px-4 py-2 text-xs font-medium text-oxblood-ink transition-colors hover:border-burgundy hover:text-burgundy sm:self-center"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Print / Save PDF</span>
                  </button>
                </div>

                {FOLDERS.map((folder) => (
                  <section
                    key={folder.id}
                    id={folder.id}
                    className={`rounded-[10px] p-2 shadow-dossier-sheet sm:p-3 ${folder.tabBgClass} ${folder.tabBorderClass}`}
                  >
                    <div className="rounded-[4px] border border-[#8e6f54]/18 bg-[#fdfbf7]">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#8e6f54]/18 px-6 py-5 sm:px-10">
                        <h2 className="font-display text-3xl font-bold text-oxblood-ink uppercase">
                          {folder.label}
                        </h2>
                        <button
                          type="button"
                          onClick={() => openFolder(folder.id, false)}
                          className="cursor-pointer text-xs font-medium text-burgundy underline decoration-burgundy/40 hover:text-burgundy-hover"
                        >
                          Open section →
                        </button>
                      </div>
                      <div className="px-6 py-8 sm:px-10">
                        {dossiers[folder.id]}
                      </div>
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
