"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface BackgroundMediaProps {
  videoSrc?: string;
  imageSrc: string;
  alt: string;
  objectPosition?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

const query = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(query);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(query).matches;
}

// Assume reduced motion during SSR/first paint so the server-rendered markup
// always matches the still image; the real preference is read on the client.
function getServerSnapshot() {
  return true;
}

// Renders the still photo unless the visitor allows motion, in which case the
// looping background video takes over — respects prefers-reduced-motion.
export function BackgroundMedia({
  videoSrc,
  imageSrc,
  alt,
  objectPosition = "center",
  sizes = "100vw",
  priority,
  className,
}: BackgroundMediaProps) {
  const prefersReducedMotion = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const showVideo = Boolean(videoSrc) && !prefersReducedMotion;

  if (showVideo && videoSrc) {
    return (
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label={alt}
        className={cn("absolute inset-0 h-full w-full object-cover", className)}
        style={{ objectPosition }}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
    );
  }

  return (
    <Image
      src={imageSrc}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", className)}
      style={{ objectPosition }}
    />
  );
}
