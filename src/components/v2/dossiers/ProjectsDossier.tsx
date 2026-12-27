import { FEATURED_SYSTEMS } from "@/data/portfolio";
import { SwissAutomationSpec } from "@/components/v2/dossiers/SwissAutomationSpec";
import { ProjectsArchiveClient } from "@/components/v2/dossiers/ProjectsArchiveClient";

export function ProjectsDossier() {
  const secondarySystems = FEATURED_SYSTEMS.slice(1);

  return (
    <div className="space-y-10">
      {/* 1. Landscape Overview First */}
      <div className="space-y-6">
        <div className="max-w-4xl">
          <h2 className="font-sans text-xl font-semibold text-oxblood-ink">
            Overview
          </h2>
          <p className="mt-2 text-justify text-[15px] leading-[1.7] text-graphite">
            Below are the production workflows, full-stack applications, BI
            dashboards, predictive models, and interface designs I have built
            across digital banking, hospitality, manufacturing, and university
            projects.
          </p>
        </div>

        {/* Interactive Superbank Automation Pipeline */}
        <SwissAutomationSpec />

        {/* Featured Systems Side-by-Side (Inko Ubud & Toyota TMMIN) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {secondarySystems.map((sys) => (
            <article
              key={sys.id}
              className="flex flex-col justify-between rounded-[6px] border border-[#8e6f54]/22 bg-sheet p-6"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-graphite">
                  <span className="font-semibold text-burgundy">
                    {sys.organization}
                  </span>
                  <span className="font-mono tabular-nums">{sys.period}</span>
                </div>
                <h3 className="mt-1.5 font-sans text-lg font-semibold text-oxblood-ink">
                  {sys.title}
                </h3>
                <p className="mt-0.5 text-xs text-graphite">{sys.role}</p>

                <div className="mt-3.5 space-y-2 text-justify text-sm leading-[1.65] text-graphite">
                  <p>{sys.approach}</p>
                  <p className="text-oxblood-ink">{sys.outcome}</p>
                </div>
              </div>

              <p className="mt-4 border-t border-[#8e6f54]/15 pt-3 font-mono text-[11px] text-graphite">
                {sys.stack.join(" · ")}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* 2. Unified Chronological Project Grid (Newest -> Previous) */}
      <div className="border-t border-[#8e6f54]/20 pt-8">
        <ProjectsArchiveClient />
      </div>
    </div>
  );
}
