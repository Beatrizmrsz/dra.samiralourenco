import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stars({ count = 5, className }: { count?: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-1", className)} aria-label={`${count} de 5 estrelas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          strokeWidth={1.5}
          className={i < count ? "fill-gold-500 text-gold-500" : "fill-transparent text-line"}
        />
      ))}
    </div>
  );
}
