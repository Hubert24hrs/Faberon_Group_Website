import Image from "next/image";
import type { CaseStudyMedia } from "@/content/case-studies";
import { cn } from "@/lib/utils";

type Screen = NonNullable<CaseStudyMedia["screens"]>[number];

export function PhoneFrame({
  screen,
  className,
  sizes = "(min-width: 1024px) 220px, 45vw",
}: {
  screen: Screen;
  className?: string;
  sizes?: string;
}) {
  return (
    <figure className={cn("flex flex-col items-center", className)}>
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.6rem] border-[6px] border-[#0b0d11] bg-[#0b0d11] shadow-[0_24px_60px_-20px_rgb(0_0_0/0.55)] ring-1 ring-white/10">
        <Image
          src={screen.src}
          alt={screen.alt}
          fill
          sizes={sizes}
          className="object-cover object-top"
        />
      </div>
      <figcaption className="mt-3 text-center font-mono text-[0.6875rem] tracking-wide text-subtle uppercase">
        {screen.caption}
      </figcaption>
    </figure>
  );
}

/** A row of phone screenshots; scrolls sideways on small screens. */
export function PhoneScreens({ screens, className }: { screens: Screen[]; className?: string }) {
  return (
    <ul
      className={cn(
        "-mx-[var(--gutter)] flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--gutter)] pb-4 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0",
        className,
      )}
    >
      {screens.map((screen, i) => (
        <li
          key={screen.src}
          className={cn(
            "w-[46vw] max-w-[220px] shrink-0 snap-center md:w-auto md:max-w-none",
            i % 2 === 1 && "md:translate-y-8",
          )}
        >
          <PhoneFrame screen={screen} />
        </li>
      ))}
    </ul>
  );
}
