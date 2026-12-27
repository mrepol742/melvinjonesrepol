import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Newsletter from "@/components/layout/Newsletter";
import ScrollTop from "@/components/ui/ScrollTop";
import HtmlLang from "@/components/common/HtmlLang";
import DevToolsDetector from "@/components/common/DevToolsDetector";
import { locales } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(locales, locale)) return notFound();
  setRequestLocale(locale);

  const env = process.env.NEXT_PUBLIC_NODE_ENV || "production";
  const isProduction = env === "production";
  // Only what client components read; everything else is rendered on the server.
  const { components } = await getMessages();

  return (
    <NextIntlClientProvider
      locale={locale.length === 0 ? "en" : locale}
      messages={{ components }}
    >
      <HtmlLang locale={locale} />
      <Nav />

      <main className="flex-1">{children}</main>

      {isProduction && (
        <>
          <DevToolsDetector />
        </>
      )}

      <ScrollTop />
      <Newsletter />
      <Footer />
    </NextIntlClientProvider>
  );
}
