import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_SECTION, PORTFOLIO_PROFILE } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-y border-paper-hairline bg-paper py-20 text-paper-ink md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-14 border-b border-paper-hairline pb-6">
          <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-paper-ink sm:text-4xl">
            About Me
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Clean editorial studio portrait — no gimmicky framing */}
          <figure className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-paper-hairline bg-paper-card">
              <Image
                src={PORTFOLIO_PROFILE.photoUrl}
                alt={PORTFOLIO_PROFILE.fullName}
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover object-top"
                priority
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-xs text-paper-muted">
              <span className="font-medium text-paper-ink">
                {PORTFOLIO_PROFILE.fullName}
              </span>
              <span className="tabular-nums">
                {PORTFOLIO_PROFILE.education.institution} ({PORTFOLIO_PROFILE.education.period})
              </span>
            </figcaption>
          </figure>

          {/* Warm first-person biography + crisp hairline biodata ledger */}
          <div className="flex flex-col gap-10 lg:col-span-7">
            <div className="space-y-5">
              <p className="font-display text-2xl font-semibold leading-[1.28] tracking-[-0.02em] text-paper-ink sm:text-[1.7rem]">
                {ABOUT_SECTION.lead}
              </p>
              <div className="space-y-4 text-base leading-[1.75] text-paper-muted">
                {ABOUT_SECTION.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <dl className="divide-y divide-paper-hairline border-y border-paper-hairline">
              {ABOUT_SECTION.biodata.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-xs font-medium text-paper-muted sm:col-span-4">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-medium text-paper-ink sm:col-span-8">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={PORTFOLIO_PROFILE.links.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-paper-ink underline decoration-paper-hairline-strong transition-colors hover:decoration-paper-signal"
              >
                <span>Open CV &amp; Supporting Documents</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PORTFOLIO_PROFILE.links.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-paper-muted transition-colors hover:text-paper-ink"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PORTFOLIO_PROFILE.links.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-paper-muted transition-colors hover:text-paper-ink"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
