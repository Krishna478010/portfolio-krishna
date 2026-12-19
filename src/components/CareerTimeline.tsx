import { CAREER_TIMELINE, PORTFOLIO_PROFILE } from "@/data/portfolio";

export function CareerTimeline() {
  return (
    <section id="experience" className="bg-canvas py-20 text-ink md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-hairline pb-6 md:flex-row md:items-end">
          <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-highlight sm:text-4xl">
            Experience
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Digital banking credit risk &amp; privacy, freelance software
            delivery, manufacturing systems, and field warehouse operations.
          </p>
        </div>

        <ol className="divide-y divide-hairline border-b border-hairline">
          {CAREER_TIMELINE.map((entry) => (
            <li
              key={entry.id}
              className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-10"
            >
              {/* Left column: Organization & Period */}
              <div className="lg:col-span-4">
                <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-highlight">
                  {entry.organization}
                </h3>
                <p className="mt-1.5 font-mono text-xs text-ink-muted tabular-nums">
                  {entry.period}
                </p>
              </div>

              {/* Right column: Grouped Sub-roles OR Single Role */}
              <div className="lg:col-span-8">
                {entry.subRoles ? (
                  <div className="divide-y divide-hairline">
                    {entry.subRoles.map((sub, idx) => (
                      <div
                        key={sub.title}
                        className={idx === 0 ? "pb-8" : "pt-8"}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-display text-lg font-medium text-ink">
                            {sub.title}
                          </h4>
                          <span className="font-mono text-xs text-ink-muted tabular-nums">
                            {sub.period}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                          {sub.summary}
                        </p>
                        <ul className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink/90">
                          {sub.highlights.map((bullet) => (
                            <li key={bullet} className="flex gap-3">
                              <span
                                className="select-none text-ink-muted"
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
                ) : (
                  <div>
                    <h4 className="font-display text-lg font-medium text-ink">
                      {entry.role}
                    </h4>
                    {entry.summary && (
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {entry.summary}
                      </p>
                    )}
                    {entry.highlights && (
                      <ul className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink/90">
                        {entry.highlights.map((bullet) => (
                          <li key={bullet} className="flex gap-3">
                            <span
                              className="select-none text-ink-muted"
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
                )}
              </div>
            </li>
          ))}

          {/* Education row */}
          <li className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-ink-muted">Education</p>
              <h3 className="mt-1 font-display text-xl font-semibold tracking-[-0.015em] text-highlight">
                {PORTFOLIO_PROFILE.education.institution}
              </h3>
              <p className="mt-1.5 font-mono text-xs text-ink-muted tabular-nums">
                {PORTFOLIO_PROFILE.education.period}
              </p>
            </div>
            <div className="lg:col-span-8">
              <h4 className="font-display text-lg font-medium text-ink">
                {PORTFOLIO_PROFILE.education.degree}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Coursework and applied projects spanning database systems,
                predictive modeling, business intelligence, software
                engineering, and UI/UX design.
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
