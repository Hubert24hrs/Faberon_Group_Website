import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/reveal";
import { FinalCta } from "@/components/sections/final-cta";
import { PageHeader } from "@/components/ui/page-header";
import { PhoneScreens } from "@/components/work/phone-screens";
import { ProjectVideo } from "@/components/work/project-video";
import { StoreDownload } from "@/components/work/store-download";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { features } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return features.work ? caseStudies.map((study) => ({ slug: study.slug })) : [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!features.work || !study) return {};
  const image = study.media?.ogImage;
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    ...(image
      ? {
          openGraph: { images: [{ url: image, width: 1200, height: 630 }] },
          twitter: { card: "summary_large_image", images: [image] },
        }
      : {}),
  };
}

/** The app's name: the part of the title before the colon. */
function appNameOf(title: string) {
  return title.split(":")[0]?.trim() || title;
}

export default async function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy((await params).slug);
  if (!features.work || !study) notFound();
  const appName = appNameOf(study.title);
  const { media, download } = study;

  return (
    <>
      <PageHeader
        eyebrow={study.service}
        title={study.title}
        lead={study.summary}
        breadcrumbs={[
          { name: "Work", href: "/work" },
          { name: appName, href: `/work/${study.slug}` },
        ]}
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          {media?.icon ? (
            <Image
              src={media.icon}
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 rounded-[11px] ring-1 ring-line-strong"
            />
          ) : null}
          <p className="font-mono text-xs text-subtle">{study.client}</p>
        </div>
      </PageHeader>

      {media ? (
        <div className="site-container pt-10">
          <ProjectVideo
            poster={media.poster}
            posterAlt={media.posterAlt}
            video={media.video}
            priority
            sizes="(min-width: 1200px) 1200px, 100vw"
            className="aspect-[4/3] rounded-lg border border-line-strong sm:aspect-[16/9]"
          />
        </div>
      ) : null}

      {study.facts ? (
        <div className="site-container pt-12">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {study.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col border-l border-line-strong pl-4">
                <dt className="order-2 mt-1 text-sm text-muted">{fact.label}</dt>
                <dd className="order-1 text-[2rem] leading-none font-semibold tracking-tight text-ink">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      <article className="site-container py-section">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <div className="max-w-prose space-y-12">
            <section>
              <h2 className="text-h3">The challenge</h2>
              <p className="mt-3 text-muted">{study.challenge}</p>
            </section>
            <section>
              <h2 className="text-h3">What we built</h2>
              <p className="mt-3 text-muted">{study.solution}</p>
            </section>
            {study.outcomes.length > 0 ? (
              <section>
                <h2 className="text-h3">Where it stands</h2>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted">
                  {study.outcomes.map((outcome) => (
                    <li key={outcome}>{outcome}</li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            {download ? (
              <div className="rounded-lg border border-line bg-surface p-6">
                <p className="eyebrow">Download</p>
                <p className="mt-3 text-h3">Get {appName}</p>
                <p className="mt-2 text-sm text-muted">
                  Scan with your phone camera, or tap the button on Android.
                </p>
                <StoreDownload download={download} appName={appName} qrSize={120} className="mt-6" />
              </div>
            ) : study.link ? (
              <a
                href={study.link}
                rel="noreferrer"
                className="inline-block font-medium text-accent-text hover:underline"
              >
                View the project
              </a>
            ) : null}
            {study.stack ? (
              <div className="rounded-lg border border-line p-6">
                <p className="eyebrow">Built with</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {study.stack.map((item) => (
                    <li
                      key={item}
                      className="rounded-sm border border-line-strong px-2.5 py-1 font-mono text-xs text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>

        {study.features ? (
          <section className="mt-section">
            <h2 className="text-h2">What it does</h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {study.features.map((feature) => (
                <li key={feature.title} className="rounded-lg border border-line bg-surface p-6">
                  <h3 className="text-[1.0625rem] font-semibold text-ink">{feature.title}</h3>
                  <p className="mt-2 text-muted">{feature.body}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {media?.screens ? (
          <section className="mt-section">
            <h2 className="text-h2">Inside the app</h2>
            <Reveal>
              <PhoneScreens screens={media.screens} className="mt-10" />
            </Reveal>
          </section>
        ) : null}
      </article>
      <FinalCta />
    </>
  );
}
