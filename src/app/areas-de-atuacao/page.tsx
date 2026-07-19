import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { practiceAreas } from "@/lib/data/practice-areas";

export const metadata: Metadata = {
  title: "Áreas de Atuação",
  description:
    "Conheça as áreas de atuação do escritório: Direito Civil, Responsabilidade Civil, Erro Médico, Direito do Consumidor, Planos de Saúde e mais.",
};

export default function AreasDeAtuacaoPage() {
  return (
    <>
      <PageHero
        kicker="Áreas de Atuação"
        title="Nove frentes, um mesmo compromisso técnico"
        description="Cada área de atuação reflete anos de estudo aprofundado e prática dedicada aos casos mais sensíveis e complexos."
        crumbs={[{ label: "Início", href: "/" }, { label: "Áreas de Atuação" }]}
        image="/images/areas-de-atuacao.jpg"
        imageAlt="Dra. Samira Lourenço revisando documentos no escritório"
        video="/videos/areas-de-atuacao.mp4"
      />

      <section className="bg-offwhite py-24 md:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-px overflow-hidden bg-line sm:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map((area, i) => {
              const Icon = area.icon;
              return (
                <Reveal key={area.slug} delay={(i % 3) * 0.08}>
                  <Link
                    href={`/areas-de-atuacao/${area.slug}`}
                    className="group flex h-full flex-col justify-between bg-offwhite p-8 transition-colors duration-300 hover:bg-navy-900 md:p-10"
                  >
                    <div>
                      <Icon size={28} strokeWidth={1.25} className="text-gold-600 transition-colors group-hover:text-gold-400" />
                      <h2 className="mt-6 font-serif text-2xl text-navy-950 transition-colors group-hover:text-offwhite">
                        {area.title}
                      </h2>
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

      <FinalCTA />
    </>
  );
}
