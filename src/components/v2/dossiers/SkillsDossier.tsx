import { CAPABILITY_GROUPS } from "@/data/portfolio";

const CORE_DAILY_TOOLS = new Set([
  "SQL",
  "Python (Pandas, Scikit-learn, Seaborn)",
  "Python",
  "n8n",
  "JavaScript",
  "SQL Credit Risk Triggers",
  "Power BI",
  "Tableau",
  "PostgreSQL",
  "Next.js",
]);

export function SkillsDossier() {
  return (
    <div className="space-y-10">
      {/* Intro & Core Marker Legend */}
      <div className="flex flex-col justify-between gap-4 border-b border-rule pb-6 md:flex-row md:items-end">
        <p className="max-w-[62ch] text-base leading-[1.68] text-graphite">
          Every tool below is grounded in shipped workflows, banking risk
          operations, BI dashboards, or client web applications — organized by
          how I apply it in daily work rather than arbitrary percentage bars.
        </p>

        <div className="flex shrink-0 items-center gap-2 font-mono text-xs text-graphite">
          <span
            className="inline-block h-2 w-2 bg-crimson"
            aria-hidden="true"
          />
          <span>Core daily production stack</span>
        </div>
      </div>

      {/* Swiss 2x2 Crosshair Hairline Matrix */}
      <div className="grid grid-cols-1 border-b border-rule md:grid-cols-2">
        {CAPABILITY_GROUPS.map((group, idx) => {
          const isLeft = idx % 2 === 0;
          const isTop = idx < 2;
          return (
            <div
              key={group.discipline}
              className={`flex flex-col justify-between gap-6 py-8 ${
                isLeft ? "md:border-r md:border-rule md:pr-9" : "md:pl-9"
              } ${isTop ? "border-b border-rule" : "border-b border-rule md:border-b-0"}`}
            >
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.08em] text-crimson tabular-nums">
                  D-0{idx + 1}
                </p>
                <h2 className="mt-1.5 font-sans text-xl font-semibold leading-snug text-obsidian">
                  {group.discipline}
                </h2>
                <p className="mt-2.5 text-sm leading-[1.7] text-graphite">
                  {group.howIApplyIt}
                </p>
              </div>

              <ul className="flex flex-wrap gap-2">
                {group.tools.map((tool) => {
                  const isCore = CORE_DAILY_TOOLS.has(tool);
                  return (
                    <li
                      key={tool}
                      className="inline-flex items-center gap-2 border border-rule bg-desk px-2.5 py-1 font-mono text-xs text-obsidian"
                    >
                      {isCore && (
                        <span
                          className="inline-block h-1.5 w-1.5 bg-crimson"
                          aria-hidden="true"
                        />
                      )}
                      <span>{tool}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
