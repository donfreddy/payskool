import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";

import { Footer } from "@/components/landing/footer";
import { Nav } from "@/components/landing/nav";
import { frame } from "@/components/landing/styles";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { pageAlternates } from "@/lib/seo";

const slugs = ["mentions", "privacy", "terms", "cookies"] as const;
type Slug = (typeof slugs)[number];

type Section = {
  heading: string;
  paragraphs?: string[];
  items?: { label: string; value: string }[];
};
type LegalPage = { title: string; description: string; sections: Section[] };

type Params = Promise<{ locale: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

function isSlug(slug: string): slug is Slug {
  return (slugs as readonly string[]).includes(slug);
}

async function loadPage(locale: string, slug: string) {
  if (!isSlug(slug)) notFound();
  const t = await getTranslations({ locale, namespace: "legal" });
  const page = t.raw(`pages.${slug}`) as LegalPage;
  const todo = t("todo");
  return { t, page, todo, incomplete: JSON.stringify(page).includes(todo) };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const { page, incomplete } = await loadPage(locale, slug);
  return {
    title: `${page.title} | Payskool`,
    description: page.description,
    alternates: pageAlternates(locale, `/legal/${slug}`),
    // A legal page with missing facts must not be indexed as if it were final.
    ...(incomplete && { robots: { index: false, follow: true } }),
  };
}

const token = /(\[[^\]]+\]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/;

/** Marks the facts still to be filled in, and turns email addresses into links. */
function Rich({ text, todo }: { text: string; todo: string }): ReactNode {
  return text.split(token).map((part, index) => {
    if (part === todo) {
      return (
        <span key={index} className="rounded bg-payskool-amber/10 px-1.5 py-0.5 text-amber-900">
          {part}
        </span>
      );
    }
    if (part.includes("@") && token.test(part)) {
      return (
        <a
          key={index}
          href={`mailto:${part}`}
          className="font-medium text-payskool-emerald underline decoration-payskool-emerald/40 underline-offset-4 hover:decoration-payskool-emerald"
        >
          {part}
        </a>
      );
    }
    return part;
  });
}

export default async function LegalPageRoute({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const { t, page, todo } = await loadPage(locale, slug);
  const footer = await getTranslations({ locale, namespace: "footer" });

  return (
    <>
      <Nav />
      <main id="main" className={`${frame} pt-12 pb-24 sm:pt-16 sm:pb-32`}>
        <div className="grid gap-12 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-20">
          {/* Same reading layout as the other Lehmora products (Famsub, Tallyno). */}
          <nav aria-label={t("navLabel")} className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-semibold text-payskool-navy/65">{t("navLabel")}</p>
            <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {slugs.map((other) => (
                <li key={other}>
                  <Link
                    href={`/legal/${other}`}
                    aria-current={other === slug ? "page" : undefined}
                    className="inline-flex min-h-10 items-center rounded-lg px-3 text-sm text-payskool-navy/70 ring-1 ring-payskool-border transition-colors duration-300 hover:text-payskool-navy lg:flex lg:ring-0 lg:hover:bg-white aria-[current=page]:bg-white aria-[current=page]:font-semibold aria-[current=page]:text-payskool-navy aria-[current=page]:ring-1 aria-[current=page]:ring-payskool-border"
                  >
                    {footer(other)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <article className="max-w-2xl">
            <h1 className="display-heading text-4xl text-balance text-payskool-navy sm:text-5xl">{page.title}</h1>
            <p className="mt-4 text-sm text-payskool-navy/65">{t("lastUpdated")}</p>
            <p className="mt-6 text-lg text-pretty text-payskool-navy/75">{page.description}</p>

            <div className="mt-10 border-t-2 border-payskool-navy">
              {page.sections.map((section) => (
                <section key={section.heading} className="pt-10">
                  <h2 className="text-xl font-bold text-balance text-payskool-navy">{section.heading}</h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph} className="mt-3 text-base/7 text-pretty text-payskool-navy/80">
                      <Rich text={paragraph} todo={todo} />
                    </p>
                  ))}
                  {section.items && (
                    <dl className="mt-4 divide-y divide-payskool-border border-y border-payskool-border">
                      {section.items.map((item) => (
                        <div key={item.label} className="grid gap-1 py-3 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-4">
                          <dt className="text-sm font-medium text-payskool-navy/65">{item.label}</dt>
                          <dd className="text-base text-payskool-navy [overflow-wrap:anywhere]">
                            <Rich text={item.value} todo={todo} />
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </section>
              ))}
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
