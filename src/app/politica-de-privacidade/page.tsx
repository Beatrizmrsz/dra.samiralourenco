import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Política de privacidade e proteção de dados do escritório Samira Lourenço Advocacia e Consultoria Jurídica.",
};

export default function PoliticaDePrivacidadePage() {
  return (
    <>
      <PageHero
        kicker="Transparência"
        title="Política de Privacidade"
        crumbs={[{ label: "Início", href: "/" }, { label: "Política de Privacidade" }]}
      />
      <section className="bg-ivory py-24 md:py-28">
        <Container>
          <div className="mx-auto max-w-2xl space-y-8 text-sm leading-relaxed text-slate">
            <p>
              {siteConfig.fullName} respeita a privacidade de seus clientes e visitantes e está
              comprometida com a proteção de dados pessoais, em conformidade com a Lei Geral de
              Proteção de Dados (Lei nº 13.709/2018 — LGPD).
            </p>
            <div>
              <h2 className="font-serif text-xl text-navy-950">Dados coletados</h2>
              <p className="mt-3">
                Coletamos apenas os dados fornecidos voluntariamente por meio do formulário de
                contato — nome, e-mail, telefone e mensagem — com a finalidade exclusiva de
                responder à solicitação e, quando aplicável, prestar serviços jurídicos.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-xl text-navy-950">Uso das informações</h2>
              <p className="mt-3">
                As informações fornecidas não são compartilhadas com terceiros para fins
                comerciais e são utilizadas exclusivamente no contexto da relação
                advogado-cliente ou da comunicação inicial solicitada.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-xl text-navy-950">Seus direitos</h2>
              <p className="mt-3">
                Você pode solicitar, a qualquer momento, a atualização, correção ou exclusão de
                seus dados, entrando em contato pelo e-mail{" "}
                <a href={`mailto:${siteConfig.contact.email}`} className="text-navy-900 underline decoration-gold-500 underline-offset-4">
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
