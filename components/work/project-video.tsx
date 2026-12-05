"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A muted, looping clip over its poster. The video only loads once it is near the
 * viewport, and never for people who ask for reduced motion or reduced data: they
 * keep the still image.
 */
export function ProjectVideo({
  poster,
  posterAlt,
  video,
  priority = false,
  sizes = "100vw",
  className,
}: {
  poster: string;
  posterAlt: string;
  video?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (!video || !wrapper.current) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      ?.saveData;
    if (reduceMotion || saveData) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setPlay(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(wrapper.current);
    return () => observer.disconnect();
  }, [video]);

  return (
    <div ref={wrapper} className={cn("relative overflow-hidden", className)}>
      <Image
        src={poster}
        alt={posterAlt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
      {play && video ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={video}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
      ) : null}
    </div>
  );
}
