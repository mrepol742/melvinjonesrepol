import { getAlternates } from "@/components/common/metadata/Alternatives";
import Footer from "@/components/layout/Footer";
import Nav from "@/components/layout/Nav";
import ScrollTop from "@/components/ui/ScrollTop";
import { Metadata } from "next";
import Link from "next/link";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";

export const metadata: Metadata = {
  title: "404 Not Found - Melvin Jones Repol",
  description:
    "The page you are looking for does not exist. But at least the coffee machine still works.",
  keywords: [],
  alternates: getAlternates(""),
  openGraph: {
    title: "404 Not Found  - Melvin Jones Repol",
    description:
      "The page you are looking for does not exist. But at least the coffee machine still works.",
    url: "https://www.melvinjonesrepol.com",
    siteName: "Melvin Jones Repol",
    images: [
      {
        url: "https://www.melvinjonesrepol.com/images/melvinjonesrepol.cover.png",
        width: 1200,
        height: 630,
        alt: "404 Not Found  Cover",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "404 Not Found  - Melvin Jones Repol",
    description:
      "The page you are looking for does not exist. But at least the coffee machine still works.",
    images: [
      "https://www.melvinjonesrepol.com/images/melvinjonesrepol.cover.png",
    ],
    creator: "@mrepol742",
  },
};

export default async function NotFound() {
  const locale = await getLocale();
  const { components } = await getMessages();
  const t = await getTranslations("not_found");
  const quotes = t.raw("quotes") as string[];
  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <NextIntlClientProvider locale={locale} messages={{ components }}>
      <Nav />

      <main className="flex min-h-screen items-center px-6 pb-16 pt-32 sm:px-10 lg:px-16">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <h1 className="max-w-xl text-4xl font-semibold leading-[1.04] tracking-[-0.035em] md:text-6xl">
              {t("title")}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone-700 dark:text-stone-300">
              {t("description")}
            </p>

            <p className="muted mt-4">“{quote}”</p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/" className="button">
                {t("home_link")}
              </Link>
              <Link
                href="https://blog.melvinjonesrepol.com"
                className="link font-semibold"
              >
                {t("blog_link")}
              </Link>
            </div>
          </div>

          <div
            className="relative order-1 mx-auto w-full max-w-md lg:order-2 lg:max-w-none"
            aria-hidden="true"
          >
            <div className="select-none text-center font-mono text-[clamp(8rem,28vw,17rem)] font-black leading-none tracking-[-0.18em] text-stone-900 dark:text-stone-100">
              4
              <span className="relative inline-block text-orange-600">
                0
                <span className="absolute left-[26%] top-[28%] h-[13%] w-[13%] rounded-full bg-stone-950 dark:bg-stone-100" />
                <span className="absolute right-[26%] top-[28%] h-[13%] w-[13%] rounded-full bg-stone-950 dark:bg-stone-100" />
                <span className="absolute bottom-[24%] left-1/2 h-[8%] w-[35%] -translate-x-1/2 rounded-full bg-stone-950 dark:bg-stone-100" />
              </span>
              4
            </div>
          </div>
        </div>
      </main>

      <ScrollTop />
      <Footer />
    </NextIntlClientProvider>
  );
}
