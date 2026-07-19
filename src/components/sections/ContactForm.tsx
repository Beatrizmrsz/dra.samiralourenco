"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { practiceAreas } from "@/lib/data/practice-areas";

const inputClasses =
  "w-full border-b border-navy-900/20 bg-transparent py-3 text-sm text-navy-950 outline-none transition-colors placeholder:text-slate/60 focus:border-gold-500";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // TODO(backend): wire this up to a real endpoint (e.g. a Next.js Route Handler
  // at src/app/api/contact/route.ts) that sends an email or forwards to a CRM.
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setLoading(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-4 border border-gold-500/30 bg-gold-100/40 px-8 py-12">
        <CheckCircle2 size={32} strokeWidth={1.25} className="text-gold-600" />
        <h3 className="font-serif text-2xl text-navy-950">Mensagem enviada</h3>
        <p className="text-sm leading-relaxed text-slate">
          Obrigada pelo contato. Retornaremos em breve para dar continuidade à sua solicitação.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-xs uppercase tracking-[0.1em] text-slate">
            Nome completo
          </label>
          <input id="name" name="name" type="text" required className={`${inputClasses} mt-2`} placeholder="Seu nome" />
        </div>
        <div>
          <label htmlFor="phone" className="text-xs uppercase tracking-[0.1em] text-slate">
            Telefone
          </label>
          <input id="phone" name="phone" type="tel" required className={`${inputClasses} mt-2`} placeholder="(00) 00000-0000" />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="text-xs uppercase tracking-[0.1em] text-slate">
          E-mail
        </label>
        <input id="email" name="email" type="email" required className={`${inputClasses} mt-2`} placeholder="seu@email.com" />
      </div>

      <div>
        <label htmlFor="area" className="text-xs uppercase tracking-[0.1em] text-slate">
          Área de interesse
        </label>
        <select id="area" name="area" required className={`${inputClasses} mt-2`} defaultValue="">
          <option value="" disabled>
            Selecione uma área
          </option>
          {practiceAreas.map((area) => (
            <option key={area.slug} value={area.title}>
              {area.title}
            </option>
          ))}
          <option value="Outro">Outro assunto</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-xs uppercase tracking-[0.1em] text-slate">
          Mensagem
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className={`${inputClasses} mt-2 resize-none`}
          placeholder="Conte brevemente sobre o seu caso"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="group inline-flex items-center gap-2.5 bg-navy-900 px-8 py-4 text-[0.8rem] font-medium uppercase tracking-[0.14em] text-offwhite transition-colors hover:bg-navy-800 disabled:opacity-60"
      >
        {loading ? "Enviando..." : "Enviar mensagem"}
        <Send size={15} strokeWidth={1.75} className="transition-transform group-hover:translate-x-0.5" />
      </button>
    </form>
  );
}
