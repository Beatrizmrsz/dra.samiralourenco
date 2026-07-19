import Image from "next/image";
import { Calendar, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { whatsappLink } from "@/lib/site-config";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-28 md:py-36">
      <Image
        src="/images/cta-final.jpg"
        alt="Dra. Samira Lourenço junto à janela do escritório"
        fill
        sizes="100vw"
        className="object-cover object-[50%_30%]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,24,48,0.78)_0%,rgba(10,24,48,0.88)_55%,rgba(10,24,48,0.94)_100%)]" />
      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <div className="mx-auto flex items-center justify-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.28em] text-gold-400">
              <span className="h-px w-8 bg-current" />
              Fale conosco
              <span className="h-px w-8 bg-current" />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.15] text-offwhite text-balance md:text-5xl">
              Seu caso merece uma estratégia jurídica personalizada.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-5 max-w-lg text-[1.02rem] leading-relaxed text-offwhite/65">
              Agende uma conversa inicial e entenda, com clareza, o caminho jurídico mais
              adequado para o seu caso.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button href="/contato" variant="primary" className="bg-gold-500 text-navy-950 hover:bg-gold-400" icon={<Calendar size={15} strokeWidth={1.75} />}>
                Agendar Consulta
              </Button>
              <Button
                href={whatsappLink("Olá! Gostaria de agendar uma consulta com a Dra. Samira Lourenço.")}
                variant="outline-light"
                target="_blank"
                rel="noopener noreferrer"
                icon={<MessageCircle size={15} strokeWidth={1.75} />}
              >
                WhatsApp
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
