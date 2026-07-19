import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const isLight = tone === "light";

  return (
    <Link href="/" className="flex items-center gap-3">
      <Image
        src={isLight ? "/images/logo/logo-mark-on-dark.png" : "/images/logo/logo-mark-on-light.png"}
        alt=""
        width={34}
        height={47}
        priority
        className="h-10 w-auto shrink-0"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-[1.4rem] tracking-wide",
            isLight ? "text-offwhite" : "text-navy-950"
          )}
        >
          Samira Lourenço
        </span>
        <span
          className={cn(
            "mt-1 text-[0.6rem] font-medium uppercase tracking-[0.32em]",
            isLight ? "text-offwhite/60" : "text-slate"
          )}
        >
          Advocacia &amp; Consultoria Jurídica
        </span>
      </span>
    </Link>
  );
}
