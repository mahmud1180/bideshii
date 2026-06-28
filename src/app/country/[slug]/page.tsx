import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { countries, getCountryBySlug } from "@/lib/countries";
import { SITE_URL, SITE_NAME } from "@/lib/site";

export function generateStaticParams() {
  return countries.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) return {};

  const title = `${country.name_bn} ভিসা — খরচ, কাগজপত্র ও আবেদন প্রক্রিয়া ২০২৬`;
  const description = country.overview_bn;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/country/${slug}`,
      siteName: SITE_NAME,
      locale: "bn_BD",
      type: "article",
    },
    twitter: { card: "summary_large_image", title, description },
    alternates: { canonical: `${SITE_URL}/country/${slug}` },
  };
}

export default async function CountryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) notFound();

  return (
    <div className="font-[family-name:var(--font-bengali)]">
      <section className="bg-gradient-to-br from-sky-700 to-slate-900 px-4 py-16 text-white">
        <div className="mx-auto max-w-4xl">
          <nav className="mb-4 text-sm text-sky-200">
            <a href="/" className="hover:text-white">
              হোম
            </a>
            <span className="mx-2">›</span>
            <span>{country.name_bn}</span>
          </nav>
          <div className="flex items-center gap-4">
            <span className="text-5xl">{country.flag}</span>
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">
                {country.name_bn} ভিসা গাইড
              </h1>
              <p className="mt-1 text-sky-200">{country.name_en}</p>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-sky-100">{country.overview_bn}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <span className="rounded-lg bg-white/10 px-4 py-2">
              খরচ: {country.cost_bdt}
            </span>
            <span className="rounded-lg bg-white/10 px-4 py-2">
              প্রসেসিং: {country.processing_days}
            </span>
            <span className="rounded-lg bg-white/10 px-4 py-2">
              {country.visa_types.length} ধরনের ভিসা
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12">
        <h2 className="text-2xl font-bold text-slate-800">
          {country.name_bn} ভিসার ধরন
        </h2>
        <div className="mt-6 space-y-8">
          {country.visa_types.map((visa) => (
            <article
              key={visa.slug}
              id={visa.slug}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">
                    {visa.name_bn}
                  </h3>
                  <p className="text-sm text-slate-400">{visa.name_en}</p>
                </div>
                <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
                  KD {visa.cost_bdt}
                </span>
              </div>

              <p className="mt-3 text-slate-600">{visa.description_bn}</p>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">মেয়াদ</p>
                  <p className="font-medium text-slate-800">{visa.duration}</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">খরচ</p>
                  <p className="font-medium text-slate-800">
                    {visa.cost_bdt}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">প্রসেসিং</p>
                  <p className="font-medium text-slate-800">
                    {visa.processing_days}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-bold text-slate-700">
                  প্রয়োজনীয় কাগজপত্র
                </h4>
                <ul className="mt-2 space-y-1">
                  {visa.documents.map((doc, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-slate-600"
                    >
                      <span className="mt-1 text-sky-500">✓</span>
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-bold text-slate-700">
                  আবেদন প্রক্রিয়া (ধাপে ধাপে)
                </h4>
                <ol className="mt-2 space-y-2">
                  {visa.steps.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-slate-600"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-sky-700">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `${country.name_bn} ভিসা — সম্পূর্ণ গাইড ২০২৬`,
            description: country.overview_bn,
            url: `${SITE_URL}/country/${country.slug}`,
            inLanguage: "bn",
            publisher: {
              "@type": "Organization",
              name: SITE_NAME,
              url: SITE_URL,
            },
            mainEntityOfPage: `${SITE_URL}/country/${country.slug}`,
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "হোম",
                item: SITE_URL,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: `${country.name_bn} ভিসা`,
                item: `${SITE_URL}/country/${country.slug}`,
              },
            ],
          }),
        }}
      />
    </div>
  );
}
