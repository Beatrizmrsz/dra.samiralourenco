export const siteConfig = {
  name: "Samira Lourenço",
  fullName: "Samira Lourenço Advocacia e Consultoria Jurídica",
  shortName: "Samira Lourenço Advocacia",
  description:
    "Advocacia estratégica para conflitos complexos. Atuação especializada em Direito Civil, Responsabilidade Civil, Danos Pessoais e litígios de alta complexidade.",
  url: "https://www.slourencoadv.com.br",
  locale: "pt_BR",

  contact: {
    phoneDisplay: "(61) 99999-9999",
    phoneE164: "+5561999999999",
    whatsappNumber: "5561981989180",
    email: "contato@slourencoadv.com.br",
  },

  address: {
    line1: "Complexo Brasil 21",
    line2: "SHS Quadra 06, Bloco A, Sala 501",
    city: "Brasília",
    state: "DF",
    zip: "70322-915",
    country: "BR",
    mapsUrl: "https://maps.google.com/?q=SHS+Quadra+06+Bloco+A+Brasília+DF",
  },

  hours: [
    { day: "Segunda a sexta", time: "09h às 18h" },
    { day: "Sábado", time: "Mediante agendamento" },
  ],

  social: {
    instagram: "https://www.instagram.com/slourencoadv/",
    instagramHandle: "@slourencoadv",
  },
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
