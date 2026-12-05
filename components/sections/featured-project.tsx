import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { PhoneScreens } from "@/components/work/phone-screens";
import { ProjectVideo } from "@/components/work/project-video";
import { StoreDownload } from "@/components/work/store-download";
import { featuredCaseStudy } from "@/content/case-studies";
import { primaryCta } from "@/lib/site";

const appName = "Suskii Errands";

/** Home page spotlight for the latest project: film, facts, screens and download. */
export function FeaturedProject() {
  const study = featuredCaseStudy;
  if (!study?.media) return null;
  const { media, download } = study;

  return (
    <section id="latest-launch" className="scroll-mt-24 border-t border-line py-section">
      <div className="site-container">
        <Reveal>
          <SectionHeader
            eyebrow="Latest launch"
            title="From idea to the Play Store: Suskii Errands"
            lead="A two-sided errands marketplace with AI, live tracking and safety built into every job. We designed, built and launched it, and it's in people's hands now."
          />
        </Reveal>

        <Reveal>
          <div className="relative mt-12 overflow-hidden rounded-lg border border-line-strong">
            <ProjectVideo
              poster={media.poster}
              posterAlt={media.posterAlt}
              video={media.video}
              sizes="(min-width: 1200px) 1200px, 100vw"
              className="aspect-[4/5] sm:aspect-[16/9]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent sm:bg-gradient-to-r sm:from-black/80 sm:via-black/35 sm:to-transparent" />
            <span className="absolute top-4 right-4 inline-flex items-center gap-2 rounded-full bg-black/55 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#00f076]" aria-hidden="true" />
              Live on Google Play
            </span>
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:inset-y-0 sm:right-auto sm:flex sm:max-w-md sm:flex-col sm:justify-center sm:p-10">
              {media.icon ? (
                <Image
                  src={media.icon}
                  alt=""
                  width={64}
                  height={64}
                  className="h-14 w-14 rounded-[14px] shadow-lg ring-1 ring-white/20 sm:h-16 sm:w-16"
                />
              ) : null}
              <p className="mt-4 text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] leading-[1.05] font-semibold tracking-tight">
                {appName}
              </p>
              <p className="mt-3 text-[1.0625rem] text-white/85">{study.tagline}</p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <Reveal>
            <div>
              <p className="text-lead text-muted">
                Hiring a stranger for an errand should feel as safe as ordering a ride. Suskii
                Errands puts verified providers, fair offers, live tracking and one-tap SOS in a
                single app, for the customer and the provider.
              </p>
              {study.facts ? (
                <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
                  {study.facts.map((fact) => (
                    <div key={fact.label} className="flex flex-col border-l border-line-strong pl-4">
                      <dt className="order-2 mt-1 text-sm text-muted">{fact.label}</dt>
                      <dd className="order-1 text-[1.75rem] leading-none font-semibold tracking-tight text-ink">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href={`/work/${study.slug}`}>Read the case study</ButtonLink>
                <ButtonLink href={primaryCta.href} variant="secondary">
                  Build something like this
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          {download ? (
            <Reveal>
              <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
                <p className="eyebrow">Try it yourself</p>
                <p className="mt-3 text-h3">Download Suskii Errands</p>
                <p className="mt-2 text-muted">
                  Scan the code with your phone camera, or tap the button on Android.
                </p>
                <StoreDownload download={download} appName={appName} className="mt-6" />
              </div>
            </Reveal>
          ) : null}
        </div>

        {media.screens ? (
          <Reveal>
            <PhoneScreens screens={media.screens} className="mt-16" />
          </Reveal>
        ) : null}

        <p className="mt-10 text-sm text-subtle">
          Every figure here comes from the live app.{" "}
          <Link href="/work" className="text-accent-text hover:underline">
            See all our work
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
