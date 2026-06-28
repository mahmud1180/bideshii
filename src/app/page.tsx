import { countries } from "@/lib/countries";

export default function Home() {
  const popularCountries = countries.slice(0, 6);
  const restCountries = countries.slice(6);

  return (
    <div className="font-[family-name:var(--font-bengali)]">
      <section className="bg-gradient-to-br from-sky-700 via-sky-800 to-slate-900 px-4 py-20 text-center text-white">
        <h1 className="text-4xl font-bold sm:text-5xl">
          বাংলাদেশ থেকে বিদেশে ভিসা গাইড
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-sky-100">
          মালয়েশিয়া, দুবাই, সৌদি আরব, ইতালি, অস্ট্রেলিয়া, কানাডা — প্রতিটি
          দেশের ভিসার খরচ, প্রয়োজনীয় কাগজপত্র ও ধাপে ধাপে আবেদন প্রক্রিয়া
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="text-2xl font-bold text-slate-800">
          সবচেয়ে জনপ্রিয় গন্তব্য
        </h2>
        <p className="mt-1 text-slate-500">
          বাংলাদেশ থেকে সবচেয়ে বেশি মানুষ যেসব দেশে যান
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popularCountries.map((country) => (
            <a
              key={country.slug}
              href={`/country/${country.slug}`}
              className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-sky-300 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{country.flag}</span>
                <div>
                  <h3 className="text-lg font-bold text-slate-800 group-hover:text-sky-700">
                    {country.name_bn}
                  </h3>
                  <p className="text-xs text-slate-400">{country.name_en}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-2">
                {country.overview_bn}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {country.visa_types.map((vt) => (
                  <span
                    key={vt.slug}
                    className="rounded-full bg-sky-50 px-3 py-1 text-xs text-sky-700"
                  >
                    {vt.name_bn}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                <span>খরচ: {country.cost_bdt}</span>
                <span>সময়: {country.processing_days}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {restCountries.length > 0 && (
        <section className="mx-auto max-w-5xl px-4 pb-12">
          <h2 className="text-2xl font-bold text-slate-800">আরও দেশ</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {restCountries.map((country) => (
              <a
                key={country.slug}
                href={`/country/${country.slug}`}
                className="group rounded-lg border border-slate-200 bg-white p-4 transition hover:border-sky-300"
              >
                <span className="text-2xl">{country.flag}</span>
                <h3 className="mt-2 font-bold text-slate-800 group-hover:text-sky-700">
                  {country.name_bn}
                </h3>
                <p className="text-xs text-slate-400">{country.name_en}</p>
                <p className="mt-2 text-xs text-slate-500">
                  {country.visa_types.length} ধরনের ভিসা
                </p>
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="bg-slate-100 px-4 py-12">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-slate-800">
            সচরাচর জিজ্ঞাসা
          </h2>
          <div className="mt-6 space-y-4">
            {faqData.map((faq) => (
              <details
                key={faq.q}
                className="rounded-lg border border-slate-200 bg-white p-4"
              >
                <summary className="cursor-pointer font-medium text-slate-800">
                  {faq.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqData.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          }),
        }}
      />
    </div>
  );
}

const faqData = [
  {
    q: "বাংলাদেশ থেকে কোন দেশে সবচেয়ে সহজে ভিসা পাওয়া যায়?",
    a: "মালয়েশিয়া, দুবাই (সংযুক্ত আরব আমিরাত) এবং ওমানে সবচেয়ে দ্রুত ও সহজে কাজের ভিসা পাওয়া যায়। মালয়েশিয়ার কলিং ভিসা সাধারণত ৭-১৫ কার্যদিবসে প্রসেস হয়।",
  },
  {
    q: "ভিসা আবেদনের জন্য কী কী কাগজপত্র সাধারণত লাগে?",
    a: "সাধারণত বৈধ পাসপোর্ট (ন্যূনতম ৬ মাস মেয়াদ), পাসপোর্ট সাইজ ছবি, মেডিকেল সার্টিফিকেট, পুলিশ ক্লিয়ারেন্স, এবং ভিসার ধরন অনুযায়ী অফার লেটার বা ব্যাংক স্টেটমেন্ট প্রয়োজন হয়।",
  },
  {
    q: "কলিং ভিসা কী?",
    a: "কলিং ভিসা হলো মালয়েশিয়ায় কাজ করতে যাওয়ার সবচেয়ে সাধারণ ভিসা। নিয়োগকর্তা (কোম্পানি) কর্মীকে 'কল' করেন এবং ভিসা প্রসেস শুরু করেন। এটি মূলত একটি ওয়ার্ক পারমিট।",
  },
  {
    q: "BMET রেজিস্ট্রেশন কেন দরকার?",
    a: "BMET (Bureau of Manpower, Employment and Training) রেজিস্ট্রেশন বাংলাদেশ সরকারের বাধ্যতামূলক প্রক্রিয়া। বিদেশে কাজে যাওয়ার আগে BMET-তে নিবন্ধন করতে হয় যাতে কর্মীর অধিকার সুরক্ষিত থাকে।",
  },
  {
    q: "শেনজেন ভিসা দিয়ে কোন কোন দেশে যাওয়া যায়?",
    a: "শেনজেন ভিসা দিয়ে ইউরোপের ২৯টি দেশে (ফ্রান্স, জার্মানি, ইতালি, স্পেন, নেদারল্যান্ডস, পর্তুগাল সহ) ভ্রমণ করা যায়। একটি ভিসাতেই সব শেনজেন দেশে প্রবেশ ও ভ্রমণ সম্ভব।",
  },
];
