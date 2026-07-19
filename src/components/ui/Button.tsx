import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "outline-light" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap px-8 py-4 text-[0.8rem] font-medium uppercase tracking-[0.14em] transition-all duration-300 ease-out";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-navy-900 text-offwhite hover:bg-navy-800 before:absolute before:inset-0 before:border before:border-gold-500/0 hover:before:border-gold-500/40",
  outline:
    "border border-navy-900/25 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-offwhite",
  "outline-light":
    "border border-offwhite/35 text-offwhite hover:border-gold-400 hover:bg-offwhite/5",
  ghost: "text-navy-900 hover:text-gold-600",
};

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  target?: string;
  rel?: string;
}

export function Button({
  href,
  onClick,
  variant = "primary",
  className,
  children,
  icon,
  target,
  rel,
}: ButtonProps) {
  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes} target={target} rel={rel} onClick={onClick}>
        <span>{children}</span>
        {icon}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes} type="button">
      <span>{children}</span>
      {icon}
    </button>
  );
}
