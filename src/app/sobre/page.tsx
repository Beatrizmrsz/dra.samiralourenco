import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { About } from "@/components/sections/About";
import { Differentials } from "@/components/sections/Differentials";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a Dra. Samira Lourenço: advocacia artesanal, atendimento personalizado e atuação técnica em casos complexos.",
};

export default function SobrePage() {
  return (
    <>
      <PageHero
        kicker="Sobre"
        title="Uma advocacia construída caso a caso"
        description="Atuação técnica, próxima e estratégica, dedicada a transformar situações complexas em caminhos jurídicos claros."
        crumbs={[{ label: "Início", href: "/" }, { label: "Sobre" }]}
      />
      <About />
      <Differentials />
      <FinalCTA />
    </>
  );
}
