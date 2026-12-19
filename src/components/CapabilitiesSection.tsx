import { CAPABILITY_GROUPS } from "@/data/portfolio";

export function CapabilitiesSection() {
  return (
    <section id="skills" className="bg-canvas py-20 text-ink md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-hairline pb-6 md:flex-row md:items-end">
          <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-highlight sm:text-4xl">
            Skills &amp; Capabilities
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            How I apply analytics, automation, full-stack engineering, and data
            governance in day-to-day work.
          </p>
        </div>

        <ul className="divide-y divide-hairline border-b border-hairline">
          {CAPABILITY_GROUPS.map((group) => (
            <li
              key={group.discipline}
              className="grid grid-cols-1 gap-5 py-9 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-5">
                <h3 className="font-display text-xl font-semibold leading-snug tracking-[-0.015em] text-highlight sm:text-2xl">
                  {group.discipline}
                </h3>
              </div>

              <div className="flex flex-col gap-4 lg:col-span-7">
                <p className="text-base leading-[1.7] text-ink-muted">
                  {group.howIApplyIt}
                </p>
                <p className="font-mono text-xs leading-relaxed text-ink/90">
                  {group.tools.join("  ·  ")}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
