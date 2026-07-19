import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { posts } from "@/lib/data/posts";

export const metadata: Metadata = {
  title: "Conteúdo",
  description: "Artigos e orientações jurídicas sobre erro médico, planos de saúde, direito do consumidor e indenizações.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        kicker="Conteúdo"
        title="Orientação jurídica que esclarece"
        description="Análises objetivas sobre os temas mais recorrentes nos casos que conduzimos."
        crumbs={[{ label: "Início", href: "/" }, { label: "Conteúdo" }]}
        image="/images/blog.jpg"
        imageAlt="Dra. Samira Lourenço lendo e fazendo anotações"
      />

      <section className="bg-ivory py-24 md:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08}>
                <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-navy-900">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 90vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent" />
                    <div className="absolute left-4 top-4 bg-ivory px-3 py-1.5 text-[0.62rem] font-medium uppercase tracking-[0.12em] text-navy-900">
                      {post.category}
                    </div>
                  </div>
                  <h2 className="mt-5 font-serif text-xl leading-tight text-navy-950 transition-colors group-hover:text-gold-600">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-slate">{post.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-navy-800 group-hover:text-gold-600">
                    Ler mais
                    <ArrowRight size={13} strokeWidth={1.75} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
