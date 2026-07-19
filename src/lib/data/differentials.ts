import { HeartHandshake, Compass, MessageSquareText, Gavel, ShieldCheck, Target, type LucideIcon } from "lucide-react";

export interface Differential {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const differentials: Differential[] = [
  {
    icon: HeartHandshake,
    title: "Atendimento personalizado",
    description: "Cada cliente é acompanhado de perto, com atenção real às particularidades do seu caso.",
  },
  {
    icon: Compass,
    title: "Estratégias sob medida",
    description: "Nenhuma solução genérica. Cada caso recebe um plano de ação desenhado para seus objetivos.",
  },
  {
    icon: MessageSquareText,
    title: "Comunicação transparente",
    description: "Linguagem clara e atualizações constantes, sem jargões desnecessários.",
  },
  {
    icon: Gavel,
    title: "Atuação técnica",
    description: "Fundamentação rigorosa e domínio das particularidades de casos complexos.",
  },
  {
    icon: ShieldCheck,
    title: "Defesa especializada",
    description: "Conhecimento aprofundado nas áreas de maior sensibilidade e complexidade jurídica.",
  },
  {
    icon: Target,
    title: "Foco em resultados",
    description: "Decisões orientadas por dados e experiência prática, sempre com o objetivo do cliente em vista.",
  },
];
