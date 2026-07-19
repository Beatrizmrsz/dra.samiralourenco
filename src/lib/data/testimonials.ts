export interface Testimonial {
  name: string;
  context: string;
  quote: string;
  rating: number;
  source: "Google";
}

export const testimonials: Testimonial[] = [
  {
    name: "Fernanda A.",
    context: "Caso de plano de saúde",
    quote:
      "Fui atendida com uma atenção que eu não esperava encontrar em um escritório de advocacia. A Dra. Samira explicou cada etapa do processo e conseguimos reverter a negativa em poucos dias.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Ricardo M.",
    context: "Caso de responsabilidade civil",
    quote:
      "Estratégia clara desde a primeira reunião. Senti segurança em cada decisão tomada ao longo do processo, com comunicação transparente do início ao fim.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Camila S.",
    context: "Consultoria preventiva para empresa",
    quote:
      "Contratamos a consultoria jurídica preventiva e evitamos diversos riscos contratuais. Um trabalho técnico, discreto e extremamente competente.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Paulo H.",
    context: "Caso de erro médico",
    quote:
      "Um momento muito difícil da minha vida foi conduzido com profissionalismo e humanidade. Recomendo sem qualquer ressalva.",
    rating: 5,
    source: "Google",
  },
];
