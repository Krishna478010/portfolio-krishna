"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  FEATURED_SYSTEMS,
  TEXT_ARCHIVE_PROJECTS,
  VISUAL_PROJECTS,
  type ArchiveCategory,
  type VisualProject,
} from "@/data/portfolio";
import { AutomationPipeline } from "@/components/AutomationPipeline";

const CATEGORIES: ArchiveCategory[] = [
  "All",
  "BI Dashboards",
  "Machine Learning & Web",
  "UI/UX Design",
];

function VisualProjectFigure({ project }: { project: VisualProject }) {
  const [imageIdx, setImageIdx] = useState(0);
  const currentImage = project.images[imageIdx] ?? project.images[0];
  const isPortrait = currentImage.orientation === "portrait";

  return (
    <article className="flex flex-col border-t border-paper-hairline pt-7">
      {/* Real verified screenshot frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border border-paper-hairline bg-paper-card">
        {isPortrait ? (
          <div className="flex h-full w-full items-center justify-center bg-[#ECECE7] p-4">
            <div className="relative h-full aspect-[9/19] overflow-hidden rounded-sm border border-paper-hairline bg-paper-card shadow-sm">
              <Image
                src={currentImage.src}
                alt={currentImage.alt}
                fill
                sizes="(max-width: 768px) 60vw, 240px"
                className="object-cover object-top"
              />
            </div>
          </div>
        ) : (
          <Image
            src={currentImage.src}
            alt={currentImage.alt}
            fill
            sizes="(max-width: 768px) 100vw, 540px"
            className="object-cover object-top"
          />
        )}
      </div>

      {/* Multi-view switcher when project has 2 verified screenshots */}
      {project.images.length > 1 && (
        <div className="mt-3 flex items-center gap-4 text-xs">
          {project.images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setImageIdx(idx)}
              className={`border-b pb-0.5 transition-colors ${
                idx === imageIdx
                  ? "border-paper-signal font-medium text-paper-ink"
                  : "border-transparent text-paper-muted hover:text-paper-ink"
              }`}
            >
              {img.label}
            </button>
          ))}
        </div>
      )}

      {/* Meta & Editorial Description */}
      <div className="mt-5 flex items-baseline justify-between gap-4 text-xs text-paper-muted">
        <span>{project.category}</span>
        <span className="font-mono tabular-nums">{project.period}</span>
      </div>

      <h4 className="mt-2 font-display text-xl font-semibold leading-snug tracking-[-0.015em] text-paper-ink">
        {project.title}
      </h4>

      <p className="mt-2.5 text-sm leading-[1.68] text-paper-muted">
        {project.summary}
      </p>

      <ul className="mt-3.5 space-y-1.5 text-sm leading-relaxed text-paper-ink/90">
        {project.highlights.map((item) => (
          <li key={item} className="flex gap-2.5">
            <span className="select-none text-paper-muted" aria-hidden="true">
              —
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Clean inline stack & links — zero chip/pill soup */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-paper-hairline/80 pt-3.5 text-xs">
        <span className="font-mono text-paper-muted">
          {project.stack.join(" · ")}
        </span>
        <div className="flex items-center gap-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-paper-ink underline decoration-paper-hairline-strong hover:decoration-paper-signal"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {project.docsUrl && (
            <a
              href={project.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-paper-muted hover:text-paper-ink"
            >
              <span>Docs</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ArchiveCategory>("All");

  const superbankSystem = FEATURED_SYSTEMS[0];
  const secondarySystems = FEATURED_SYSTEMS.slice(1);

  const visibleProjects =
    activeCategory === "All"
      ? VISUAL_PROJECTS
      : VISUAL_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="border-y border-paper-hairline bg-paper py-20 text-paper-ink md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Section Heading */}
        <div className="mb-16 flex flex-col justify-between gap-4 border-b border-paper-hairline pb-6 md:flex-row md:items-end">
          <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-paper-ink sm:text-4xl">
            Selected Projects &amp; Systems
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-paper-muted">
            Production banking automations, freelance software, BI dashboards,
            predictive models, and interface designs.
          </p>
        </div>

        {/* PART A: Featured Case Study — Superbank Automation + Interactive Schematic */}
        <div className="mb-20">
          <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-baseline">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-paper-signal">
                Featured System · {superbankSystem.organization}
              </p>
              <p className="mt-1 font-mono text-xs text-paper-muted tabular-nums">
                {superbankSystem.role} ({superbankSystem.period})
              </p>
            </div>
            <div className="lg:col-span-8">
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-paper-ink sm:text-3xl">
                {superbankSystem.title}
              </h3>
            </div>
          </div>

          <div className="mb-8 grid grid-cols-1 gap-8 border-t border-paper-hairline pt-7 md:grid-cols-3">
            <div>
              <h4 className="text-xs font-medium text-paper-muted">Context</h4>
              <p className="mt-2 text-sm leading-[1.7] text-paper-ink/90">
                {superbankSystem.context}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-medium text-paper-muted">Approach</h4>
              <p className="mt-2 text-sm leading-[1.7] text-paper-ink/90">
                {superbankSystem.approach}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-medium text-paper-muted">Outcome</h4>
              <p className="mt-2 text-sm leading-[1.7] text-paper-ink/90">
                {superbankSystem.outcome}
              </p>
            </div>
          </div>

          <AutomationPipeline />

          {/* Secondary Featured Systems: Inko Ubud & Toyota TMMIN */}
          <div className="mt-14 grid grid-cols-1 gap-10 border-t border-paper-hairline pt-12 md:grid-cols-2 md:gap-12">
            {secondarySystems.map((sys) => (
              <article key={sys.id} className="flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-paper-muted">
                    <span className="font-medium text-paper-ink">
                      {sys.organization}
                    </span>
                    <span className="font-mono tabular-nums">{sys.period}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.015em] text-paper-ink sm:text-2xl">
                    {sys.title}
                  </h3>
                  <p className="mt-1 text-xs text-paper-muted">{sys.role}</p>

                  <div className="mt-5 space-y-3 text-sm leading-[1.7] text-paper-muted">
                    <p>
                      <span className="font-medium text-paper-ink">
                        Problem:{" "}
                      </span>
                      {sys.context}
                    </p>
                    <p>
                      <span className="font-medium text-paper-ink">
                        Built:{" "}
                      </span>
                      {sys.approach}
                    </p>
                    <p>
                      <span className="font-medium text-paper-ink">
                        Result:{" "}
                      </span>
                      {sys.outcome}
                    </p>
                  </div>
                </div>

                <p className="mt-6 border-t border-paper-hairline/80 pt-3.5 font-mono text-xs text-paper-muted">
                  {sys.stack.join(" · ")}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* PART B: Visual Project Showcase (6 Verified Screenshots) */}
        <div className="mb-20 border-t border-paper-hairline-strong pt-14">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-paper-ink">
                Dashboards, Web Apps &amp; Interface Work
              </h3>
              <p className="mt-1.5 text-sm text-paper-muted">
                Documented visual works from BI dashboards, Django analytics,
                and Figma product design.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter visual projects by discipline"
              className="flex flex-wrap gap-x-5 gap-y-2"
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
                    className={`border-b-2 pb-1 text-sm transition-colors ${
                      isSelected
                        ? "border-paper-signal font-medium text-paper-ink"
                        : "border-transparent text-paper-muted hover:text-paper-ink"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
            {visibleProjects.map((project) => (
              <VisualProjectFigure key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* PART C: Additional Projects Index (Clean typographic table — no empty placeholder boxes) */}
        <div className="border-t border-paper-hairline-strong pt-14">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-paper-ink">
              Additional Data &amp; Machine Learning Projects
            </h3>
            <span className="text-xs text-paper-muted">
              Academic &amp; industry collaboration archive
            </span>
          </div>

          <ul className="divide-y divide-paper-hairline border-y border-paper-hairline">
            {TEXT_ARCHIVE_PROJECTS.map((item) => (
              <li
                key={item.id}
                className="grid grid-cols-1 gap-3 py-5 lg:grid-cols-12 lg:items-baseline lg:gap-6"
              >
                <div className="lg:col-span-2">
                  <span className="font-mono text-xs text-paper-muted tabular-nums">
                    {item.period}
                  </span>
                  <p className="mt-0.5 text-xs text-paper-muted">
                    {item.category}
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <h4 className="font-display text-base font-semibold text-paper-ink">
                    {item.title}
                    {item.organization && (
                      <span className="font-normal text-paper-muted">
                        {" "}
                        — {item.organization}
                      </span>
                    )}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-paper-muted">
                    {item.summary}
                  </p>
                </div>

                <div className="lg:col-span-3">
                  <p className="font-mono text-xs text-paper-muted">
                    {item.stack.join(" · ")}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xs lg:col-span-1 lg:justify-end">
                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-medium text-paper-ink underline decoration-paper-hairline-strong hover:decoration-paper-signal"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  {!item.githubUrl && item.docsUrl && (
                    <a
                      href={item.docsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-paper-muted hover:text-paper-ink"
                    >
                      <span>Docs</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
