import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  kicker: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isLight = tone === "light";

  return (
    <div className={cn("max-w-2xl", isCenter && "mx-auto text-center", className)}>
      <Reveal>
        <div
          className={cn(
            "flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.28em]",
            isLight ? "text-gold-400" : "text-gold-600",
            isCenter && "justify-center"
          )}
        >
          <span className="h-px w-8 bg-current" />
          {kicker}
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={cn(
            "mt-5 font-serif text-4xl font-medium leading-[1.12] text-balance md:text-5xl",
            isLight ? "text-offwhite" : "text-navy-950"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.16}>
          <p
            className={cn(
              "mt-5 text-base leading-relaxed md:text-[1.05rem]",
              isLight ? "text-offwhite/70" : "text-slate"
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
