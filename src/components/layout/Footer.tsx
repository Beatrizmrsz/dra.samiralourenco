import Link from "next/link";
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";
import { siteConfig, whatsappLink } from "@/lib/site-config";

const quickLinks = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Áreas de Atuação", href: "/#areas-de-atuacao" },
  { label: "Diferenciais", href: "/#diferenciais" },
  { label: "Conteúdo", href: "/#conteudo" },
  { label: "Contato", href: "/contato" },
];

export function Footer() {
  return (
    <footer className="bg-navy-950 pt-20 text-offwhite/70">
      <Container>
        <div className="grid grid-cols-1 gap-12 border-b border-offwhite/10 pb-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-[26ch] text-sm leading-relaxed">
              Advocacia estratégica para conflitos complexos, com atendimento próximo e
              personalizado.
            </p>
            <Link
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-10 w-10 items-center justify-center border border-offwhite/15 text-offwhite/70 transition-colors hover:border-gold-400 hover:text-gold-400"
              aria-label="Instagram"
            >
              <InstagramIcon size={17} strokeWidth={1.5} />
            </Link>
          </div>

          <div>
            <h4 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold-400">Links rápidos</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-offwhite">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/politica-de-privacidade" className="transition-colors hover:text-offwhite">
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold-400">Contato</h4>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin size={17} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold-400/80" />
                <Link href={siteConfig.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-offwhite">
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.line2}
                  <br />
                  {siteConfig.address.city} – {siteConfig.address.state}
                </Link>
              </li>
              <li className="flex gap-3">
                <Phone size={17} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold-400/80" />
                <Link href={`tel:${siteConfig.contact.phoneE164}`} className="transition-colors hover:text-offwhite">
                  {siteConfig.contact.phoneDisplay}
                </Link>
              </li>
              <li className="flex gap-3">
                <MessageCircle size={17} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold-400/80" />
                <Link href={whatsappLink("Olá! Gostaria de falar com a Dra. Samira Lourenço.")} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-offwhite">
                  WhatsApp
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold-400">Horário de Atendimento</h4>
            <ul className="mt-5 space-y-4 text-sm">
              {siteConfig.hours.map((h) => (
                <li key={h.day} className="flex gap-3">
                  <Clock size={17} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold-400/80" />
                  <span>
                    {h.day}
                    <br />
                    <span className="text-offwhite/50">{h.time}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-8 text-xs text-offwhite/40 sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.fullName}. Todos os direitos reservados.</p>
          <p>CNPJ 00.000.000/0001-00 · OAB/DF 00.000</p>
        </div>
      </Container>
    </footer>
  );
}
