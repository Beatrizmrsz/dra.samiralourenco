import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contato",
  description: "Agende uma consulta com a Dra. Samira Lourenço. Atendimento em Brasília e em todo o Brasil.",
};

export default function ContatoPage() {
  return (
    <>
      <PageHero
        kicker="Contato"
        title="Vamos conversar sobre o seu caso"
        description="Preencha o formulário ou fale diretamente pelo WhatsApp — o primeiro contato é o ponto de partida para entender a melhor estratégia."
        crumbs={[{ label: "Início", href: "/" }, { label: "Contato" }]}
      />

      <section className="bg-ivory py-24 md:py-28">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <Reveal>
              <ContactForm />
            </Reveal>

            <Reveal direction="left" delay={0.1}>
              <div className="space-y-10 border-t border-line pt-10 lg:border-t-0 lg:border-l lg:pl-14 lg:pt-0">
                <div>
                  <h3 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold-600">
                    Fale agora
                  </h3>
                  <Link
                    href={whatsappLink("Olá! Gostaria de agendar uma consulta com a Dra. Samira Lourenço.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-3 text-lg text-navy-950 transition-colors hover:text-gold-600"
                  >
                    <MessageCircle size={20} strokeWidth={1.5} className="text-gold-600" />
                    WhatsApp
                  </Link>
                </div>

                <div>
                  <h3 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold-600">Endereço</h3>
                  <Link
                    href={siteConfig.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex gap-3 text-sm leading-relaxed text-slate transition-colors hover:text-navy-900"
                  >
                    <MapPin size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold-600" />
                    <span>
                      {siteConfig.address.line1}
                      <br />
                      {siteConfig.address.line2}
                      <br />
                      {siteConfig.address.city} – {siteConfig.address.state}
                    </span>
                  </Link>
                </div>

                <div>
                  <h3 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold-600">Telefone</h3>
                  <Link href={`tel:${siteConfig.contact.phoneE164}`} className="mt-4 flex items-center gap-3 text-sm text-slate transition-colors hover:text-navy-900">
                    <Phone size={20} strokeWidth={1.5} className="text-gold-600" />
                    {siteConfig.contact.phoneDisplay}
                  </Link>
                </div>

                <div>
                  <h3 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold-600">
                    Horário de atendimento
                  </h3>
                  <div className="mt-4 space-y-2">
                    {siteConfig.hours.map((h) => (
                      <div key={h.day} className="flex items-center gap-3 text-sm text-slate">
                        <Clock size={20} strokeWidth={1.5} className="text-gold-600" />
                        {h.day} — {h.time}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold-600">Instagram</h3>
                  <Link
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex items-center gap-3 text-sm text-slate transition-colors hover:text-navy-900"
                  >
                    <InstagramIcon size={20} strokeWidth={1.5} className="text-gold-600" />
                    {siteConfig.social.instagramHandle}
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          {/* TODO(assets/integration): replace with an embedded Google Map
              (iframe with an API key or a static map image) once available. */}
          <Reveal delay={0.15}>
            <div className="mt-20 flex h-72 w-full items-center justify-center border border-line bg-offwhite text-sm uppercase tracking-[0.14em] text-slate/60">
              Mapa — {siteConfig.address.city}/{siteConfig.address.state}
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
