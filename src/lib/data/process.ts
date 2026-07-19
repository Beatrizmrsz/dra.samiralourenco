export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Primeiro contato",
    description: "Conversa inicial para entender o contexto do seu caso e esclarecer as primeiras dúvidas.",
  },
  {
    number: "02",
    title: "Análise do caso",
    description: "Estudo aprofundado da documentação e dos fatos para avaliar riscos e possibilidades reais.",
  },
  {
    number: "03",
    title: "Planejamento estratégico",
    description: "Definição do caminho jurídico mais adequado, com metas claras e objetivos alinhados.",
  },
  {
    number: "04",
    title: "Execução",
    description: "Condução técnica de cada etapa, com rigor processual e atenção aos detalhes.",
  },
  {
    number: "05",
    title: "Acompanhamento",
    description: "Atualizações constantes e suporte próximo até a resolução definitiva do caso.",
  },
];
