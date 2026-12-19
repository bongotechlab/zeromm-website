import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { articles } from "@/data/articles";
import { company } from "@/data/company";
import { getArticle, getSortedArticles } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { Photo } from "@/components/ui/Photo";
import { JsonLd } from "@/components/ui/JsonLd";
import { ClosingCta } from "@/components/sections/ClosingCta";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({ title: article.title, description: article.dek, path: `/journal/${slug}`, image: article.image });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const more = getSortedArticles().filter((a) => a.slug !== slug).slice(0, 2);

  return (
    <>
      <article>
        <header className="shell pt-[calc(var(--header-h)+3rem)] pb-14 md:pt-[calc(var(--header-h)+5rem)]">
          <Link href="/journal" className="meta anim-rise inline-flex items-center gap-2 text-grey hover:text-charcoal">
            <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
            Journal
          </Link>
          <div className="mx-auto mt-12 max-w-4xl text-center">
            <p className="meta anim-rise text-copper-deep">{article.category}</p>
            <h1 className="display-l anim-rise mt-6 text-balance" style={{ animationDelay: "100ms" }}>
              {article.title}
            </h1>
            <p className="lede anim-rise mx-auto mt-6 max-w-2xl" style={{ animationDelay: "200ms" }}>
              {article.dek}
            </p>
            <p className="meta mt-8 text-grey">
              By {article.author} · {formatDate(article.date)} · {article.readingMinutes} min read
            </p>
          </div>
        </header>

        <Photo photo={article.image} sizes="100vw" preload className="anim-unveil mx-auto aspect-[4/3] max-w-[96rem] md:aspect-[21/9]" />

        <div className="shell py-20 md:py-28">
          <div className="mx-auto max-w-[40rem] text-[1.0625rem] leading-[1.8]">
            {article.body.map((block, i) => (
              <section key={block.heading ?? i} className="mt-10 first:mt-0">
                {block.heading ? <h2 className="display-s mb-5">{block.heading}</h2> : null}
                {block.paragraphs.map((p, j) => (
                  <p
                    key={p.slice(0, 24)}
                    className={`mt-5 first:mt-0 ${i === 0 && j === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[4.2rem] first-letter:leading-[0.85]" : ""}`}
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
            <p className="meta mt-14 border-t border-charcoal/15 pt-6 text-grey">
              Sample article written for the {company.name} demo website.
            </p>
          </div>
        </div>
      </article>

      <aside aria-labelledby="more-title" className="shell pb-24 md:pb-32">
        <h2 id="more-title" className="display-m mb-10">
          Keep reading
        </h2>
        <div className="grid gap-12 md:grid-cols-2 md:gap-8">
          {more.map((a) => (
            <Link key={a.slug} href={`/journal/${a.slug}`} className="group grid grid-cols-[8rem_1fr] gap-6 border-t border-charcoal/15 pt-6 sm:grid-cols-[11rem_1fr]">
              <Photo photo={a.image} sizes="11rem" className="aspect-[4/5]" alt="" />
              <span>
                <span className="meta text-grey">{a.category}</span>
                <span className="display-s mt-2 block group-hover:text-copper-deep">{a.title}</span>
              </span>
            </Link>
          ))}
        </div>
      </aside>
      <ClosingCta />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.dek,
          image: absoluteUrl(article.image.src),
          datePublished: article.date,
          author: { "@type": "Person", name: article.author },
          publisher: { "@id": absoluteUrl("/#studio") },
          mainEntityOfPage: absoluteUrl(`/journal/${article.slug}`),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Journal", path: "/journal" },
          { name: article.title, path: `/journal/${article.slug}` },
        ])}
      />
    </>
  );
}
