import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/lib/data/process";

export function Process() {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal direction="right" className="relative hidden lg:block">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/images/processo.jpg"
                alt="Acompanhamento próximo de cada etapa do caso"
                fill
                sizes="35vw"
                className="object-cover object-[65%_30%]"
              />
              <div className="absolute inset-5 border border-gold-500/25" />
            </div>
          </Reveal>

          <div>
            <SectionHeading
              kicker="Processo de Atendimento"
              title="Um caminho claro, do primeiro contato à resolução"
              className="max-w-none"
            />

            <div className="mt-12">
              {processSteps.map((step) => (
                <Reveal key={step.number}>
                  <div className="flex gap-5 border-l-2 border-line py-6 pl-6">
                    <span className="shrink-0 font-serif text-2xl text-gold-500">{step.number}</span>
                    <div>
                      <h3 className="font-serif text-xl text-navy-950">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate">{step.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
