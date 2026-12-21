"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import {
  VISUAL_PROJECTS,
  type ArchiveCategory,
  type ProjectImage,
  type VisualProject,
} from "@/data/portfolio";
import { PROJECT_IMAGE_MAP } from "@/data/projectImages";

const CATEGORIES: ArchiveCategory[] = [
  "All",
  "BI Dashboards",
  "Machine Learning & Web",
  "UI/UX Design",
];

interface LightboxPayload {
  title: string;
  image: ProjectImage;
}

function TearsheetCard({
  project,
  indexLabel,
  eager,
  onInspect,
}: {
  project: VisualProject;
  indexLabel: string;
  eager: boolean;
  onInspect: (payload: LightboxPayload) => void;
}) {
  const [imageIdx, setImageIdx] = useState(0);
  const currentImage = project.images[imageIdx] ?? project.images[0];
  const isPortrait = currentImage.orientation === "portrait";

  return (
    <article className="flex flex-col border-t border-obsidian/20 pt-6">
      {/* Archival Plate Header */}
      <div className="mb-3 flex items-baseline justify-between gap-3 font-mono text-xs text-graphite">
        <span className="font-semibold text-obsidian">{indexLabel}</span>
        <span>
          {project.category} ·{" "}
          <span className="tabular-nums">{project.period}</span>
        </span>
      </div>

      {/* Image Specimen Frame with Static Blur & Instant Multi-View Swap */}
      <div className="group relative aspect-[16/10] w-full overflow-hidden border border-obsidian/15 bg-warm">
        {project.images.map((img, idx) => {
          const staticAsset = PROJECT_IMAGE_MAP[img.src];
          const isActive = idx === imageIdx;
          return (
            <div
              key={img.src}
              className={`absolute inset-0 transition-opacity duration-200 ${
                isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
              }`}
              aria-hidden={!isActive}
            >
              {isPortrait ? (
                <div className="flex h-full w-full items-center justify-center bg-warm p-4">
                  <div className="relative aspect-[9/19] h-full overflow-hidden border border-obsidian/15 bg-sheet shadow-sm">
                    {staticAsset ? (
                      <Image
                        src={staticAsset}
                        alt={img.alt}
                        fill
                        placeholder="blur"
                        loading={eager ? "eager" : "lazy"}
                        decoding="async"
                        sizes="(max-width: 768px) 60vw, 240px"
                        className="object-cover object-top"
                      />
                    ) : (
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 768px) 60vw, 240px"
                        className="object-cover object-top"
                      />
                    )}
                  </div>
                </div>
              ) : staticAsset ? (
                <Image
                  src={staticAsset}
                  alt={img.alt}
                  fill
                  placeholder="blur"
                  loading={eager ? "eager" : "lazy"}
                  decoding="async"
                  sizes="(max-width: 640px) calc(100vw - 2.5rem), (max-width: 1024px) 50vw, 540px"
                  className="object-cover object-top"
                />
              ) : (
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) calc(100vw - 2.5rem), (max-width: 1024px) 50vw, 540px"
                  className="object-cover object-top"
                />
              )}
            </div>
          );
        })}

        {/* Inspect Full Resolution Button */}
        <button
          type="button"
          onClick={() => onInspect({ title: project.title, image: currentImage })}
          aria-label={`Inspect ${project.title} screenshot in full view`}
          className="no-print focus-on-dark absolute bottom-2.5 right-2.5 z-20 inline-flex cursor-pointer items-center gap-1.5 border border-sheet/25 bg-obsidian/88 px-2.5 py-1.5 font-mono text-[11px] text-sheet transition-colors hover:bg-crimson"
        >
          <Maximize2 className="h-3 w-3" aria-hidden="true" />
          <span>Inspect</span>
        </button>
      </div>

      {/* Multi-View Switcher (Sales & Revenue, Academic Analytics) */}
      {project.images.length > 1 && (
        <div className="no-print mt-3 flex items-center gap-4 text-xs">
          {project.images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setImageIdx(idx)}
              className={`cursor-pointer border-b-2 pb-0.5 font-mono transition-colors ${
                idx === imageIdx
                  ? "border-crimson font-semibold text-obsidian"
                  : "border-transparent text-graphite hover:text-obsidian"
              }`}
            >
              {img.label}
            </button>
          ))}
        </div>
      )}

      {/* Title & Editorial Details */}
      <h4 className="mt-4 font-sans text-lg font-semibold leading-snug text-obsidian">
        {project.title}
      </h4>

      <p className="mt-2 text-sm leading-[1.68] text-graphite">
        {project.summary}
      </p>

      <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-obsidian">
        {project.highlights.map((item) => (
          <li key={item} className="flex gap-2.5">
            <span className="select-none text-graphite" aria-hidden="true">
              —
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Clean Inline Stack & Explicit Links */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-3.5 text-xs">
        <span className="font-mono text-graphite">
          {project.stack.join(" · ")}
        </span>
        <div className="flex items-center gap-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-obsidian underline decoration-rule-strong hover:text-crimson hover:decoration-crimson"
            >
              <span>Inspect code on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {project.docsUrl && (
            <a
              href={project.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-graphite hover:text-obsidian"
            >
              <span>Drive docs</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsArchiveClient() {
  const [activeCategory, setActiveCategory] = useState<ArchiveCategory>("All");
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const visibleProjects =
    activeCategory === "All"
      ? VISUAL_PROJECTS
      : VISUAL_PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightbox) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightbox]);

  const countFor = (cat: ArchiveCategory) =>
    cat === "All"
      ? VISUAL_PROJECTS.length
      : VISUAL_PROJECTS.filter((p) => p.category === cat).length;

  return (
    <div>
      {/* Header + Category Filter Strip */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold text-crimson uppercase">
            Sub-Sheet 3B · Documented Visual Tearsheets
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-obsidian uppercase sm:text-3xl">
            Dashboards, Web Apps &amp; UI Systems
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Filter visual projects by discipline"
          className="no-print flex flex-wrap gap-x-5 gap-y-2"
        >
          {CATEGORIES.map((category) => {
            const isSelected = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer border-b-2 pb-1 text-sm transition-colors ${
                  isSelected
                    ? "border-crimson font-semibold text-obsidian"
                    : "border-transparent text-graphite hover:text-obsidian"
                }`}
              >
                <span>{category}</span>{" "}
                <span className="font-mono text-xs tabular-nums opacity-75">
                  ({countFor(category)})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column Editorial Specimen Grid */}
      <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
        {visibleProjects.map((project, idx) => (
          <TearsheetCard
            key={project.id}
            project={project}
            indexLabel={`FIG. 0${idx + 1}`}
            eager={idx < 2}
            onInspect={setLightbox}
          />
        ))}
      </div>

      {/* Native Accessible <dialog> Lightbox (Handles Escape independently of Workspace) */}
      <dialog
        ref={dialogRef}
        onClose={() => setLightbox(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setLightbox(null);
        }}
        aria-label={lightbox ? `${lightbox.title} full resolution preview` : "Image preview"}
        className="archival-dialog m-auto max-h-[90vh] w-[min(94vw,1080px)] overflow-hidden border border-obsidian bg-sheet p-0 text-obsidian shadow-archival-box"
      >
        {lightbox && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-rule bg-obsidian px-5 py-3.5 text-sheet">
              <div className="min-w-0">
                <p className="truncate font-sans text-sm font-semibold">
                  {lightbox.title}
                </p>
                <p className="font-mono text-[11px] text-manila">
                  {lightbox.image.label}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close full resolution preview"
                className="focus-on-dark inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-sheet/25 text-sheet transition-colors hover:bg-crimson"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-warm p-4 sm:p-6">
              <div className="relative h-[68vh] w-full">
                {PROJECT_IMAGE_MAP[lightbox.image.src] ? (
                  <Image
                    src={PROJECT_IMAGE_MAP[lightbox.image.src]}
                    alt={lightbox.image.alt}
                    fill
                    placeholder="blur"
                    sizes="92vw"
                    className="object-contain"
                  />
                ) : (
                  <Image
                    src={lightbox.image.src}
                    alt={lightbox.image.alt}
                    fill
                    sizes="92vw"
                    className="object-contain"
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
