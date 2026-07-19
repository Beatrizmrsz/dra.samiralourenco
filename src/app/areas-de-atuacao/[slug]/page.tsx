import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, MessageCircle, Check, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import {
  practiceAreas,
  getPracticeAreaBySlug,
  DEFAULT_AREA_IMAGE,
  DEFAULT_AREA_VIDEO,
} from "@/lib/data/practice-areas";
import { whatsappLink } from "@/lib/site-config";

export function generateStaticParams() {
  return practiceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);
  if (!area) return {};
  return {
    title: area.title,
    description: area.summary,
  };
}

export default async function PracticeAreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);
  if (!area) notFound();

  const Icon = area.icon;
  const related = practiceAreas.filter((a) => a.slug !== area.slug).slice(0, 3);
  // Only fall back to the generic "áreas de atuação" video for areas that never got
  // dedicated photography either — an area with its own photo but no video (Erro Médico)
  // keeps just the still image, per the source material available.
  const video = area.video ?? (area.image ? undefined : DEFAULT_AREA_VIDEO);

  return (
    <>
      <PageHero
        kicker="Área de Atuação"
        title={area.title}
        description={area.summary}
        crumbs={[
          { label: "Início", href: "/" },
          { label: "Áreas de Atuação", href: "/areas-de-atuacao" },
          { label: area.title },
        ]}
        image={area.image ?? DEFAULT_AREA_IMAGE}
        imageAlt={`Dra. Samira Lourenço — ${area.title}`}
        video={video}
      />

      <section className="bg-ivory py-24 md:py-28">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <Reveal>
              <Icon size={36} strokeWidth={1.1} className="text-gold-600" />
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate">{area.description}</p>

              <h2 className="mt-12 font-serif text-2xl text-navy-950">Atuamos especificamente em</h2>
              <ul className="mt-6 space-y-4">
                {area.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-3 text-sm text-navy-900">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-gold-500/50 text-gold-600">
                      <Check size={12} strokeWidth={2} />
                    </span>
                    {topic}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal direction="left" delay={0.1}>
              <div className="border border-line bg-offwhite p-10">
                <h3 className="font-serif text-2xl text-navy-950">Precisa de orientação nesse tema?</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  Agende uma conversa inicial para entender o melhor caminho jurídico para o seu caso.
                </p>
                <div className="mt-8 flex flex-col gap-3">
                  <Button href="/contato" variant="primary" className="w-full" icon={<Calendar size={15} strokeWidth={1.75} />}>
                    Agendar Consulta
                  </Button>
                  <Button
                    href={whatsappLink(`Olá! Gostaria de falar sobre um caso de ${area.title}.`)}
                    variant="outline"
                    className="w-full"
                    target="_blank"
                    rel="noopener noreferrer"
                    icon={<MessageCircle size={15} strokeWidth={1.75} />}
                  >
                    WhatsApp
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-24 border-t border-line pt-16">
            <h2 className="font-serif text-2xl text-navy-950">Outras áreas de atuação</h2>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {related.map((item) => (
                <Link key={item.slug} href={`/areas-de-atuacao/${item.slug}`} className="group">
                  <h3 className="font-serif text-xl text-navy-950 transition-colors group-hover:text-gold-600">
                    {item.title}
                  </h3>
                  <span className="mt-2 inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-slate">
                    Saiba mais
                    <ArrowRight size={13} strokeWidth={1.75} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
