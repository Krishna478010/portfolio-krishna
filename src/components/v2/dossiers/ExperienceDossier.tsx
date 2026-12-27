import { CAREER_TIMELINE, PORTFOLIO_PROFILE } from "@/data/portfolio";

export function ExperienceDossier() {
  const superbank = CAREER_TIMELINE[0];
  const otherRoles = CAREER_TIMELINE.slice(1);

  return (
    <div className="space-y-6">
      {/* 1. PT Superbank Indonesia (Grouped 2-column horizontal spread) */}
      <article className="rounded-[6px] border border-[#8e6f54]/22 bg-sheet p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#8e6f54]/15 pb-4">
          <h2 className="font-sans text-xl font-semibold text-oxblood-ink">
            {superbank.organization}
          </h2>
          <span className="font-mono text-xs text-graphite tabular-nums">
            {superbank.period}
          </span>
        </div>

        {superbank.subRoles && (
          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {superbank.subRoles.map((sub) => (
              <div key={sub.title} className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-sans text-base font-semibold text-burgundy">
                    {sub.title}
                  </h3>
                  <span className="font-mono text-xs text-graphite tabular-nums">
                    {sub.period}
                  </span>
                </div>
                <p className="text-justify text-sm leading-relaxed text-graphite">
                  {sub.summary}
                </p>
                <ul className="space-y-2 text-justify text-sm leading-[1.62] text-oxblood-ink">
                  {sub.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy/75"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </article>

      {/* 2–7. Remaining Roles + Education in a Wide 2-Column Landscape Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {otherRoles.map((entry) => (
          <article
            key={entry.id}
            className="flex flex-col justify-between rounded-[6px] border border-[#8e6f54]/22 bg-sheet p-6"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#8e6f54]/15 pb-3">
                <h2 className="font-sans text-base font-semibold text-oxblood-ink">
                  {entry.organization}
                </h2>
                <span className="font-mono text-xs text-graphite tabular-nums">
                  {entry.period}
                </span>
              </div>

              <p className="mt-3 text-sm font-semibold text-burgundy">
                {entry.role}
              </p>

              {entry.summary && (
                <p className="mt-1.5 text-justify text-sm leading-relaxed text-graphite">
                  {entry.summary}
                </p>
              )}

              {entry.highlights && (
                <ul className="mt-3.5 space-y-2 text-justify text-sm leading-[1.62] text-oxblood-ink">
                  {entry.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy/75"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}

        {/* Education Card */}
        <article className="flex flex-col justify-between rounded-[6px] border border-[#8e6f54]/22 bg-[#f7f1e6]/65 p-6">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#8e6f54]/15 pb-3">
              <h2 className="font-sans text-base font-semibold text-oxblood-ink">
                {PORTFOLIO_PROFILE.education.institution}
              </h2>
              <span className="font-mono text-xs text-graphite tabular-nums">
                {PORTFOLIO_PROFILE.education.period}
              </span>
            </div>
            <p className="mt-3 text-sm font-semibold text-burgundy">
              {PORTFOLIO_PROFILE.education.degree}
            </p>
            <p className="mt-2 text-justify text-sm leading-relaxed text-graphite">
              Completed coursework and applied projects in relational databases,
              SQL analytics, predictive modeling, business intelligence
              dashboards, full-stack web development, and UI/UX design.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
