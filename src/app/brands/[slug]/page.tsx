import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CatalogView } from "@/components/catalog/CatalogView";
import { SourcingCta } from "@/components/catalog/SourcingCta";
import { ChevronRightIcon } from "@/components/icons";
import { Breadcrumbs, Container, PageHeader, cn } from "@/components/shared";
import { buttonVariants } from "@/components/ui/button";
import { brandContent } from "@/data/brand-content";
import { catalogBrands, catalogProducts, parseFilters, productsByBrand, resolveBrand } from "@/lib/catalog";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const dynamicParams = true;

export async function generateStaticParams() {
  return (await catalogBrands()).map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const brand = await resolveBrand((await params).slug);
  if (!brand) return {};
  const content = brandContent[brand.slug];
  if (content) {
    // The copy is a full title already, so skip the layout title template.
    return {
      title: { absolute: content.metaTitle },
      description: content.metaDescription,
      alternates: { canonical: `/brands/${brand.slug}` },
    };
  }
  return {
    title: `${brand.name} products`,
    description: `${brand.name} parts and equipment – request a quote.`,
    alternates: { canonical: `/brands/${brand.slug}` },
  };
}

export default async function BrandPage({ params, searchParams }: Props) {
  const brand = await resolveBrand((await params).slug);
  if (!brand) notFound();

  const filters = parseFilters(await searchParams);
  const pathname = `/brands/${brand.slug}`;
  const base = productsByBrand(brand.slug, await catalogProducts());
  const content = brandContent[brand.slug];

  const faqJsonLd = content
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: content.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }
    : null;

  return (
    <Container className="py-8">
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Brands", href: "/brands" }, { label: brand.name }]}
      />
      <PageHeader title={content?.h1 ?? brand.name} intro={content?.intro ?? brand.description} />
      <CatalogView
        base={base}
        filters={{ ...filters, brands: [] }}
        pathname={pathname}
        empty={
          base.length === 0 ? (
            <SourcingCta compact query={brand.name} />
          ) : (
            <>
              <p className="font-semibold">No products match these filters.</p>
              <Link href={pathname} className="mt-2 inline-block text-primary underline">
                Clear filters
              </Link>
            </>
          )
        }
      />

      {content && (
        <section className="mt-16 border-t border-border pt-10">
          <h2 className="text-2xl font-bold tracking-tight">{content.about.heading}</h2>
          <p className="mt-3 max-w-4xl text-muted-foreground">{content.about.body}</p>

          <details className="group mt-6">
            <summary
              className={cn(
                buttonVariants(),
                "cursor-pointer list-none marker:hidden [&::-webkit-details-marker]:hidden",
              )}
            >
              <span className="group-open:hidden">Read more about {brand.name}</span>
              <span className="hidden group-open:inline">Show less</span>
            </summary>
            <div className="mt-8 space-y-10">
              <section>
                <h2 className="text-xl font-bold tracking-tight">{content.products.heading}</h2>
                <ul className="mt-4 grid gap-x-10 gap-y-3 lg:grid-cols-2">
                  {content.products.items.map((item) => (
                    <li key={item.label} className="leading-relaxed text-muted-foreground">
                      <span className="font-semibold text-foreground">{item.label}:</span> {item.text}
                    </li>
                  ))}
                </ul>
                {content.links.length > 0 && (
                  <div className="mt-6">
                    <h3 className="font-semibold">Popular {brand.name} products</h3>
                    <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                      {content.links.map((link) => (
                        <li key={link.href}>
                          <Link href={link.href} className="text-primary underline-offset-4 hover:underline">
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>

              <section>
                <h2 className="text-xl font-bold tracking-tight">{content.industries.heading}</h2>
                <p className="mt-2 max-w-4xl leading-relaxed text-muted-foreground">{content.industries.body}</p>
              </section>

              <section>
                <h2 className="text-xl font-bold tracking-tight">{content.whyBuy.heading}</h2>
                <ul className="mt-3 grid gap-x-10 gap-y-2 text-muted-foreground sm:grid-cols-2">
                  {content.whyBuy.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </details>

          <section aria-labelledby="brand-faq" className="mt-12">
            <h2 id="brand-faq" className="text-2xl font-bold tracking-tight">
              {content.faqHeading}
            </h2>
            <div className="mt-4 grid items-start gap-3 lg:grid-cols-2">
              {content.faqs.map((item) => (
                <details key={item.q} className="group rounded-xl border border-border bg-card px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-start gap-2 font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                    <ChevronRightIcon
                      width={18}
                      height={18}
                      className="mt-0.5 shrink-0 text-primary transition-transform group-open:rotate-90"
                    />
                    {item.q}
                  </summary>
                  <p className="mt-2 pl-6 text-muted-foreground">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        </section>
      )}
    </Container>
  );
}
