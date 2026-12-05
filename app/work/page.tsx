import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCta } from "@/components/sections/final-cta";
import { PageHeader } from "@/components/ui/page-header";
import { caseStudies } from "@/content/case-studies";
import { features } from "@/lib/site";
import { company } from "@/config/company";

export const metadata: Metadata = {
  title: "Work",
  description: `Selected projects from ${company.shortName}.`,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  if (!features.work) notFound();

  return (
    <>
      <PageHeader eyebrow="Work" title="Selected projects" />
      <div className="site-container py-section">
        <ul className="grid gap-4 md:grid-cols-2">
          {caseStudies.map((study) => (
            <li key={study.slug}>
              <Link
                href={`/work/${study.slug}`}
                className="group block h-full overflow-hidden rounded-lg border border-line bg-surface transition-colors hover:border-line-strong"
              >
                {study.media ? (
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={study.media.poster}
                      alt={study.media.posterAlt}
                      fill
                      sizes="(min-width: 768px) 600px, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : null}
                <div className="p-6">
                  <p className="font-mono text-xs text-subtle">
                    {study.client} · {study.service}
                  </p>
                  <h2 className="mt-3 text-h3">{study.title}</h2>
                  <p className="mt-2 text-muted">{study.tagline ?? study.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <FinalCta />
    </>
  );
}
