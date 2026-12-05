import Image from "next/image";
import Link from "next/link";
import { StoreButton, StoreQr } from "@/components/work/store-download";
import { featuredCaseStudy } from "@/content/case-studies";

const appName = "Suskii Errands";

/** The newest project, pinned under the hero highlights with its download link and QR code. */
export function LatestLaunchStrip() {
  const study = featuredCaseStudy;
  if (!study?.download) return null;

  return (
    <div className="flex flex-col gap-5 border-t border-line-strong bg-surface p-5 sm:flex-row sm:items-center">
      <div className="flex min-w-0 flex-1 items-start gap-4">
        {study.media?.icon ? (
          <Image
            src={study.media.icon}
            alt=""
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 rounded-[13px] ring-1 ring-line-strong"
          />
        ) : null}
        <div className="min-w-0">
          <p className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-wide text-accent-text uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00c060]" aria-hidden="true" />
            Latest launch · Live now
          </p>
          <p className="mt-1 text-[1.0625rem] font-semibold text-ink">{appName}</p>
          <p className="mt-1 text-sm text-muted">{study.tagline}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <StoreButton download={study.download} appName={appName} className="h-11 [&_span]:leading-none" />
            <Link href="#latest-launch" className="text-sm font-medium text-accent-text hover:underline">
              See the project
            </Link>
          </div>
        </div>
      </div>
      <StoreQr download={study.download} appName={appName} size={92} className="self-center" />
    </div>
  );
}
