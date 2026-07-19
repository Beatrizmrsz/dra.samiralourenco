import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { BackgroundMedia } from "@/components/ui/BackgroundMedia";

const highlights = [
  "Advocacia artesanal",
  "Atendimento personalizado",
  "Estratégia jurídica sob medida",
  "Casos complexos",
  "Consultoria preventiva",
];

const stats = [
  { value: 12, suffix: "+", label: "Anos de experiência" },
  { value: 500, suffix: "+", label: "Clientes atendidos" },
  { value: 98, suffix: "%", label: "Avaliações positivas" },
];

export function About() {
  return (
    <section id="sobre" className="bg-ivory py-24 md:py-32">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal direction="right" className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-navy-900">
              <BackgroundMedia
                videoSrc="/videos/sobre.mp4"
                imageSrc="/images/sobre.jpg"
                alt="Dra. Samira Lourenço caminhando pela biblioteca do escritório"
                sizes="(min-width: 1024px) 38vw, 100vw"
                objectPosition="62% 18%"
              />
              <div className="absolute -inset-x-4 -bottom-4 h-px bg-gold-500/40 lg:-inset-x-6" />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden w-40 border border-gold-500/30 bg-ivory px-6 py-5 shadow-elegant lg:block">
              <p className="font-serif text-3xl text-navy-950">OAB</p>
              <p className="mt-1 text-[0.68rem] uppercase tracking-[0.18em] text-slate">
                Regularmente inscrita
              </p>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              kicker="Sobre"
              title="Dra. Samira Lourenço"
              className="max-w-none"
            />

            <Reveal delay={0.1}>
              <div className="mt-6 space-y-4 text-[1.02rem] leading-relaxed text-slate">
                <p>
                  Advogada dedicada a uma atuação artesanal — próxima, técnica e estratégica.
                  Cada caso recebe atenção individual, com estudo aprofundado dos fatos e
                  construção de um caminho jurídico desenhado especificamente para os
                  objetivos do cliente.
                </p>
                <p>
                  A atuação abrange desde a consultoria preventiva, voltada a reduzir riscos
                  antes que se tornem litígios, até a condução técnica de casos complexos que
                  exigem rigor, sensibilidade e domínio processual.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-navy-900">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center border border-gold-500/50 text-gold-600">
                      <Check size={12} strokeWidth={2} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-line pt-8">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-serif text-4xl text-navy-950 md:text-5xl">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-2 text-[0.72rem] uppercase tracking-[0.1em] text-slate">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
