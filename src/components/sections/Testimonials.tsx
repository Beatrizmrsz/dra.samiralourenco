"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Stars } from "@/components/ui/Stars";
import { testimonials } from "@/lib/data/testimonials";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % total), 7000);
    return () => clearInterval(id);
  }, [total]);

  const next = () => setIndex((i) => (i + 1) % total);
  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const current = testimonials[index];

  return (
    <section className="bg-offwhite py-24 md:py-32">
      <Container>
        <SectionHeading kicker="Depoimentos" title="A confiança de quem já foi atendido" align="center" className="mx-auto" />

        <div className="mt-16 grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal direction="right" className="relative hidden lg:block">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/images/depoimentos.jpg"
                alt="Dra. Samira Lourenço cumprimentando um cliente"
                fill
                sizes="35vw"
                className="object-cover object-[50%_25%]"
              />
              <div className="absolute inset-5 border border-gold-500/25" />
            </div>
          </Reveal>

          <div className="relative mx-auto w-full max-w-2xl lg:mx-0">
            <Quote size={44} strokeWidth={1} className="text-gold-400/60 lg:mx-0" />

            <div className="relative mt-6 min-h-[220px] sm:min-h-[180px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex flex-col items-start text-left"
                >
                  <p className="font-serif text-2xl leading-relaxed text-navy-950 md:text-3xl">
                    “{current.quote}”
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <Stars count={current.rating} />
                    <span className="text-xs uppercase tracking-[0.12em] text-slate">Avaliação {current.source}</span>
                  </div>
                  <p className="mt-4 text-sm font-medium text-navy-900">
                    {current.name} <span className="font-normal text-slate">— {current.context}</span>
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <button
                type="button"
                onClick={prev}
                aria-label="Depoimento anterior"
                className="flex h-10 w-10 items-center justify-center border border-navy-900/15 text-navy-900 transition-colors hover:border-gold-500 hover:text-gold-600"
              >
                <ChevronLeft size={17} strokeWidth={1.5} />
              </button>
              <div className="flex items-center gap-2">
                {testimonials.map((t, i) => (
                  <button
                    key={t.name}
                    aria-label={`Ver depoimento de ${t.name}`}
                    onClick={() => setIndex(i)}
                    className={`h-1.5 transition-all ${i === index ? "w-6 bg-gold-500" : "w-1.5 bg-navy-900/20"}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={next}
                aria-label="Próximo depoimento"
                className="flex h-10 w-10 items-center justify-center border border-navy-900/15 text-navy-900 transition-colors hover:border-gold-500 hover:text-gold-600"
              >
                <ChevronRight size={17} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
