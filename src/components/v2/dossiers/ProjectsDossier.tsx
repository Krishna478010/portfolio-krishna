import { ArrowUpRight } from "lucide-react";
import { FEATURED_SYSTEMS, TEXT_ARCHIVE_PROJECTS } from "@/data/portfolio";
import { SwissAutomationSpec } from "@/components/v2/dossiers/SwissAutomationSpec";
import { ProjectsArchiveClient } from "@/components/v2/dossiers/ProjectsArchiveClient";

export function ProjectsDossier() {
  const superbankSystem = FEATURED_SYSTEMS[0];
  const secondarySystems = FEATURED_SYSTEMS.slice(1);

  return (
    <div className="space-y-16">
      {/* SUB-SHEET 3A: Flagship Production Systems */}
      <div className="space-y-8">
        <div>
          <p className="font-mono text-xs font-semibold text-crimson uppercase">
            Sub-Sheet 3A · Flagship Production Systems
          </p>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-obsidian uppercase sm:text-3xl">
              {superbankSystem.title}
            </h2>
            <span className="font-mono text-xs text-graphite tabular-nums">
              {superbankSystem.organization} · {superbankSystem.period}
            </span>
          </div>
        </div>

        {/* Context / Approach / Outcome 3-Column Brief */}
        <div className="grid grid-cols-1 gap-6 border-y border-rule py-6 md:grid-cols-3 md:gap-8">
          <div>
            <h3 className="font-mono text-xs font-semibold text-obsidian uppercase">
              Context
            </h3>
            <p className="mt-2 text-sm leading-[1.68] text-graphite">
              {superbankSystem.context}
            </p>
          </div>
          <div>
            <h3 className="font-mono text-xs font-semibold text-obsidian uppercase">
              Approach
            </h3>
            <p className="mt-2 text-sm leading-[1.68] text-graphite">
              {superbankSystem.approach}
            </p>
          </div>
          <div>
            <h3 className="font-mono text-xs font-semibold text-obsidian uppercase">
              Outcome
            </h3>
            <p className="mt-2 text-sm leading-[1.68] text-graphite">
              {superbankSystem.outcome}
            </p>
          </div>
        </div>

        {/* Interactive Swiss Technical Blueprint */}
        <SwissAutomationSpec />

        {/* Paired Production Case Files: Inko Ubud & Toyota TMMIN */}
        <div className="grid grid-cols-1 gap-8 border-t border-rule pt-10 md:grid-cols-2 md:gap-10">
          {secondarySystems.map((sys) => (
            <article
              key={sys.id}
              className="flex flex-col justify-between border-t-2 border-obsidian pt-5"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs text-graphite">
                  <span className="font-semibold text-obsidian">
                    {sys.organization}
                  </span>
                  <span className="tabular-nums">{sys.period}</span>
                </div>
                <h3 className="mt-2 font-sans text-xl font-semibold text-obsidian">
                  {sys.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-crimson">
                  {sys.role}
                </p>

                <div className="mt-4 space-y-2.5 text-sm leading-[1.68] text-graphite">
                  <p>
                    <strong className="font-semibold text-obsidian">
                      Context:{" "}
                    </strong>
                    {sys.context}
                  </p>
                  <p>
                    <strong className="font-semibold text-obsidian">
                      Built:{" "}
                    </strong>
                    {sys.approach}
                  </p>
                  <p>
                    <strong className="font-semibold text-obsidian">
                      Outcome:{" "}
                    </strong>
                    {sys.outcome}
                  </p>
                </div>
              </div>

              <p className="mt-5 border-t border-rule pt-3 font-mono text-xs text-graphite">
                {sys.stack.join(" · ")}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* SUB-SHEET 3B: 6 Visual Tearsheets with Verified Screenshots */}
      <div className="border-t border-obsidian/20 pt-12">
        <ProjectsArchiveClient />
      </div>

      {/* SUB-SHEET 3C: Supplemental Data & ML Archive Index (4 Entries) */}
      <div className="border-t border-obsidian/20 pt-12">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <div>
            <p className="font-mono text-xs font-semibold text-crimson uppercase">
              Sub-Sheet 3C · Supplemental Catalog
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-obsidian uppercase">
              Additional Data &amp; Machine Learning Archive
            </h3>
          </div>
          <span className="font-mono text-xs text-graphite">
            04 indexed academic &amp; industry records
          </span>
        </div>

        <ul className="divide-y divide-rule border-y border-rule">
          {TEXT_ARCHIVE_PROJECTS.map((item) => (
            <li
              key={item.id}
              className="grid grid-cols-1 gap-3 py-5 lg:grid-cols-12 lg:items-baseline lg:gap-6"
            >
              <div className="lg:col-span-2">
                <span className="font-mono text-xs font-medium text-obsidian tabular-nums">
                  {item.period}
                </span>
                <p className="mt-0.5 font-mono text-[11px] text-graphite">
                  {item.category}
                </p>
              </div>

              <div className="lg:col-span-6">
                <h4 className="font-sans text-base font-semibold text-obsidian">
                  {item.title}
                  {item.organization && (
                    <span className="font-normal text-graphite">
                      {" "}
                      — {item.organization}
                    </span>
                  )}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-graphite">
                  {item.summary}
                </p>
              </div>

              <div className="lg:col-span-3">
                <p className="font-mono text-xs text-graphite">
                  {item.stack.join(" · ")}
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs lg:col-span-1 lg:justify-end">
                {item.githubUrl ? (
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-obsidian underline decoration-rule-strong hover:text-crimson hover:decoration-crimson"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : (
                  item.docsUrl && (
                    <a
                      href={item.docsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-graphite hover:text-obsidian"
                    >
                      <span>Docs</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
