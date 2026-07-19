import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { BackgroundMedia } from "@/components/ui/BackgroundMedia";
import { differentials } from "@/lib/data/differentials";

export function Differentials() {
  return (
    <section id="diferenciais" className="bg-navy-950 py-24 md:py-32">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal direction="right" className="relative hidden lg:block">
            <div className="relative h-full min-h-[520px] w-full overflow-hidden">
              <BackgroundMedia
                videoSrc="/videos/diferenciais.mp4"
                imageSrc="/images/diferenciais.jpg"
                alt="Dra. Samira Lourenço em reunião com cliente"
                sizes="45vw"
                objectPosition="50% 20%"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent" />
              <div className="absolute inset-8 border border-gold-400/20" />
            </div>
          </Reveal>

          <div>
            <SectionHeading
              kicker="Diferenciais"
              title="Por que clientes confiam nesta atuação"
              tone="light"
              className="max-w-none"
            />

            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
              {differentials.map((item, i) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={0.06 * i} direction={i % 2 === 0 ? "left" : "right"}>
                    <div className="flex gap-4">
                      <Icon size={22} strokeWidth={1.25} className="mt-0.5 shrink-0 text-gold-400" />
                      <div>
                        <h3 className="font-serif text-xl text-offwhite">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-offwhite/60">{item.description}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
