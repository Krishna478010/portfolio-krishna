"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import {
  TEXT_ARCHIVE_PROJECTS,
  VISUAL_PROJECTS,
  type ArchiveCategory,
  type ProjectImage,
} from "@/data/portfolio";
import { PROJECT_IMAGE_MAP } from "@/data/projectImages";

const CATEGORIES: ArchiveCategory[] = [
  "All",
  "BI Dashboards",
  "Machine Learning & Web",
  "UI/UX Design",
];

interface UnifiedProject {
  id: string;
  title: string;
  organization?: string;
  period: string;
  sortKey: number;
  category: Exclude<ArchiveCategory, "All">;
  summary: string;
  highlights?: string[];
  stack: string[];
  images?: ProjectImage[];
  githubUrl?: string;
  docsUrl?: string;
}

const SORT_ORDER: Record<string, number> = {
  "world-economy-tourism": 2025072,
  "kalbio-ops-dashboard": 2025071,
  "sales-revenue-looker": 2025070,
  "covid-mortality-tableau": 2025060,
  "academic-analytics": 2025050,
  "mushroom-classification": 2025042,
  "palmer-penguins-modeling": 2025041,
  "resound-music-ui": 2025010,
  "skyfleet-ticketing-ui": 2024100,
  "wellboost-fitness-ui": 2024090,
};

function mapArchiveCategory(raw: string): Exclude<ArchiveCategory, "All"> {
  if (raw === "BI Dashboards" || raw === "Operations BI") return "BI Dashboards";
  if (raw === "UI/UX Design") return "UI/UX Design";
  return "Machine Learning & Web";
}

interface LightboxPayload {
  title: string;
  image: ProjectImage;
}

function ProjectCard({
  project,
  eager,
  onInspect,
}: {
  project: UnifiedProject;
  eager: boolean;
  onInspect: (payload: LightboxPayload) => void;
}) {
  const [imageIdx, setImageIdx] = useState(0);
  const images = project.images ?? [];
  const currentImage = images[imageIdx] ?? images[0];
  const isPortrait = currentImage?.orientation === "portrait";

  return (
    <article className="flex flex-col justify-between rounded-[4px] border border-[#8e6f54]/22 bg-sheet p-5">
      <div>
        {/* Image Frame (only for projects with verified Drive screenshots) */}
        {images.length > 0 && currentImage && (
          <div className="mb-4">
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-[3px] border border-[#8e6f54]/18 bg-[#f5ecd9]">
              {images.map((img, idx) => {
                const staticAsset = PROJECT_IMAGE_MAP[img.src];
                const isActive = idx === imageIdx;
                return (
                  <div
                    key={img.src}
                    className={`absolute inset-0 transition-opacity duration-200 ${
                      isActive
                        ? "z-10 opacity-100"
                        : "pointer-events-none z-0 opacity-0"
                    }`}
                    aria-hidden={!isActive}
                  >
                    {isPortrait ? (
                      <div className="flex h-full w-full items-center justify-center bg-[#f5ecd9] p-3">
                        <div className="relative aspect-[9/19] h-full overflow-hidden border border-[#8e6f54]/20 bg-sheet shadow-xs">
                          {staticAsset ? (
                            <Image
                              src={staticAsset}
                              alt={img.alt}
                              fill
                              placeholder="blur"
                              loading={eager ? "eager" : "lazy"}
                              decoding="async"
                              sizes="(max-width: 768px) 60vw, 220px"
                              className="object-cover object-top"
                            />
                          ) : (
                            <Image
                              src={img.src}
                              alt={img.alt}
                              fill
                              sizes="(max-width: 768px) 60vw, 220px"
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
                        sizes="(max-width: 768px) calc(100vw - 3rem), (max-width: 1200px) 48vw, 400px"
                        className="object-cover object-top"
                      />
                    ) : (
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 768px) calc(100vw - 3rem), (max-width: 1200px) 48vw, 400px"
                        className="object-cover object-top"
                      />
                    )}
                  </div>
                );
              })}

              <button
                type="button"
                onClick={() =>
                  onInspect({ title: project.title, image: currentImage })
                }
                aria-label={`Inspect ${project.title} screenshot in full view`}
                className="no-print focus-on-dark absolute bottom-2 right-2 z-20 inline-flex cursor-pointer items-center gap-1 rounded-[3px] bg-oxblood-ink/88 px-2 py-1 font-mono text-[10.5px] text-linen transition-colors hover:bg-burgundy"
              >
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                <span>Inspect</span>
              </button>
            </div>

            {images.length > 1 && (
              <div className="no-print mt-2.5 flex items-center gap-4 text-xs">
                {images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setImageIdx(idx)}
                    className={`cursor-pointer border-b-2 pb-0.5 text-xs transition-colors ${
                      idx === imageIdx
                        ? "border-burgundy font-semibold text-oxblood-ink"
                        : "border-transparent text-graphite hover:text-oxblood-ink"
                    }`}
                  >
                    {img.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Period & Category */}
        <div className="flex items-baseline justify-between gap-2 text-xs text-graphite">
          <span className="font-medium text-burgundy">{project.category}</span>
          <span className="font-mono tabular-nums">{project.period}</span>
        </div>

        <h4 className="mt-1.5 font-sans text-base font-semibold leading-snug text-oxblood-ink">
          {project.title}
          {project.organization && (
            <span className="font-normal text-graphite">
              {" "}
              ({project.organization})
            </span>
          )}
        </h4>

        <p className="mt-2 text-justify text-sm leading-[1.62] text-graphite">
          {project.summary}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <ul className="mt-2.5 space-y-1.5 text-justify text-xs leading-relaxed text-oxblood-ink">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy/75"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Stack & Links */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#8e6f54]/15 pt-3 text-xs">
        <span className="font-mono text-[11px] text-graphite">
          {project.stack.join(" · ")}
        </span>
        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-medium text-oxblood-ink underline decoration-burgundy/40 hover:text-burgundy"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
          {project.docsUrl && (
            <a
              href={project.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-medium text-graphite hover:text-burgundy"
            >
              <span>Docs</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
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

  // Merge all visual + text projects into one chronological timeline (newest -> oldest)
  const allProjects = useMemo<UnifiedProject[]>(() => {
    const visualMapped: UnifiedProject[] = VISUAL_PROJECTS.map((p) => ({
      id: p.id,
      title: p.title,
      period: p.period,
      sortKey: SORT_ORDER[p.id] ?? 0,
      category: p.category,
      summary: p.summary,
      highlights: p.highlights,
      stack: p.stack,
      images: p.images,
      githubUrl: p.githubUrl,
      docsUrl: p.docsUrl,
    }));

    const textMapped: UnifiedProject[] = TEXT_ARCHIVE_PROJECTS.map((p) => ({
      id: p.id,
      title: p.title,
      organization: p.organization,
      period: p.period,
      sortKey: SORT_ORDER[p.id] ?? 0,
      category: mapArchiveCategory(p.category),
      summary: p.summary,
      stack: p.stack,
      githubUrl: p.githubUrl,
      docsUrl: p.docsUrl,
    }));

    return [...visualMapped, ...textMapped].sort(
      (a, b) => b.sortKey - a.sortKey
    );
  }, []);

  const visibleProjects =
    activeCategory === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory);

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
      ? allProjects.length
      : allProjects.filter((p) => p.category === cat).length;

  return (
    <div>
      {/* Clean Filter Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#8e6f54]/18 pb-4 md:flex-row md:items-end">
        <h2 className="font-sans text-xl font-semibold text-oxblood-ink">
          All Projects (Newest to Previous)
        </h2>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="no-print flex flex-wrap gap-2"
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
                className={`focus-on-cream cursor-pointer rounded-full border px-3.5 py-1 text-xs font-medium transition-colors ${
                  isSelected
                    ? "border-burgundy bg-burgundy text-linen"
                    : "border-[#8e6f54]/30 bg-sheet text-oxblood-ink hover:border-burgundy hover:text-burgundy"
                }`}
              >
                <span>{category}</span>{" "}
                <span className="font-mono opacity-80 tabular-nums">
                  ({countFor(category)})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Wide 3-Column Landscape Portfolio Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            eager={idx < 3}
            onInspect={setLightbox}
          />
        ))}
      </div>

      {/* Native Accessible <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        onClose={() => setLightbox(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setLightbox(null);
        }}
        aria-label={
          lightbox
            ? `${lightbox.title} full resolution preview`
            : "Image preview"
        }
        className="archival-dialog m-auto max-h-[90vh] w-[min(94vw,1120px)] overflow-hidden rounded-[6px] border border-oxblood-ink/25 bg-sheet p-0 text-oxblood-ink shadow-archival-box"
      >
        {lightbox && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-[#8e6f54]/20 bg-[#7f2320] px-5 py-3.5 text-linen">
              <div className="min-w-0">
                <p className="truncate font-sans text-sm font-semibold">
                  {lightbox.title}
                </p>
                <p className="font-mono text-[11px] text-linen-soft">
                  {lightbox.image.label}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close full resolution preview"
                className="focus-on-dark inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-linen/30 text-linen transition-colors hover:bg-linen/15"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-[#f5ecd9] p-4 sm:p-6">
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
