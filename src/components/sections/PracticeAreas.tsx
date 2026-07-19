import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { practiceAreas } from "@/lib/data/practice-areas";

export function PracticeAreas() {
  return (
    <section id="areas-de-atuacao" className="bg-offwhite py-24 md:py-32">
      <Container>
        <SectionHeading
          kicker="Áreas de Atuação"
          title="Atuação especializada em cada frente do seu caso"
          description="Nove frentes de atuação construídas sobre um mesmo princípio: estratégia técnica a serviço do resultado."
          align="center"
          className="mx-auto"
        />

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden bg-line sm:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.map((area, i) => {
            const Icon = area.icon;
            return (
              <Reveal key={area.slug} delay={(i % 3) * 0.08}>
                <Link
                  href={`/areas-de-atuacao/${area.slug}`}
                  className="group relative flex h-full flex-col justify-between bg-offwhite p-8 transition-colors duration-300 hover:bg-navy-900 md:p-10"
                >
                  <div>
                    <Icon size={28} strokeWidth={1.25} className="text-gold-600 transition-colors group-hover:text-gold-400" />
                    <h3 className="mt-6 font-serif text-2xl text-navy-950 transition-colors group-hover:text-offwhite">
                      {area.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate transition-colors group-hover:text-offwhite/65">
                      {area.summary}
                    </p>
                  </div>
                  <div className="mt-8 flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-navy-800 transition-colors group-hover:text-gold-400">
                    Saiba mais
                    <ArrowUpRight size={14} strokeWidth={1.75} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
