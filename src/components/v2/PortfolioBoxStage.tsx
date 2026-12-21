"use client";

import { useEffect, useState, type RefObject } from "react";
import Image from "next/image";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { FOLDERS, type FolderId, type FolderMeta } from "@/data/folders";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { PROFILE_IMAGE } from "@/data/projectImages";
import {
  ArchivalSealSvg,
  BinderClipSvg,
} from "@/components/v2/ArchivalArtifacts";

interface BoxProps {
  onOpenFolder: (folderId: FolderId) => void;
  onOpenFullDossier: () => void;
  folderButtonRefs?: RefObject<
    Partial<Record<FolderId, HTMLButtonElement | null>>
  >;
}

interface SceneConfig {
  /** Box width, front-wall height, interior depth, folder height (px) */
  W: number;
  H: number;
  D: number;
  F: number;
  tabH: number;
  tilt: number;
  perspective: number;
  sceneH: number;
  worldTop: number;
  folderZ: number[];
  liftHover: number;
}

const DESKTOP: SceneConfig = {
  W: 820,
  H: 270,
  D: 380,
  F: 360,
  tabH: 42,
  tilt: -17,
  perspective: 1800,
  sceneH: 600,
  worldTop: 270,
  folderZ: [140, 74, 8, -58, -124],
  liftHover: 64,
};

const MOBILE: SceneConfig = {
  W: 330,
  H: 196,
  D: 420,
  F: 295,
  tabH: 44,
  tilt: -28,
  perspective: 1150,
  sceneH: 590,
  worldTop: 215,
  folderZ: [164, 88, 12, -64, -140],
  liftHover: 0,
};

/* Depth shading: rear folders sit in the box's shadow */
const depthShade = (idx: number) => `rgba(0,0,0,${0.04 + idx * 0.07})`;

/* -------------------------------------------------------------------------- */
/* Shared box shell: floor, back wall, side walls, rim                         */
/* -------------------------------------------------------------------------- */
function BoxShell({ c }: { c: SceneConfig }) {
  const wall = "absolute border border-white/[0.06]";
  return (
    <>
      {/* Floor */}
      <div
        aria-hidden="true"
        className="absolute"
        style={{
          width: c.W,
          height: c.D,
          left: 0,
          top: c.H - c.D / 2,
          transform: "rotateX(90deg)",
          background: "#0b0b0b",
        }}
      />
      {/* Back wall (inner face) */}
      <div
        aria-hidden="true"
        className={wall}
        style={{
          width: c.W,
          height: c.H,
          left: 0,
          top: 0,
          transform: `translateZ(${-c.D / 2}px)`,
          background: "linear-gradient(to bottom, #262626, #121212 70%)",
        }}
      />
      {/* Left wall */}
      <div
        aria-hidden="true"
        className={wall}
        style={{
          width: c.D,
          height: c.H,
          left: (c.W - c.D) / 2,
          top: 0,
          transform: `rotateY(-90deg) translateZ(${c.W / 2}px)`,
          background: "linear-gradient(to right, #0f0f0f, #1f1f1f)",
        }}
      />
      {/* Right wall */}
      <div
        aria-hidden="true"
        className={wall}
        style={{
          width: c.D,
          height: c.H,
          left: (c.W - c.D) / 2,
          top: 0,
          transform: `rotateY(90deg) translateZ(${c.W / 2}px)`,
          background: "linear-gradient(to left, #0f0f0f, #1f1f1f)",
        }}
      />
      {/* Top rims (wall thickness) */}
      <div
        aria-hidden="true"
        className="absolute"
        style={{
          width: c.W,
          height: 14,
          left: 0,
          top: -7,
          transform: `translateZ(${-c.D / 2 + 7}px) rotateX(90deg)`,
          background: "#2a2a2a",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute"
        style={{
          width: c.D,
          height: 14,
          left: (c.W - c.D) / 2,
          top: -7,
          transform: `rotateY(-90deg) translateZ(${c.W / 2 - 7}px) rotateX(90deg)`,
          background: "#2a2a2a",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute"
        style={{
          width: c.D,
          height: 14,
          left: (c.W - c.D) / 2,
          top: -7,
          transform: `rotateY(90deg) translateZ(${c.W / 2 - 7}px) rotateX(90deg)`,
          background: "#2a2a2a",
        }}
      />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* A single physical folder standing inside the box                            */
/* -------------------------------------------------------------------------- */
function Folder3D({
  folder,
  idx,
  c,
  variant,
  lifted,
  pulling,
  onHover,
  onPull,
  buttonRef,
}: {
  folder: FolderMeta;
  idx: number;
  c: SceneConfig;
  variant: "desktop" | "mobile";
  lifted: boolean;
  pulling: boolean;
  onHover: (id: FolderId | null) => void;
  onPull: (id: FolderId) => void;
  buttonRef?: (el: HTMLButtonElement | null) => void;
}) {
  const reducedMotion = useReducedMotion();
  const inset = variant === "desktop" ? 18 : 12;

  const tabStyle =
    variant === "desktop"
      ? { left: `calc(${idx * 20}% + 4px)`, width: "calc(20% - 8px)" }
      : idx % 2 === 0
        ? { left: 0, width: "66%" }
        : { right: 0, width: "66%" };

  const y = pulling ? -c.F * 0.55 : lifted && !reducedMotion ? -c.liftHover : 0;

  return (
    <m.button
      ref={buttonRef}
      type="button"
      onClick={() => onPull(folder.id)}
      onMouseEnter={() => onHover(folder.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={(e) => {
        if (e.currentTarget.matches(":focus-visible")) onHover(folder.id);
      }}
      onBlur={() => onHover(null)}
      aria-label={`Open ${folder.index} ${folder.label} folder — ${folder.teaser}`}
      initial={false}
      animate={{ y, opacity: pulling ? 0.9 : 1 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : pulling
            ? { duration: 0.32, ease: [0.4, 0, 0.2, 1] }
            : { type: "spring", duration: 0.38, bounce: 0 }
      }
      className={`group absolute cursor-pointer text-left outline-offset-4 ${
        folder.id === "contact" ? "focus-on-dark" : ""
      }`}
      style={{
        left: inset,
        width: c.W - inset * 2,
        height: c.F,
        top: c.H - c.F,
        z: c.folderZ[idx],
        transformStyle: "preserve-3d",
      }}
    >
      {/* Paper sheets peeking out of the folder */}
      <span
        aria-hidden="true"
        className="absolute rounded-t-[3px] border border-obsidian/10 bg-sheet"
        style={{
          top: c.tabH - 12,
          left: variant === "desktop" ? "8%" : "6%",
          right: variant === "desktop" ? "10%" : "8%",
          height: 60,
        }}
      />
      <span
        aria-hidden="true"
        className="absolute rounded-t-[3px] border border-obsidian/10 bg-[#F3F1EC]"
        style={{
          top: c.tabH - 7,
          left: variant === "desktop" ? "14%" : "12%",
          right: variant === "desktop" ? "5%" : "4%",
          height: 60,
        }}
      />

      {/* Folder body (front cover) */}
      <span
        className={`absolute inset-x-0 bottom-0 rounded-t-[6px] ${folder.tabBgClass} ${folder.tabBorderClass}`}
        style={{ top: c.tabH - 2 }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-t-[6px]"
          style={{
            background: `linear-gradient(to bottom, rgba(255,255,255,0.14), rgba(0,0,0,0) 30%), ${depthShade(idx)}`,
          }}
        />
        {variant === "desktop" && (
          <span className="relative block px-5 pt-3">
            <span
              className={`block font-mono text-[11px] font-medium tracking-[0.06em] uppercase transition-opacity duration-200 ${
                idx === 0 || lifted ? "opacity-100" : "opacity-0"
              } ${folder.tabMetaClass}`}
            >
              {folder.documentTitle}
            </span>
            <span
              className={`mt-1 block text-[13px] leading-snug transition-opacity duration-200 ${
                lifted ? "opacity-100" : "opacity-0"
              } ${folder.tabInkClass}`}
            >
              {folder.teaser} →
            </span>
          </span>
        )}
      </span>

      {/* Folder tab ear */}
      <span
        className={`absolute top-0 flex items-center justify-between gap-2 rounded-t-[10px] px-3.5 ${folder.tabBgClass} ${folder.tabInkClass} ${folder.tabBorderClass} border-b-0`}
        style={{ ...tabStyle, height: c.tabH }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-t-[10px]"
          style={{
            background: `linear-gradient(to bottom, rgba(255,255,255,0.16), rgba(0,0,0,0) 60%), ${depthShade(idx)}`,
          }}
        />
        <span className="relative flex items-baseline gap-2">
          <span
            className={`font-mono text-[11px] font-medium tabular-nums ${folder.tabMetaClass}`}
          >
            {folder.index}
          </span>
          <span className="font-display text-[16px] font-bold tracking-[0.06em] uppercase leading-none">
            {folder.label}
          </span>
        </span>
        <span
          className={`relative font-mono text-[10px] tabular-nums ${folder.tabMetaClass}`}
        >
          {variant === "desktop" ? `[${folder.keyHint}]` : folder.mobileStat}
        </span>
      </span>
    </m.button>
  );
}

/* -------------------------------------------------------------------------- */
/* The 3D scene: camera, parallax, box shell, folders, front cover             */
/* -------------------------------------------------------------------------- */
function ArchiveBoxScene({
  c,
  variant,
  onOpenFolder,
  onOpenFullDossier,
  folderButtonRefs,
}: BoxProps & { c: SceneConfig; variant: "desktop" | "mobile" }) {
  const reducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<FolderId | null>(null);
  const [pullingId, setPullingId] = useState<FolderId | null>(null);

  const rotX = useMotionValue(reducedMotion ? c.tilt : c.tilt - 12);
  const rotY = useMotionValue(0);
  const springX = useSpring(rotX, { stiffness: 90, damping: 20 });
  const springY = useSpring(rotY, { stiffness: 90, damping: 20 });

  // Entrance: camera settles down onto the box
  useEffect(() => {
    rotX.set(c.tilt);
  }, [rotX, c.tilt]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || variant === "mobile" || e.pointerType !== "mouse")
      return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotY.set(px * 12);
    rotX.set(c.tilt - py * 5);
  };

  const handlePointerLeave = () => {
    rotY.set(0);
    rotX.set(c.tilt);
  };

  const pull = (id: FolderId) => {
    if (pullingId) return;
    if (reducedMotion) {
      onOpenFolder(id);
      return;
    }
    setPullingId(id);
    window.setTimeout(() => onOpenFolder(id), 300);
  };

  const isDesktop = variant === "desktop";

  return (
    <div
      className="relative mx-auto w-full select-none"
      style={{
        height: c.sceneH,
        perspective: c.perspective,
        perspectiveOrigin: "50% 18%",
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Soft contact shadow on the desk */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-[50%]"
        style={{
          width: c.W * 1.12,
          height: isDesktop ? 90 : 60,
          top: c.worldTop + c.H - (isDesktop ? 36 : 20),
          background:
            "radial-gradient(ellipse at center, rgba(17,17,17,0.32), rgba(17,17,17,0) 70%)",
          filter: "blur(6px)",
        }}
      />

      {/* World */}
      <m.div
        className="absolute"
        style={{
          width: c.W,
          height: c.H,
          left: "50%",
          marginLeft: -c.W / 2,
          top: c.worldTop,
          rotateX: springX,
          rotateY: springY,
          transformStyle: "preserve-3d",
        }}
      >
        <BoxShell c={c} />

        <div
          role="group"
          aria-label="Portfolio section folders"
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          {FOLDERS.map((folder, idx) => (
            <Folder3D
              key={folder.id}
              folder={folder}
              idx={idx}
              c={c}
              variant={variant}
              lifted={hoveredId === folder.id}
              pulling={pullingId === folder.id}
              onHover={setHoveredId}
              onPull={pull}
              buttonRef={
                isDesktop && folderButtonRefs
                  ? (el) => {
                      folderButtonRefs.current[folder.id] = el;
                    }
                  : undefined
              }
            />
          ))}
        </div>

        {/* Front wall = Portfolio cover */}
        <div
          className="absolute inset-0 rounded-b-[6px] text-sheet"
          style={{
            transform: `translateZ(${c.D / 2}px)`,
            background:
              "linear-gradient(to bottom, #1d1d1d 0%, #141414 35%, #0d0d0d 100%)",
            boxShadow:
              "inset 0 2px 0 rgba(255,255,255,0.10), inset 0 -24px 40px rgba(0,0,0,0.35)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Label-holder thumb notch on the rim */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 h-3 w-20 -translate-x-1/2 rounded-b-full bg-[#050505]"
          />

          {/* Polaroid clipped onto the box rim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-10 rotate-[4deg]"
            style={
              isDesktop
                ? { right: 44, top: -46 }
                : { right: 18, top: -40 }
            }
          >
            <BinderClipSvg
              className={`absolute left-1/2 -translate-x-1/2 ${
                isDesktop ? "-top-6 h-9 w-7" : "-top-5 h-7 w-6"
              }`}
            />
            <div
              className={`border border-obsidian/15 bg-sheet p-1 pb-3 shadow-[0_6px_14px_rgba(0,0,0,0.35)] ${
                isDesktop ? "w-[66px]" : "w-[50px]"
              }`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-warm">
                <Image
                  src={PROFILE_IMAGE}
                  alt=""
                  fill
                  sizes="70px"
                  placeholder="blur"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          {isDesktop ? (
            <div className="flex h-full flex-col justify-between px-9 pb-5 pt-7">
              <div className="flex items-start justify-between gap-6 border-b border-sheet/15 pb-4">
                <h1 className="font-display text-[4.25rem] font-bold leading-[0.88] tracking-[-0.02em] text-sheet">
                  PORTFOLIO
                </h1>
                <ArchivalSealSvg className="mr-24 h-[70px] w-[70px] shrink-0 text-crimson" />
              </div>

              <div className="flex items-end justify-between gap-6">
                <div className="min-w-0">
                  <p className="font-sans text-[22px] font-semibold tracking-[-0.015em] text-sheet">
                    {PORTFOLIO_PROFILE.fullName}
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-manila">
                    {PORTFOLIO_PROFILE.roleLine}
                  </p>
                  <p className="mt-2 text-xs text-archival-grey">
                    Credit Risk Analytics Intern, PT Superbank Indonesia ·{" "}
                    {PORTFOLIO_PROFILE.education.institution} (
                    {PORTFOLIO_PROFILE.education.period})
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => pull("projects")}
                    className="focus-on-dark inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-crimson px-4 py-2.5 text-sm font-medium text-sheet transition-colors hover:bg-crimson-dark"
                  >
                    <span>Open Projects</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenFullDossier}
                    className="focus-on-dark inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border border-sheet/20 px-3.5 py-2.5 text-sm font-medium text-sheet transition-colors hover:border-sheet/45 hover:bg-sheet/5"
                  >
                    <Layers
                      className="h-3.5 w-3.5 text-manila"
                      aria-hidden="true"
                    />
                    <span>View All</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-sheet/12 pt-3 text-[11px] text-archival-grey">
                <div className="flex flex-wrap gap-x-4">
                  {PORTFOLIO_PROFILE.institutions.map((org) => (
                    <span key={org}>{org}</span>
                  ))}
                </div>
                <a
                  href={PORTFOLIO_PROFILE.links.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-on-dark inline-flex shrink-0 items-center gap-1 font-mono text-sheet transition-colors hover:text-manila"
                >
                  <span>CV &amp; Docs</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col justify-between px-5 pb-4 pt-5">
              <div className="flex items-start justify-between gap-3 border-b border-sheet/15 pb-3">
                <h1 className="font-display text-[2.9rem] font-bold leading-[0.88] tracking-[-0.02em] text-sheet">
                  PORTFOLIO
                </h1>
              </div>
              <div>
                <p className="font-sans text-[15px] font-semibold leading-snug text-sheet">
                  {PORTFOLIO_PROFILE.fullName}
                </p>
                <p className="mt-1 text-[11px] font-medium leading-snug text-manila">
                  {PORTFOLIO_PROFILE.roleLine}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 text-[10px] text-archival-grey">
                <span>PT Superbank Indonesia · President University</span>
                <ArchivalSealSvg className="h-9 w-9 shrink-0 text-crimson" />
              </div>
            </div>
          )}
        </div>
      </m.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Public stage                                                               */
/* -------------------------------------------------------------------------- */
export function PortfolioBoxStage({
  onOpenFolder,
  onOpenFullDossier,
  folderButtonRefs,
}: BoxProps) {
  return (
    <div className="mx-auto flex min-h-[calc(100dvh-56px)] w-full max-w-6xl flex-col items-center justify-center overflow-x-clip px-4 pb-8 sm:px-6">
      {/* Desktop / tablet: wide box with staggered tabs */}
      <div className="hidden w-full md:block">
        <div className="origin-top md:scale-[0.84] lg:scale-100">
          <ArchiveBoxScene
            c={DESKTOP}
            variant="desktop"
            onOpenFolder={onOpenFolder}
            onOpenFullDossier={onOpenFullDossier}
            folderButtonRefs={folderButtonRefs}
          />
        </div>
        <p className="-mt-6 text-center font-mono text-xs text-graphite md:-mt-20 lg:-mt-6">
          Hover a folder to lift it out of the box · Click to open · Press{" "}
          <span className="text-obsidian">1–5</span>
        </p>
      </div>

      {/* Mobile: deep drawer seen from above */}
      <div className="w-full md:hidden">
        <div className="origin-top max-[360px]:scale-[0.9]">
          <ArchiveBoxScene
            c={MOBILE}
            variant="mobile"
            onOpenFolder={onOpenFolder}
            onOpenFullDossier={onOpenFullDossier}
          />
        </div>
        <div className="relative z-20 mt-4 flex items-center justify-between px-1 text-xs text-graphite">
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
        <p className="mt-3 text-center font-mono text-[11px] text-graphite">
          Tap a folder to pull it out of the box
        </p>
      </div>
    </div>
  );
}
