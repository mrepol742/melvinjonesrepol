import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import Header from "@/components/ui/Header";
import EngineeringFaq from "@/components/ui/FAQ";
import { getFaqGroups } from "@/lib/faq";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const faq = await getTranslations({ locale, namespace: "faq" });

  return pageMetadata({
    locale,
    path: "/faq",
    title: `${faq("title")} - Melvin Jones Repol`,
    description: t("faq"),
  });
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("faq");
  const faq = await getFaqGroups();

  return (
    <>
      <Header title={t("title")} intro={t("intro")} />
      <div className="page pb-24">
        <nav
          aria-label={t("topics_label")}
          className="mb-16 flex flex-wrap gap-x-7 gap-y-3"
        >
          {faq.map((group) => (
            <a key={group.id} href={`#${group.id}`} className="link">
              {group.title}
            </a>
          ))}
        </nav>
        <div className="space-y-16">
          {faq.map((group) => (
            <section
              key={group.id}
              id={group.id}
              aria-labelledby={`${group.id}-heading`}
              className="max-w-3xl scroll-mt-28"
            >
              <h2 id={`${group.id}-heading`} className="section-title mb-4">
                {group.title}
              </h2>
              <EngineeringFaq questions={group.questions} />
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
