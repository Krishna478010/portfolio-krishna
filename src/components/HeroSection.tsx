"use client";

import dynamic from "next/dynamic";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

const DataGlobeCanvas = dynamic(
  () =>
    import("@/components/DataGlobeCanvas").then((mod) => mod.DataGlobeCanvas),
  {
    ssr: false,
    loading: () => <div className="h-full w-full" aria-hidden="true" />,
  }
);

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-canvas text-ink"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24 lg:grid-cols-12 lg:gap-6">
        {/* Left editorial identity column */}
        <div className="relative z-10 flex flex-col gap-7 lg:col-span-7">
          <p className="text-sm font-medium tracking-[0.02em] text-ink-muted">
            {PORTFOLIO_PROFILE.roleLine}
          </p>

          <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-highlight sm:text-5xl lg:text-[3.65rem]">
            {PORTFOLIO_PROFILE.fullName}
          </h1>

          <p className="max-w-[58ch] text-base leading-[1.7] text-ink-muted sm:text-lg">
            {PORTFOLIO_PROFILE.heroSummary}
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-md bg-highlight px-5 py-3 text-sm font-medium text-canvas transition-transform duration-150 hover:bg-ink active:scale-[0.97]"
            >
              <span>Read my story</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-hairline-strong transition-colors hover:text-highlight hover:decoration-highlight"
            >
              <span>Explore projects</span>
            </a>
            <a
              href={PORTFOLIO_PROFILE.links.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-highlight"
            >
              <span>Curriculum Vitae</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right open borderless 3D Data Network / Particle Globe */}
        <div className="relative flex flex-col items-center lg:col-span-5">
          <div className="h-[320px] w-full max-w-[440px] sm:h-[400px] lg:h-[430px]">
            <DataGlobeCanvas
              targetRotation={{ x: 0.24, y: 0.45 }}
              activeIndex={0}
            />
          </div>
          <span className="mt-1 text-xs text-ink-muted/70">
            Interactive 3D data network — drag to rotate
          </span>
        </div>
      </div>

      {/* Calm institutional hairline strip */}
      <div className="border-t border-hairline">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-6 py-5 text-xs text-ink-muted sm:flex-row sm:items-center md:px-10">
          <span>Previously &amp; currently contributing at</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-ink">
            {PORTFOLIO_PROFILE.institutions.map((org) => (
              <span key={org}>{org}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
