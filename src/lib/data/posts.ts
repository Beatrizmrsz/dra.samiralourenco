export interface Post {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string[];
  date: string;
  readTime: string;
  image: string;
}

export const posts: Post[] = [
  {
    slug: "como-identificar-erro-medico",
    title: "Como identificar um caso de erro médico",
    category: "Erro Médico",
    excerpt:
      "Nem toda complicação médica configura erro. Entenda os elementos que caracterizam a negligência, imprudência ou imperícia na prestação de serviços de saúde.",
    content: [
      "A complexidade de um caso de erro médico exige análise técnica cuidadosa, iniciada pela distinção entre um resultado adverso previsível e uma falha efetiva na conduta profissional.",
      "Três elementos costumam estar presentes nos casos que avançam judicialmente: a conduta do profissional ou da instituição, o dano sofrido pelo paciente e o nexo causal entre ambos, normalmente comprovado por perícia médica.",
      "Por isso, reunir prontuários, laudos e relatórios desde o primeiro contato é decisivo para a construção de uma estratégia jurídica sólida.",
    ],
    date: "2025-05-12",
    readTime: "6 min",
    image: "/images/erro-medico.jpg",
  },
  {
    slug: "negativa-cobertura-plano-saude",
    title: "Negativa de cobertura por plano de saúde: o que fazer",
    category: "Planos de Saúde",
    excerpt:
      "Negativas de procedimentos, exames e medicamentos são mais comuns do que deveriam. Saiba como agir diante de uma recusa indevida.",
    content: [
      "A negativa de cobertura é uma das queixas mais recorrentes entre beneficiários de planos de saúde, especialmente em tratamentos de alto custo ou procedimentos fora do rol da ANS.",
      "Em muitos casos, é possível obter uma decisão judicial de urgência determinando a cobertura imediata, evitando prejuízo à saúde do paciente enquanto a discussão de mérito segue seu curso.",
      "A análise detalhada do contrato e do histórico de comunicação com a operadora é o ponto de partida para qualquer estratégia bem-sucedida.",
    ],
    date: "2025-04-02",
    readTime: "5 min",
    image: "/images/planos-de-saude.jpg",
  },
  {
    slug: "direitos-do-consumidor-praticas-abusivas",
    title: "Direitos do consumidor diante de práticas abusivas",
    category: "Direito do Consumidor",
    excerpt:
      "Cláusulas contratuais desequilibradas e cobranças indevidas podem — e devem — ser contestadas. Conheça os principais direitos do consumidor.",
    content: [
      "O Código de Defesa do Consumidor estabelece um conjunto robusto de proteções voltadas a reequilibrar relações de consumo naturalmente desiguais.",
      "Cobranças indevidas, negativação sem prévia comunicação e cláusulas abusivas figuram entre as situações mais frequentes levadas ao Judiciário.",
      "Documentar cada etapa da relação com o fornecedor — contratos, protocolos de atendimento e comprovantes — fortalece significativamente a posição do consumidor.",
    ],
    date: "2025-02-18",
    readTime: "4 min",
    image: "/images/direito-do-consumidor.jpg",
  },
  {
    slug: "como-funciona-pedido-indenizacao",
    title: "Como funciona um pedido de indenização",
    category: "Indenizações",
    excerpt:
      "Entenda as etapas de um pedido indenizatório, da análise inicial do caso até o cumprimento da sentença.",
    content: [
      "Um pedido de indenização bem estruturado começa muito antes da petição inicial: exige a análise minuciosa dos fatos, da documentação disponível e do potencial de êxito da demanda.",
      "O dimensionamento correto do dano — material, moral ou estético — é determinante para o sucesso da pretensão e para a justiça do valor arbitrado.",
      "Acompanhar de perto cada fase processual, incluindo eventuais negociações para acordo, é parte essencial de uma condução estratégica.",
    ],
    date: "2025-01-09",
    readTime: "5 min",
    image: "/images/areas-de-atuacao.jpg",
  },
];

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}
