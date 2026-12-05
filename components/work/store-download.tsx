import Image from "next/image";
import type { CaseStudyDownload } from "@/content/case-studies";
import { cn } from "@/lib/utils";

const storeName: Record<CaseStudyDownload["store"], string> = {
  "google-play": "Google Play",
  "app-store": "the App Store",
};

function PlayMark({ className }: { className?: string }) {
  // The four-colour Play triangle, drawn inline so it needs no external asset.
  return (
    <svg viewBox="0 0 24 26" aria-hidden="true" className={className}>
      <path d="M1.2.6 13.4 12.8 1.2 25a1.6 1.6 0 0 1-.7-1.4V2A1.6 1.6 0 0 1 1.2.6Z" fill="#00d7fe" />
      <path d="m17.4 8.8-4 4L1.2.6 15.6 8.8l1.8 0Z" fill="#00f076" />
      <path d="M17.4 16.8 15.6 16.8 1.2 25l12.2-12.2 4 4Z" fill="#f63448" />
      <path d="m17.4 8.8 4.2 2.4a1.8 1.8 0 0 1 0 3.2l-4.2 2.4-4-4 4-4Z" fill="#ffd500" />
    </svg>
  );
}

/** "Get it on Google Play" button. */
export function StoreButton({
  download,
  appName,
  className,
}: {
  download: CaseStudyDownload;
  appName: string;
  className?: string;
}) {
  return (
    <a
      href={download.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`Get ${appName} on ${storeName[download.store]}`}
      className={cn(
        "inline-flex h-14 items-center gap-3 rounded-md border border-white/15 bg-[#0b0d11] px-4 text-white transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        className,
      )}
    >
      <PlayMark className="h-7 w-7 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="text-[0.6875rem] tracking-wide uppercase opacity-80">Get it on</span>
        <span className="mt-1 text-[1.1875rem] font-semibold">{storeName[download.store]}</span>
      </span>
    </a>
  );
}

/** QR code that opens the store page, with a caption. */
export function StoreQr({
  download,
  appName,
  size = 132,
  className,
}: {
  download: CaseStudyDownload;
  appName: string;
  size?: number;
  className?: string;
}) {
  if (!download.qr) return null;
  return (
    <figure className={cn("inline-flex flex-col items-center gap-2", className)}>
      <a
        href={download.url}
        target="_blank"
        rel="noreferrer"
        className="block rounded-md bg-white p-2 shadow-[0_8px_30px_rgb(0_0_0/0.25)] ring-1 ring-black/5"
        aria-label={`QR code: scan to get ${appName} on ${storeName[download.store]}`}
      >
        <Image
          src={download.qr}
          alt={`QR code linking to ${appName} on ${storeName[download.store]}`}
          width={size}
          height={size}
          unoptimized
        />
      </a>
      <figcaption className="font-mono text-[0.6875rem] tracking-wide text-subtle uppercase">
        Scan to download
      </figcaption>
    </figure>
  );
}

/** Button, QR code and plain link together, so every way in is visible. */
export function StoreDownload({
  download,
  appName,
  qrSize,
  className,
}: {
  download: CaseStudyDownload;
  appName: string;
  qrSize?: number;
  className?: string;
}) {
  const readable = download.url.replace(/^https?:\/\//, "");
  return (
    <div className={cn("flex flex-wrap items-center gap-6", className)}>
      <StoreQr download={download} appName={appName} size={qrSize} />
      <div className="min-w-0">
        <StoreButton download={download} appName={appName} />
        <a
          href={download.url}
          target="_blank"
          rel="noreferrer"
          className="mt-3 block max-w-[22rem] font-mono text-xs break-all text-muted underline-offset-4 hover:text-ink hover:underline"
        >
          {readable}
        </a>
      </div>
    </div>
  );
}
