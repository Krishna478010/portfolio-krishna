import { ShieldAlert } from "lucide-react";
import { CAREER_TIMELINE, PORTFOLIO_PROFILE } from "@/data/portfolio";

export function ExperienceDossier() {
  const superbank = CAREER_TIMELINE[0];
  const otherRoles = CAREER_TIMELINE.slice(1);

  return (
    <div className="space-y-12">
      {/* Grouped Featured Organization Block: PT Superbank Indonesia */}
      <div className="border border-obsidian/15 bg-warm/70 p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-obsidian/15 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-2 w-2 rounded-full bg-crimson"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-semibold tracking-[0.08em] text-crimson uppercase">
                Current Organization · Grouped Progression
              </span>
            </div>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-[-0.01em] text-obsidian uppercase">
              {superbank.organization}
            </h2>
          </div>

          <span className="font-mono text-xs font-medium text-obsidian tabular-nums">
            {superbank.period}
          </span>
        </div>

        {/* Two Sub-Positions Connected by an Archival Rail */}
        {superbank.subRoles && (
          <div className="mt-6 divide-y divide-obsidian/12">
            {superbank.subRoles.map((sub, idx) => (
              <div
                key={sub.title}
                className={idx === 0 ? "pb-7" : "pt-7"}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-semibold text-crimson">
                      {idx === 0 ? "SUB-FILE A" : "SUB-FILE B"}
                    </span>
                    <h3 className="font-sans text-lg font-semibold text-obsidian">
                      {sub.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-graphite tabular-nums">
                    {sub.period}
                  </span>
                </div>

                <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-graphite">
                  {sub.summary}
                </p>

                <ul className="mt-4 space-y-2 text-sm leading-[1.65] text-obsidian">
                  {sub.highlights.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span
                        className="select-none font-mono text-crimson"
                        aria-hidden="true"
                      >
                        —
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Inline Confidentiality Governance Note */}
        <div className="mt-6 flex items-start gap-2.5 border-t border-obsidian/15 pt-4 text-xs leading-relaxed text-graphite">
          <ShieldAlert
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-crimson"
            aria-hidden="true"
          />
          <p>
            Banking work is summarized strictly at the engineering and workflow
            pattern level. Proprietary scoring thresholds, internal schemas,
            partner details, and customer records are excluded.
          </p>
        </div>
      </div>

      {/* Remaining Verified Career Roles in Swiss 2-Column Ledger */}
      <div>
        <h2 className="font-display text-2xl font-bold tracking-[0.02em] text-obsidian uppercase">
          Additional Experience &amp; Education
        </h2>

        <ol className="mt-5 divide-y divide-rule border-y border-rule">
          {otherRoles.map((entry) => (
            <li
              key={entry.id}
              className="grid grid-cols-1 gap-5 py-7 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-xs font-medium text-graphite tabular-nums">
                  {entry.period}
                </p>
                <h3 className="mt-1 font-sans text-base font-semibold text-obsidian">
                  {entry.organization}
                </h3>
              </div>

              <div className="lg:col-span-8">
                <p className="font-sans text-base font-semibold text-obsidian">
                  {entry.role}
                </p>
                {entry.summary && (
                  <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-graphite">
                    {entry.summary}
                  </p>
                )}
                {entry.highlights && (
                  <ul className="mt-3.5 space-y-2 text-sm leading-[1.65] text-obsidian">
                    {entry.highlights.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span
                          className="select-none text-graphite"
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}

          {/* Education Record */}
          <li className="grid grid-cols-1 gap-5 py-7 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium text-crimson uppercase">
                Education
              </p>
              <h3 className="mt-1 font-sans text-base font-semibold text-obsidian">
                {PORTFOLIO_PROFILE.education.institution}
              </h3>
              <p className="mt-1 font-mono text-xs text-graphite tabular-nums">
                {PORTFOLIO_PROFILE.education.period}
              </p>
            </div>
            <div className="lg:col-span-8">
              <p className="font-sans text-base font-semibold text-obsidian">
                {PORTFOLIO_PROFILE.education.degree}
              </p>
              <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-graphite">
                Applied academic foundation in database systems, SQL analytics,
                predictive modeling, business intelligence dashboards,
                full-stack software engineering, and UI/UX systems.
              </p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  );
}
