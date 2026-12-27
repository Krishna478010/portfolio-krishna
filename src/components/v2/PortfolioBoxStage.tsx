"use client";

import { useEffect, useState, type RefObject } from "react";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowRight, Layers, X } from "lucide-react";
import { FOLDERS, getFolderMeta, type FolderId, type FolderMeta } from "@/data/folders";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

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
  W: 850,
  H: 368,
  D: 370,
  F: 478,
  tabH: 44,
  tilt: -18,
  perspective: 1950,
  sceneH: 590,
  worldTop: 170,
  folderZ: [136, 70, 4, -62, -128],
  liftHover: 108,
};

const MOBILE: SceneConfig = {
  W: 318,
  H: 256,
  D: 290,
  F: 360,
  tabH: 42,
  tilt: -24,
  perspective: 1400,
  sceneH: 542,
  worldTop: 190,
  folderZ: [108, 54, 0, -54, -108],
  liftHover: 72,
};

/* Uniform folder tone: 01 = 03 = 05 (burgundy) and 02 = 04 (cream) */

/* -------------------------------------------------------------------------- */
/* Shared box shell: floor, back wall, side walls, matte board thickness rims */
/* -------------------------------------------------------------------------- */
function BoxShell({ c }: { c: SceneConfig }) {
  return (
    <>
      {/* Box Interior Floor */}
      <div
        aria-hidden="true"
        className="absolute"
        style={{
          width: c.W,
          height: c.D,
          left: 0,
          top: c.H - c.D / 2,
          transform: "rotateX(90deg)",
          background:
            "radial-gradient(ellipse at center, #5e4835 0%, #433223 100%)",
        }}
      />

      {/* Back Inner Wall (shaded naturally inside the box) */}
      <div
        aria-hidden="true"
        className="absolute overflow-hidden"
        style={{
          width: c.W,
          height: c.H,
          left: 0,
          top: 0,
          transform: `translateZ(${-c.D / 2}px)`,
          background:
            "linear-gradient(to bottom, #bca488 0%, #8f775d 45%, #5f4b38 100%)",
          boxShadow: "inset 0 2px 10px rgba(36, 20, 10, 0.25)",
        }}
      >
        <span className="cardstock-grain absolute inset-0 opacity-70" />
      </div>

      {/* Left Inner/Outer Wall */}
      <div
        aria-hidden="true"
        className="absolute overflow-hidden"
        style={{
          width: c.D,
          height: c.H,
          left: (c.W - c.D) / 2,
          top: 0,
          transform: `rotateY(-90deg) translateZ(${c.W / 2}px)`,
          background:
            "linear-gradient(to right, #b69e82 0%, #d5c3a8 58%, #e4d5be 100%)",
          boxShadow: "inset 0 1px 0 rgba(255, 251, 244, 0.55)",
        }}
      >
        <span className="cardstock-grain absolute inset-0 opacity-60" />
      </div>

      {/* Right Inner/Outer Wall */}
      <div
        aria-hidden="true"
        className="absolute overflow-hidden"
        style={{
          width: c.D,
          height: c.H,
          left: (c.W - c.D) / 2,
          top: 0,
          transform: `rotateY(90deg) translateZ(${c.W / 2}px)`,
          background:
            "linear-gradient(to left, #a99074 0%, #cbb79b 58%, #d9c7ad 100%)",
          boxShadow: "inset 0 1px 0 rgba(255, 251, 244, 0.45)",
        }}
      >
        <span className="cardstock-grain absolute inset-0 opacity-60" />
      </div>

      {/* Top Board Thickness Rims (12px realistic laminated board edge, no cartoon dark outline) */}
      <div
        aria-hidden="true"
        className="absolute"
        style={{
          width: c.W,
          height: 12,
          left: 0,
          top: -6,
          transform: `translateZ(${-c.D / 2 + 6}px) rotateX(90deg)`,
          background: "linear-gradient(to bottom, #f9f2e6, #e8dbc7)",
          boxShadow: "inset 0 0 0 1px rgba(110, 80, 60, 0.22)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute"
        style={{
          width: 12,
          height: c.D - 12,
          left: 0,
          top: -(c.D - 12) / 2,
          transform: "translateZ(6px) rotateX(90deg)",
          background: "linear-gradient(to right, #f7efe2, #e5d7c1)",
          boxShadow: "inset 0 0 0 1px rgba(110, 80, 60, 0.20)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute"
        style={{
          width: 12,
          height: c.D - 12,
          left: c.W - 12,
          top: -(c.D - 12) / 2,
          transform: "translateZ(6px) rotateX(90deg)",
          background: "linear-gradient(to left, #efe3d0, #dfd0b8)",
          boxShadow: "inset 0 0 0 1px rgba(110, 80, 60, 0.22)",
        }}
      />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* A single physical die-cut archival folder standing inside the box           */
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
  onMobileTap,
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
  onMobileTap?: (id: FolderId) => void;
  buttonRef?: (el: HTMLButtonElement | null) => void;
}) {
  const reducedMotion = useReducedMotion();
  const inset = variant === "desktop" ? 16 : 12;

  const tabStyle =
    variant === "desktop"
      ? { left: `calc(${idx * 20}% + 2px)`, width: "calc(20% - 4px)" }
      : idx % 2 === 0
        ? { left: 0, width: "68%" }
        : { right: 0, width: "68%" };

  const y = pulling ? -c.F * 0.55 : lifted ? -c.liftHover : 0;

  return (
    <m.button
      ref={buttonRef}
      type="button"
      onClick={() => {
        if (variant === "mobile" && onMobileTap) {
          onMobileTap(folder.id);
        } else {
          onPull(folder.id);
        }
      }}
      onMouseEnter={() => {
        if (variant === "desktop") onHover(folder.id);
      }}
      onMouseLeave={() => {
        if (variant === "desktop") onHover(null);
      }}
      onFocus={(e) => {
        if (variant === "desktop" && e.currentTarget.matches(":focus-visible"))
          onHover(folder.id);
      }}
      onBlur={() => {
        if (variant === "desktop") onHover(null);
      }}
      aria-label={`Open ${folder.index} ${folder.label} folder — ${folder.hoverHeadline.replace(" →", "")}`}
      initial={false}
      animate={{ y, opacity: pulling ? 0.92 : 1 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : pulling
            ? { duration: 0.32, ease: [0.4, 0, 0.2, 1] }
            : { type: "spring", duration: 0.36, bounce: 0 }
      }
      className="focus-folder-root group pointer-events-none absolute text-left focus:outline-none focus-visible:outline-none"
      style={{
        left: inset,
        width: c.W - inset * 2,
        height: c.F,
        top: c.H - c.F,
        z: c.folderZ[idx],
      }}
    >
      {/* Crisp white document sheets tucked naturally inside each folder */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute rounded-t-[2px] bg-[#fdfbf7] shadow-[0_-1px_3px_rgba(38,18,12,0.16)]"
        style={{
          top: c.tabH - 14,
          left: variant === "desktop" ? "7%" : "6%",
          right: variant === "desktop" ? "11%" : "8%",
          height: 68,
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.95), 0 -1px 3px rgba(38,18,12,0.14)",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute rounded-t-[2px] bg-[#f4efe5]"
        style={{
          top: c.tabH - 8,
          left: variant === "desktop" ? "13%" : "11%",
          right: variant === "desktop" ? "5%" : "4%",
          height: 64,
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.85), 0 -1px 2px rgba(38,18,12,0.12)",
        }}
      />

      {/* Folder Body (matte textured heavy 350gsm cardstock with crisp edge bevel) */}
      <span
        className={`pointer-events-auto cursor-pointer absolute inset-x-0 bottom-0 overflow-hidden rounded-t-[4px] ${folder.boxBgClass}`}
        style={{
          top: c.tabH - 1,
          boxShadow: folder.isDarkBoxSurface
            ? "inset 0 1.5px 0 rgba(255, 224, 214, 0.34), inset 0 -1px 0 rgba(36, 8, 6, 0.45), 0 -5px 14px rgba(34, 10, 8, 0.32)"
            : "inset 0 1.5px 0 rgba(255, 255, 255, 0.96), inset 0 -1px 0 rgba(120, 92, 68, 0.22), 0 -5px 14px rgba(48, 28, 16, 0.20)",
        }}
      >
        {/* Matte paper grain + directional lighting */}
        <span
          aria-hidden="true"
          className="cardstock-grain pointer-events-none absolute inset-0 opacity-75"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,250,240,0.06) 0%, rgba(28,8,6,0.06) 100%)",
          }}
        />
        {variant === "desktop" && (
          <span className="relative block px-6 pt-3">
            <span
              className={`block font-mono text-[11px] font-medium tracking-[0.06em] uppercase transition-opacity duration-200 ${
                idx === 0 || lifted ? "opacity-100" : "opacity-0"
              } ${folder.boxMetaClass}`}
            >
              {folder.hoverLabel}
            </span>
            <span
              className={`mt-1 block font-sans text-[14.5px] font-semibold leading-snug transition-opacity duration-200 ${
                lifted ? "opacity-100" : "opacity-0"
              } ${folder.boxInkClass}`}
            >
              {folder.hoverHeadline}
            </span>
            <span
              className={`mt-1 block max-w-[78ch] font-sans text-[12.5px] leading-[1.45] transition-opacity duration-200 ${
                lifted ? "opacity-100" : "opacity-0"
              } ${folder.boxDescClass}`}
            >
              {folder.hoverDescription}
            </span>
          </span>
        )}
        {variant === "mobile" && (
          <span className="relative block px-3.5 pt-2">
            <span
              className={`block font-mono text-[9.5px] font-medium tracking-[0.06em] uppercase transition-opacity duration-200 ${
                lifted ? "opacity-100" : "opacity-0"
              } ${folder.boxMetaClass}`}
            >
              {folder.hoverLabel}
            </span>
            <span
              className={`mt-0.5 block font-sans text-[12.5px] font-semibold leading-snug transition-opacity duration-200 ${
                lifted ? "opacity-100" : "opacity-0"
              } ${folder.boxInkClass}`}
            >
              {folder.hoverHeadline}
            </span>
          </span>
        )}
      </span>

      {/* Authentic Die-Cut Slanted Folder Tab Ear with 350gsm Bevel */}
      <span
        className={`focus-folder-tab folder-ear-cut pointer-events-auto cursor-pointer absolute top-0 z-10 flex justify-between overflow-hidden ${
          variant === "desktop"
            ? "items-center gap-2 px-4"
            : "items-start gap-1.5 px-3 pt-1.5"
        } ${folder.boxBgClass} ${folder.boxInkClass}`}
        style={{
          ...tabStyle,
          height: c.tabH,
          boxShadow: folder.isDarkBoxSurface
            ? "inset 0 2px 0 rgba(255, 228, 218, 0.36)"
            : "inset 0 2px 0 rgba(255, 255, 255, 0.98)",
        }}
      >
        <span
          aria-hidden="true"
          className="cardstock-grain pointer-events-none absolute inset-0 opacity-75"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,250,240,0.08), rgba(38,14,10,0) 65%)",
          }}
        />
        <span
          className={`relative flex items-baseline ${
            variant === "desktop" ? "gap-2" : "gap-1.5 whitespace-nowrap"
          }`}
        >
          <span
            className={`font-mono text-[11px] font-medium tabular-nums ${folder.boxMetaClass}`}
          >
            {folder.index}
          </span>
          <span
            className={`font-display font-bold tracking-[0.06em] uppercase leading-none whitespace-nowrap ${
              variant === "desktop" ? "text-[16px]" : "text-[13.5px]"
            }`}
          >
            {folder.label}
          </span>
        </span>
        {variant === "mobile" && (
          <span
            className={`relative font-mono text-[9.5px] whitespace-nowrap tabular-nums ${folder.boxMetaClass}`}
          >
            {lifted ? "Tap again" : "Tap"}
          </span>
        )}
      </span>
    </m.button>
  );
}

/* -------------------------------------------------------------------------- */
/* The 3D scene: camera, parallax, tactile cardstock box, folders, cover       */
/* -------------------------------------------------------------------------- */
function ArchiveBoxScene({
  c,
  variant,
  onOpenFolder,
  onOpenFullDossier,
  folderButtonRefs,
  mobilePeekId,
  onMobilePeekChange,
}: BoxProps & {
  c: SceneConfig;
  variant: "desktop" | "mobile";
  mobilePeekId?: FolderId | null;
  onMobilePeekChange?: (id: FolderId | null) => void;
}) {
  const reducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<FolderId | null>(null);
  const [pullingId, setPullingId] = useState<FolderId | null>(null);

  const rotX = useMotionValue(reducedMotion ? c.tilt : c.tilt - 10);
  const rotY = useMotionValue(0);
  const springX = useSpring(rotX, { stiffness: 90, damping: 20 });
  const springY = useSpring(rotY, { stiffness: 90, damping: 20 });

  useEffect(() => {
    rotX.set(c.tilt);
  }, [rotX, c.tilt]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || variant === "mobile" || e.pointerType !== "mouse")
      return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotY.set(px * 10);
    rotX.set(c.tilt - py * 4.5);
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

  const handleMobileTap = (id: FolderId) => {
    if (mobilePeekId === id) {
      pull(id);
    } else {
      onMobilePeekChange?.(id);
    }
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
      {/* Two-layer grounded physical desk shadow (ambient + tight contact occlusion) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-[50%]"
        style={{
          width: c.W * 1.14,
          height: isDesktop ? 84 : 56,
          top: c.worldTop + c.H - (isDesktop ? 26 : 16),
          background:
            "radial-gradient(ellipse at center, rgba(58, 36, 22, 0.24) 0%, rgba(58, 36, 22, 0.08) 48%, rgba(58, 36, 22, 0) 74%)",
          filter: "blur(10px)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-[50%]"
        style={{
          width: c.W * 0.98,
          height: isDesktop ? 22 : 16,
          top: c.worldTop + c.H - (isDesktop ? 6 : 4),
          background:
            "radial-gradient(ellipse at center, rgba(44, 24, 14, 0.34) 0%, rgba(44, 24, 14, 0) 75%)",
          filter: "blur(3px)",
        }}
      />

      {/* 3D World */}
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
              lifted={
                variant === "mobile"
                  ? mobilePeekId === folder.id
                  : hoveredId === folder.id
              }
              pulling={pullingId === folder.id}
              onHover={setHoveredId}
              onPull={pull}
              onMobileTap={variant === "mobile" ? handleMobileTap : undefined}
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

        {/* Front Wall = Handcrafted Matte Linen Archival Storage Box */}
        <div
          className="absolute inset-0 overflow-hidden rounded-b-[4px] text-oxblood-ink"
          style={{
            transform: `translateZ(${c.D / 2}px)`,
            background:
              "linear-gradient(175deg, #f7f0e4 0%, #ede1ce 48%, #e1cfb5 100%)",
            boxShadow:
              "inset 0 2px 0 rgba(255, 253, 248, 0.95), inset 0 -18px 34px rgba(84, 54, 34, 0.14), inset 14px 0 22px -18px rgba(84, 54, 34, 0.22), inset -14px 0 22px -18px rgba(84, 54, 34, 0.22), 0 0 0 1px rgba(122, 92, 68, 0.28)",
          }}
        >
          {/* Matte cardstock paper grain overlay */}
          <span
            aria-hidden="true"
            className="cardstock-grain pointer-events-none absolute inset-0 opacity-80"
          />

          {/* Subtle physical box fold-crease lines along left & right edges */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-3.5 w-px bg-gradient-to-b from-white/50 via-[#9d8267]/20 to-[#9d8267]/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-3.5 w-px bg-gradient-to-b from-white/40 via-[#9d8267]/20 to-[#9d8267]/25"
          />

          {/* Recessed die-cut thumb notch on the top box lip */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 h-3 w-20 -translate-x-1/2 rounded-b-full bg-[#6b4f3a]/85 shadow-[inset_0_2px_4px_rgba(32,16,8,0.55),0_1px_0_rgba(255,252,245,0.75)]"
          />

          {isDesktop ? (
            <div className="relative flex h-full flex-col justify-between px-10 pb-7 pt-7">
              {/* Subtle archival corner reinforcement ticks (bottom left & right) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-[#8c6b50]/35 shadow-[-1px_1px_0_rgba(255,252,246,0.65)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-[#8c6b50]/35 shadow-[1px_1px_0_rgba(255,252,246,0.65)]"
              />

              {/* Raised 3D Letterpress Title + Debossed Crease Groove */}
              <div className="pb-4">
                <h1 className="text-emboss-title font-display text-[4.55rem] font-bold leading-[0.88] tracking-[-0.02em] text-oxblood-ink">
                  PORTFOLIO
                </h1>
                <div
                  aria-hidden="true"
                  className="mt-4 h-[2px] w-full bg-gradient-to-r from-[#7d5d45]/35 via-[#7d5d45]/25 to-[#7d5d45]/35 shadow-[0_1px_0_rgba(255,253,248,0.88)]"
                />
              </div>

              {/* Subtle recessed archival box label-slot handle in center */}
              <div
                aria-hidden="true"
                className="mx-auto flex h-8 w-44 items-center justify-center rounded-[3px] border border-[#8a6a50]/35 bg-[#e5d5bc]/70 shadow-[inset_0_2px_5px_rgba(64,38,22,0.18),0_1px_0_rgba(255,252,246,0.8)]"
              >
                <span className="h-1.5 w-16 rounded-full bg-[#6d4f3a]/35 shadow-[inset_0_1px_2px_rgba(36,18,10,0.45)]" />
              </div>

              <div className="flex items-end justify-between gap-6">
                <div className="min-w-0">
                  <p className="text-letterpress-ink font-sans text-[22px] font-semibold leading-snug tracking-[-0.015em] text-oxblood-ink">
                    {PORTFOLIO_PROFILE.fullName}
                  </p>
                  <p className="text-letterpress-ink mt-1.5 text-[14px] font-medium leading-snug text-oxblood-lit">
                    {PORTFOLIO_PROFILE.currentPositionLine}
                  </p>
                  <p className="text-letterpress-ink mt-1.5 text-[13px] leading-snug text-oxblood">
                    {PORTFOLIO_PROFILE.interestsLine}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <button
                    type="button"
                    onClick={() => pull("projects")}
                    className="focus-on-cream inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-gradient-to-b from-[#872622] to-[#711d1a] px-4 py-2.5 text-sm font-medium text-linen shadow-[inset_0_1px_0_rgba(255,232,222,0.32),0_1.5px_0_#440e0d,0_4px_8px_rgba(58,18,12,0.22)] transition-all hover:from-[#922a26] hover:to-[#79201d] active:translate-y-[1px]"
                  >
                    <span>Open Projects</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenFullDossier}
                    className="focus-on-cream text-letterpress-ink inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border border-[#7c5c44]/50 bg-gradient-to-b from-[#faf4e8] to-[#ede0cc] px-3.5 py-2.5 text-sm font-medium text-oxblood-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_1.5px_0_#c4ad8f,0_3px_6px_rgba(62,38,20,0.12)] transition-all hover:from-[#fffaf0] hover:to-[#f2e6d3] active:translate-y-[1px]"
                  >
                    <Layers
                      className="h-3.5 w-3.5 text-burgundy"
                      aria-hidden="true"
                    />
                    <span>View All</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="relative flex h-full flex-col justify-between px-5 pb-4 pt-4">
              <div className="pb-2">
                <h1 className="text-emboss-title font-display text-[2.65rem] font-bold leading-[0.88] tracking-[-0.02em] text-oxblood-ink">
                  PORTFOLIO
                </h1>
                <div
                  aria-hidden="true"
                  className="mt-2 h-[1.5px] w-full bg-[#7d5d45]/30 shadow-[0_1px_0_rgba(255,253,248,0.85)]"
                />
              </div>

              <div>
                <p className="text-letterpress-ink font-sans text-[15.5px] font-semibold leading-snug text-oxblood-ink">
                  {PORTFOLIO_PROFILE.fullName}
                </p>
                <p className="text-letterpress-ink mt-1 text-[12.5px] font-medium leading-snug text-oxblood-lit">
                  {PORTFOLIO_PROFILE.currentPositionLine}
                </p>
                <p className="text-letterpress-ink mt-1 text-[11px] leading-snug text-oxblood">
                  {PORTFOLIO_PROFILE.interestsLine}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => pull("projects")}
                  className="focus-on-cream inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[4px] bg-gradient-to-b from-[#872622] to-[#711d1a] px-3 py-2 text-xs font-medium text-linen shadow-[inset_0_1px_0_rgba(255,232,222,0.32),0_1.5px_0_#440e0d] active:translate-y-[1px]"
                >
                  <span>Open Projects</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenFullDossier}
                  className="focus-on-cream inline-flex cursor-pointer items-center justify-center gap-1 rounded-[4px] border border-[#7c5c44]/50 bg-gradient-to-b from-[#faf4e8] to-[#ede0cc] px-3 py-2 text-xs font-medium text-oxblood-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_1.5px_0_#c4ad8f] active:translate-y-[1px]"
                >
                  <Layers
                    className="h-3.5 w-3.5 text-burgundy"
                    aria-hidden="true"
                  />
                  <span>All</span>
                </button>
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
  const [mobilePeekId, setMobilePeekId] = useState<FolderId | null>(null);
  const peekedFolder = mobilePeekId ? getFolderMeta(mobilePeekId) : null;

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-108px)] w-full max-w-6xl flex-col items-center justify-center overflow-x-clip px-4 pb-6 sm:px-6 min-[375px]:min-h-[calc(100dvh-64px)]">
      {/* Desktop / tablet: centered tactile 3D archival box with tall folders */}
      <div className="hidden w-full md:block">
        <div className="origin-top md:h-[495px] md:scale-[0.75] lg:h-auto lg:scale-100">
          <ArchiveBoxScene
            c={DESKTOP}
            variant="desktop"
            onOpenFolder={onOpenFolder}
            onOpenFullDossier={onOpenFullDossier}
            folderButtonRefs={folderButtonRefs}
          />
        </div>
      </div>

      {/* Mobile: Tactile Tap-to-Lift 3D Box + Interactive Folder Preview Card */}
      <div className="w-full max-w-[390px] md:hidden">
        <div className="origin-top max-[368px]:h-[440px] max-[368px]:scale-[0.88]">
          <ArchiveBoxScene
            c={MOBILE}
            variant="mobile"
            onOpenFolder={onOpenFolder}
            onOpenFullDossier={onOpenFullDossier}
            mobilePeekId={mobilePeekId}
            onMobilePeekChange={setMobilePeekId}
          />
        </div>

        {/* Pulled Folder Preview Card on Touch Devices (replaces hover seamlessly) */}
        <div className="relative z-20 mt-3">
          {peekedFolder ? (
            <m.div
              key={peekedFolder.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`rounded-[8px] p-4 shadow-[0_8px_20px_rgba(48,26,14,0.14)] ${peekedFolder.boxBgClass} ${peekedFolder.boxInkClass} ${peekedFolder.boxBorderClass}`}
            >
              <div className="flex items-start justify-between gap-2">
                <p
                  className={`font-mono text-[10.5px] font-medium tracking-[0.06em] uppercase ${peekedFolder.boxMetaClass}`}
                >
                  {peekedFolder.hoverLabel}
                </p>
                <button
                  type="button"
                  onClick={() => setMobilePeekId(null)}
                  aria-label="Close folder preview"
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full opacity-75 transition-opacity hover:opacity-100 ${peekedFolder.boxInkClass}`}
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-1 font-sans text-[15px] font-semibold leading-snug">
                {peekedFolder.hoverHeadline}
              </p>
              <p
                className={`mt-1 text-xs leading-relaxed ${peekedFolder.boxDescClass}`}
              >
                {peekedFolder.hoverDescription}
              </p>

              <button
                type="button"
                onClick={() => onOpenFolder(peekedFolder.id)}
                className={`mt-3.5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[5px] px-4 py-2.5 text-xs font-semibold transition-opacity active:opacity-90 ${
                  peekedFolder.isDarkBoxSurface
                    ? "bg-linen text-oxblood-ink"
                    : "bg-burgundy text-linen"
                }`}
              >
                <span>Open {peekedFolder.label}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </m.div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-1.5 px-1">
              {FOLDERS.map((folder) => (
                <button
                  key={folder.id}
                  type="button"
                  onClick={() => setMobilePeekId(folder.id)}
                  className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-full px-3 py-1 font-display text-xs font-bold tracking-[0.05em] uppercase shadow-[0_1px_3px_rgba(48,26,14,0.10)] transition-transform active:scale-95 ${folder.boxBgClass} ${folder.boxInkClass} ${folder.boxBorderClass}`}
                >
                  <span className="font-mono text-[10px] opacity-80">
                    {folder.index}
                  </span>
                  <span>{folder.shortLabel}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
