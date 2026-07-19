import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { posts, getPostBySlug } from "@/lib/data/posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const formattedDate = new Date(post.date).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <PageHero
        kicker={post.category}
        title={post.title}
        crumbs={[
          { label: "Início", href: "/" },
          { label: "Conteúdo", href: "/blog" },
          { label: post.title },
        ]}
        image="/images/blog.jpg"
        imageAlt="Dra. Samira Lourenço lendo e fazendo anotações"
      />

      <section className="bg-ivory py-24 md:py-28">
        <Container>
          <div className="mx-auto max-w-2xl">
            <Reveal>
              <div className="flex items-center gap-6 border-b border-line pb-8 text-xs uppercase tracking-[0.1em] text-slate">
                <span className="flex items-center gap-2">
                  <Calendar size={14} strokeWidth={1.5} />
                  {formattedDate}
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={14} strokeWidth={1.5} />
                  {post.readTime} de leitura
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="prose-content mt-10 space-y-6">
                {post.content.map((paragraph, i) => (
                  <p key={i} className="text-lg leading-relaxed text-slate">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-14 border-t border-line pt-8">
                <p className="text-sm leading-relaxed text-slate">
                  Este conteúdo tem caráter informativo e não substitui uma avaliação jurídica
                  individualizada. Para orientação sobre o seu caso específico,{" "}
                  <Link href="/contato" className="text-navy-900 underline decoration-gold-500 underline-offset-4">
                    fale com a equipe
                  </Link>
                  .
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mx-auto mt-24 max-w-4xl border-t border-line pt-16">
            <h2 className="font-serif text-2xl text-navy-950">Leia também</h2>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {related.map((item) => (
                <Link key={item.slug} href={`/blog/${item.slug}`} className="group">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 640px) 30vw, 90vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-4 block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-gold-600">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-serif text-lg leading-tight text-navy-950 transition-colors group-hover:text-gold-600">
                    {item.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-slate">
                    Ler mais
                    <ArrowRight size={13} strokeWidth={1.75} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
