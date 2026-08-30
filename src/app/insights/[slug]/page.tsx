import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { CTA } from "@/components/shared/CTA";
import { ArticleContent } from "@/components/shared/ArticleContent";
import {
  formatInsightDate,
  getInsightBySlug,
  getInsightSlugs,
} from "@/lib/insights";
import { createMetadata } from "@/lib/seo";

type InsightPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getInsightSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: InsightPageProps): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);

  if (!insight) {
    return createMetadata({
      title: "Article Not Found",
      description: "The requested article could not be found.",
      path: `/insights/${slug}`,
      noIndex: true,
    });
  }

  return createMetadata({
    title: insight.title,
    description: insight.description,
    path: `/insights/${insight.slug}`,
    noIndex: insight.sample,
  });
}

export default async function InsightArticlePage({ params }: InsightPageProps) {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);

  if (!insight) {
    notFound();
  }

  return (
    <>
      <article className="border-b border-border bg-background-elevated">
        <Container className="py-8 sm:py-9 lg:py-10">
          <div className="max-w-3xl">
            <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-subtle">
                {insight.category}
              </p>
              <span className="hidden h-px w-7 bg-border-strong sm:block" aria-hidden />
              <time
                dateTime={insight.date}
                className="text-sm tracking-wide text-foreground-subtle"
              >
                {formatInsightDate(insight.date)}
              </time>
              {insight.sample ? (
                <>
                  <span className="hidden h-px w-7 bg-border-strong sm:block" aria-hidden />
                  <span className="text-xs uppercase tracking-[0.12em] text-foreground-subtle">
                    Sample
                  </span>
                </>
              ) : null}
            </div>
            <h1 className="font-serif text-[1.9rem] leading-[1.15] tracking-[-0.025em] text-balance sm:text-[2.35rem] sm:leading-[1.12] lg:text-[2.65rem] lg:leading-[1.1]">
              {insight.title}
            </h1>
            {insight.sample ? (
              <p className="mt-3.5 text-sm text-foreground-subtle">
                This is a sample article for layout demonstration only. It does
                not represent a published Idexa publication or client engagement.
              </p>
            ) : null}
          </div>
        </Container>
      </article>

      <section className="border-b border-border py-5 sm:py-6">
        <Container>
          <ArticleContent content={insight.content} />
          <div className="mt-8 max-w-3xl border-t border-border pt-5">
            <Button href="/insights" variant="link">
              Back to Insights
              <span aria-hidden>→</span>
            </Button>
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
