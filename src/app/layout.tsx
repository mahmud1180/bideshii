import type { Metadata, Viewport } from "next";
import { Noto_Sans_Bengali, Geist, Geist_Mono } from "next/font/google";
import {
  SITE_URL,
  SITE_NAME,
  SITE_NAME_LATIN,
  SITE_DESCRIPTION,
} from "@/lib/site";
import "./globals.css";

const bengali = Noto_Sans_Bengali({
  variable: "--font-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    other: { "msvalidate.01": "9D9B84548AFA0C6EFC9E57116E4DEFCA" },
  },
  title: {
    default: `${SITE_NAME} — বাংলাদেশ থেকে বিদেশে ভিসা গাইড | ${SITE_NAME_LATIN}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "ভিসা",
    "মালয়েশিয়া ভিসা",
    "দুবাই ভিসা",
    "কলিং ভিসা",
    "ওয়ার্ক ভিসা",
    "ইতালি ভিসা",
    "অস্ট্রেলিয়া ভিসা",
    "সৌদি আরব ভিসা",
    "কানাডা ভিসা",
    "বাংলাদেশ থেকে ভিসা",
    "ভিসার খরচ",
    "ভিসা আবেদন",
    "visa from bangladesh",
    "bangladesh visa guide",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: `${SITE_NAME} — বাংলাদেশ থেকে বিদেশে ভিসা গাইড`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME_LATIN,
    locale: "bn_BD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — বাংলাদেশ থেকে বিদেশে ভিসা গাইড`,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${bengali.variable} ${geist.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              name: SITE_NAME,
              alternateName: SITE_NAME_LATIN,
              url: SITE_URL,
              inLanguage: "bn",
              publisher: {
                "@type": "Organization",
                "@id": `${SITE_URL}/#organization`,
                name: SITE_NAME_LATIN,
                url: SITE_URL,
              },
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <a
              href="/"
              className="flex items-center gap-2 font-[family-name:var(--font-bengali)] text-xl font-bold text-sky-700"
            >
              ✈️ {SITE_NAME}
            </a>
            <div className="flex items-center gap-4 text-sm font-[family-name:var(--font-bengali)]">
              <a
                href="/country/malaysia"
                className="text-slate-600 hover:text-sky-600"
              >
                🇲🇾 মালয়েশিয়া
              </a>
              <a
                href="/country/dubai"
                className="text-slate-600 hover:text-sky-600"
              >
                🇦🇪 দুবাই
              </a>
              <a
                href="/country/saudi-arabia"
                className="text-slate-600 hover:text-sky-600"
              >
                🇸🇦 সৌদি
              </a>
              <a
                href="/country/italy"
                className="text-slate-600 hover:text-sky-600"
              >
                🇮🇹 ইতালি
              </a>
            </div>
          </nav>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-slate-200 bg-slate-900 text-slate-400">
          <div className="mx-auto max-w-5xl px-4 py-10">
            <div className="grid gap-8 sm:grid-cols-3">
              <div>
                <h3 className="font-[family-name:var(--font-bengali)] text-lg font-bold text-white">
                  {SITE_NAME}
                </h3>
                <p className="mt-2 text-sm font-[family-name:var(--font-bengali)]">
                  বাংলাদেশ থেকে বিদেশে যাওয়ার সম্পূর্ণ ভিসা গাইড।
                </p>
              </div>
              <div>
                <h4 className="font-[family-name:var(--font-bengali)] text-sm font-semibold text-slate-300">
                  জনপ্রিয় দেশ
                </h4>
                <ul className="mt-2 space-y-1 text-sm font-[family-name:var(--font-bengali)]">
                  <li>
                    <a
                      href="/country/malaysia"
                      className="hover:text-sky-400"
                    >
                      🇲🇾 মালয়েশিয়া ভিসা
                    </a>
                  </li>
                  <li>
                    <a href="/country/dubai" className="hover:text-sky-400">
                      🇦🇪 দুবাই ভিসা
                    </a>
                  </li>
                  <li>
                    <a
                      href="/country/saudi-arabia"
                      className="hover:text-sky-400"
                    >
                      🇸🇦 সৌদি আরব ভিসা
                    </a>
                  </li>
                  <li>
                    <a href="/country/italy" className="hover:text-sky-400">
                      🇮🇹 ইতালি ভিসা
                    </a>
                  </li>
                  <li>
                    <a
                      href="/country/australia"
                      className="hover:text-sky-400"
                    >
                      🇦🇺 অস্ট্রেলিয়া ভিসা
                    </a>
                  </li>
                  <li>
                    <a href="/country/canada" className="hover:text-sky-400">
                      🇨🇦 কানাডা ভিসা
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-[family-name:var(--font-bengali)] text-sm font-semibold text-slate-300">
                  আমাদের অন্যান্য সাইট
                </h4>
                <ul className="mt-2 space-y-1 text-xs">
                  <li>
                    <a
                      href="https://beshii.com"
                      rel="noopener"
                      className="hover:text-sky-400"
                    >
                      beshii.com — রেমিট্যান্স রেট তুলনা
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://kombeshi.com"
                      rel="noopener"
                      className="hover:text-sky-400"
                    >
                      kombeshi.com — বাজার দর তুলনা
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://diaperdam.com"
                      rel="noopener"
                      className="hover:text-sky-400"
                    >
                      diaperdam.com — ডায়াপার দাম তুলনা
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://karubari.com"
                      rel="noopener"
                      className="hover:text-sky-400"
                    >
                      karubari.com — হস্তশিল্প মার্কেটপ্লেস
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://phulpakhi.com"
                      rel="noopener"
                      className="hover:text-sky-400"
                    >
                      phulpakhi.com — বাংলা শিশু গল্প
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <p className="mt-8 text-center text-xs text-slate-500">
              © {new Date().getFullYear()} {SITE_NAME_LATIN}. সর্বস্বত্ব
              সংরক্ষিত।
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
