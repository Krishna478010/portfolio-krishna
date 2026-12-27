import { CAPABILITY_GROUPS } from "@/data/portfolio";
import { ToolLogo } from "@/components/v2/dossiers/ToolLogo";

const CV_SOFTWARE_STACK = [
  "Python",
  "SQL",
  "n8n",
  "JavaScript",
  "Tableau",
  "Power BI",
  "Looker Studio",
  "PostgreSQL",
  "Django",
  "Next.js",
  "React.js",
  "Tailwind CSS",
  "Supabase",
  "Midtrans",
  "Git / GitHub",
  "Blender 3D",
  "Figma",
  "Excel",
  "Adobe Illustrator",
  "Photoshop",
  "Canva",
];

export function SkillsDossier() {
  return (
    <div className="space-y-9">
      {/* 1. Landscape 2x2 Discipline Grid (Zero D-01..D-04 clutter) */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {CAPABILITY_GROUPS.map((group) => (
          <div
            key={group.discipline}
            className="flex flex-col justify-between gap-5 rounded-[4px] border border-[#8e6f54]/22 bg-sheet p-6"
          >
            <div>
              <h2 className="font-sans text-lg font-semibold leading-snug text-oxblood-ink">
                {group.discipline}
              </h2>
              <p className="mt-2 text-sm leading-[1.68] text-graphite">
                {group.howIApplyIt}
              </p>
            </div>

            <ul className="flex flex-wrap gap-2">
              {group.tools.map((tool) => (
                <li
                  key={tool}
                  className="inline-flex items-center gap-2 rounded-[4px] border border-[#8e6f54]/22 bg-[#f7f1e6]/70 px-2.5 py-1.5 text-xs font-medium text-oxblood-ink"
                >
                  <ToolLogo name={tool} />
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* 2. Software & Apps Toolkit Bar with Recognizable App Logos */}
      <div className="rounded-[4px] border border-[#8e6f54]/22 bg-[#f7f1e6]/65 p-6">
        <h3 className="font-sans text-base font-semibold text-oxblood-ink">
          Software &amp; Tools Used
        </h3>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {CV_SOFTWARE_STACK.map((app) => (
            <li
              key={app}
              className="inline-flex items-center gap-2 rounded-full border border-[#8e6f54]/25 bg-sheet px-3.5 py-1.5 text-xs font-medium text-oxblood-ink shadow-[0_1px_2px_rgba(62,38,20,0.05)]"
            >
              <ToolLogo name={app} />
              <span>{app}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
