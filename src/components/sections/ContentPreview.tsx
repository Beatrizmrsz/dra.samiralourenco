import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { posts } from "@/lib/data/posts";

export function ContentPreview() {
  return (
    <section id="conteudo" className="bg-ivory py-24 md:py-32">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            kicker="Conteúdo"
            title="Orientação jurídica que esclarece"
            description="Análises objetivas sobre os temas mais recorrentes nos casos que conduzimos."
            className="max-w-none"
          />
          <Reveal delay={0.1} className="shrink-0">
            <Button href="/blog" variant="outline" icon={<ArrowRight size={15} strokeWidth={1.75} />}>
              Ver todos
            </Button>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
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
                <h3 className="mt-5 font-serif text-xl leading-tight text-navy-950 transition-colors group-hover:text-gold-600">
                  {post.title}
                </h3>
                <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-slate">
                  {post.excerpt}
                </p>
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
  );
}
