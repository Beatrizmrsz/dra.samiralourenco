import {
  Scale,
  ShieldCheck,
  Stethoscope,
  ShoppingBag,
  HeartPulse,
  HandCoins,
  HeartCrack,
  Building2,
  BookOpenCheck,
  type LucideIcon,
} from "lucide-react";

export interface PracticeArea {
  slug: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  description: string;
  topics: string[];
  image?: string;
  video?: string;
}

// Fallback banner for the areas that don't have dedicated media yet.
export const DEFAULT_AREA_IMAGE = "/images/areas-de-atuacao.jpg";
export const DEFAULT_AREA_VIDEO = "/videos/areas-de-atuacao.mp4";

export const practiceAreas: PracticeArea[] = [
  {
    slug: "direito-civil",
    title: "Direito Civil",
    icon: Scale,
    summary: "Estratégia técnica para conflitos patrimoniais, contratuais e familiares complexos.",
    description:
      "Atuação consultiva e contenciosa em Direito Civil, com foco na construção de estratégias jurídicas sólidas para litígios patrimoniais, contratuais e de família, sempre priorizando soluções eficazes e seguras para o cliente.",
    topics: [
      "Contratos e obrigações",
      "Litígios patrimoniais",
      "Direito de família e sucessões",
      "Ações possessórias",
    ],
  },
  {
    slug: "responsabilidade-civil",
    title: "Responsabilidade Civil",
    icon: ShieldCheck,
    summary: "Apuração de responsabilidade e reparação integral em casos de alta complexidade técnica.",
    description:
      "Condução de casos que exigem apuração rigorosa de nexo causal e culpa, com produção de prova técnica qualificada para assegurar a reparação integral do dano sofrido pelo cliente.",
    topics: [
      "Responsabilidade civil contratual e extracontratual",
      "Perícias e prova técnica",
      "Reparação integral de danos",
      "Responsabilidade civil do Estado",
    ],
    image: "/images/responsabilidade-civil.jpg",
    video: "/videos/responsabilidade-civil.mp4",
  },
  {
    slug: "erro-medico",
    title: "Erro Médico",
    icon: Stethoscope,
    summary: "Defesa técnica de vítimas de negligência, imprudência e imperícia na área da saúde.",
    description:
      "Atuação especializada em casos de erro médico e hospitalar, com análise criteriosa de prontuários e laudos periciais para demonstrar a falha na prestação do serviço de saúde e assegurar a devida reparação.",
    topics: [
      "Negligência, imprudência e imperícia",
      "Análise de prontuário e laudos",
      "Responsabilidade de hospitais e clínicas",
      "Indenização por sequelas e óbito",
    ],
    image: "/images/erro-medico.jpg",
  },
  {
    slug: "direito-do-consumidor",
    title: "Direito do Consumidor",
    icon: ShoppingBag,
    summary: "Defesa de direitos em relações de consumo desequilibradas e abusivas.",
    description:
      "Representação de consumidores em conflitos com fornecedores de produtos e serviços, buscando o reequilíbrio da relação de consumo e a reparação de danos decorrentes de práticas abusivas.",
    topics: [
      "Cláusulas e práticas abusivas",
      "Cobranças indevidas",
      "Vícios de produtos e serviços",
      "Negativação indevida",
    ],
    image: "/images/direito-do-consumidor.jpg",
    video: "/videos/direito-do-consumidor.mp4",
  },
  {
    slug: "planos-de-saude",
    title: "Planos de Saúde",
    icon: HeartPulse,
    summary: "Garantia de acesso a tratamentos, procedimentos e coberturas negadas indevidamente.",
    description:
      "Atuação em conflitos com operadoras de planos de saúde, incluindo negativas de cobertura, reajustes abusivos e descredenciamento de prestadores, com foco em soluções rápidas e eficazes, inclusive em caráter de urgência.",
    topics: [
      "Negativa de cobertura e procedimentos",
      "Medidas de urgência",
      "Reajustes abusivos de mensalidade",
      "Rescisão unilateral de contrato",
    ],
    image: "/images/planos-de-saude.jpg",
    video: "/videos/planos-de-saude.mp4",
  },
  {
    slug: "indenizacoes",
    title: "Indenizações",
    icon: HandCoins,
    summary: "Condução estratégica de pedidos de indenização com foco em resultado.",
    description:
      "Estruturação de pedidos indenizatórios tecnicamente fundamentados, com dimensionamento adequado dos danos sofridos e acompanhamento próximo em todas as fases do processo.",
    topics: [
      "Dimensionamento técnico do dano",
      "Acordos extrajudiciais estratégicos",
      "Execução e cumprimento de sentença",
      "Acompanhamento processual próximo",
    ],
  },
  {
    slug: "danos-morais",
    title: "Danos Morais",
    icon: HeartCrack,
    summary: "Reparação de violações a direitos da personalidade com abordagem técnica e sensível.",
    description:
      "Atuação dedicada à reparação de danos morais decorrentes de violações a direitos da personalidade, com construção de narrativa jurídica clara e fundamentação sólida para o arbitramento justo da indenização.",
    topics: [
      "Violação a direitos da personalidade",
      "Exposição indevida e constrangimento",
      "Fundamentação para arbitramento justo",
      "Danos morais em relação de consumo",
    ],
  },
  {
    slug: "danos-materiais",
    title: "Danos Materiais",
    icon: Building2,
    summary: "Comprovação e cobrança de prejuízos patrimoniais efetivos e lucros cessantes.",
    description:
      "Apuração detalhada de prejuízos patrimoniais, com produção de prova documental e pericial robusta para assegurar o ressarcimento integral de danos emergentes e lucros cessantes.",
    topics: [
      "Danos emergentes e lucros cessantes",
      "Prova documental e pericial",
      "Reparação de bens e patrimônio",
      "Cobrança de prejuízos comprovados",
    ],
  },
  {
    slug: "consultoria-juridica",
    title: "Consultoria Jurídica",
    icon: BookOpenCheck,
    summary: "Assessoria preventiva para reduzir riscos antes que se tornem litígios.",
    description:
      "Consultoria jurídica preventiva para pessoas físicas e empresas, com diagnóstico de riscos, revisão contratual e orientação estratégica contínua para decisões seguras.",
    topics: [
      "Diagnóstico e mapeamento de riscos",
      "Revisão e elaboração de contratos",
      "Pareceres jurídicos estratégicos",
      "Assessoria preventiva contínua",
    ],
    image: "/images/consultoria-juridica.jpg",
    video: "/videos/consultoria-juridica.mp4",
  },
];

export function getPracticeAreaBySlug(slug: string) {
  return practiceAreas.find((area) => area.slug === slug);
}
