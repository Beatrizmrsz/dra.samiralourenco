import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { BackgroundMedia } from "@/components/ui/BackgroundMedia";

interface Crumb {
  label: string;
  href?: string;
}

export function PageHero({
  kicker,
  title,
  description,
  crumbs,
  image,
  imageAlt,
  video,
}: {
  kicker: string;
  title: string;
  description?: string;
  crumbs: Crumb[];
  image?: string;
  imageAlt?: string;
  video?: string;
}) {
  const text = (
    <div>
      <Reveal>
        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.1em] text-offwhite/45">
          {crumbs.map((crumb, i) => (
            <span key={crumb.label} className="flex items-center gap-2">
              {crumb.href ? (
                <Link href={crumb.href} className="transition-colors hover:text-gold-400">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-offwhite/70">{crumb.label}</span>
              )}
              {i < crumbs.length - 1 && <ChevronRight size={12} strokeWidth={1.5} />}
            </span>
          ))}
        </div>
      </Reveal>
      <Reveal delay={0.06}>
        <div className="mt-6 flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.28em] text-gold-400">
          <span className="h-px w-8 bg-current" />
          {kicker}
        </div>
      </Reveal>
      <Reveal delay={0.12}>
        <h1 className="mt-5 max-w-2xl font-serif text-4xl font-medium leading-[1.1] text-offwhite text-balance md:text-6xl">
          {title}
        </h1>
      </Reveal>
      {description ? (
        <Reveal delay={0.18}>
          <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-offwhite/65">{description}</p>
        </Reveal>
      ) : null}
    </div>
  );

  if (!image) {
    return (
      <section className="bg-grain-navy pt-40 pb-20 md:pt-48 md:pb-24">
        <Container>{text}</Container>
      </section>
    );
  }

  return (
    <section className="bg-grain-navy pt-40 pb-20 md:pt-48 md:pb-24">
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          {text}
          <Reveal direction="left" delay={0.1} className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <BackgroundMedia
                videoSrc={video}
                imageSrc={image}
                alt={imageAlt ?? title}
                sizes="(min-width: 768px) 42vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/30 to-transparent" />
              <div className="absolute inset-5 border border-gold-400/20" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
