"use client";

import { motion } from "framer-motion";
import { ArrowDown, Calendar, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BackgroundMedia } from "@/components/ui/BackgroundMedia";
import { whatsappLink } from "@/lib/site-config";

const heading = ["Advocacia estratégica", "para conflitos complexos."];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  return (
    <section className="bg-grain-navy relative flex min-h-[100svh] w-full overflow-hidden">
      <div className="grid w-full lg:grid-cols-[1.05fr_0.95fr]">
        {/* Text column */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="relative z-10 flex flex-col justify-center px-6 pt-32 pb-20 md:px-10 lg:px-16 lg:pt-20 lg:pb-20"
        >
          <motion.div variants={item} className="flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.3em] text-gold-400">
            <span className="h-px w-8 bg-current" />
            Samira Lourenço Advocacia
          </motion.div>

          <h1 className="mt-7 font-serif text-[2.75rem] font-medium leading-[1.05] text-offwhite text-balance sm:text-6xl lg:text-[4.2rem]">
            {heading.map((line) => (
              <span key={line} className="block overflow-hidden">
                <motion.span variants={item} className="block">
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={item} className="mt-7 max-w-md text-[1.05rem] leading-relaxed text-offwhite/70">
            Atuação especializada em Direito Civil, Responsabilidade Civil, Danos Pessoais e
            litígios de alta complexidade — com estratégia jurídica construída caso a caso.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="/contato" variant="primary" className="bg-gold-500 text-navy-950 hover:bg-gold-400" icon={<Calendar size={15} strokeWidth={1.75} />}>
              Agendar Consulta
            </Button>
            <Button
              href={whatsappLink("Olá! Gostaria de agendar uma consulta com a Dra. Samira Lourenço.")}
              variant="outline-light"
              target="_blank"
              rel="noopener noreferrer"
              icon={<MessageCircle size={15} strokeWidth={1.75} />}
            >
              WhatsApp
            </Button>
          </motion.div>
        </motion.div>

        {/* Portrait column */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[46vh] lg:min-h-full"
        >
          <BackgroundMedia
            videoSrc="/videos/hero.mp4"
            imageSrc="/images/hero.jpg"
            alt="Dra. Samira Lourenço em seu escritório"
            priority
            sizes="(min-width: 1024px) 48vw, 100vw"
            objectPosition="78% 28%"
          />
          <div className="absolute inset-0 bg-[linear-gradient(150deg,rgba(10,24,48,0.15)_0%,rgba(10,24,48,0.35)_60%,rgba(10,24,48,0.55)_100%)]" />
          <div className="absolute inset-6 border border-gold-400/25 lg:inset-10" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950/80 to-transparent lg:hidden" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-2 text-offwhite/60"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">Role para conhecer</span>
        <ArrowDown size={16} strokeWidth={1.5} className="animate-bounce" />
      </motion.div>
    </section>
  );
}
