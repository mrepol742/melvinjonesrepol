import certificates from "@/lib/certificates";
import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import CertificateCard from "./components/CertificateCard";
import Header from "@/components/ui/Header";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const nav = await getTranslations({ locale, namespace: "components.nav" });

  return pageMetadata({
    locale,
    path: "/certificates",
    title: `${nav("nav_certificates")} - Melvin Jones Repol`,
    description: t("certificates"),
    keywords: [
      "Certificates",
      "Coursera",
      "Google",
      "IBM",
      "Sololearn",
      "Board Infinity",
      "Software Engineering",
      "DevOps",
      "JavaScript",
      "Node.js",
      "Express.js",
      "Laravel",
      "PHP",
    ],
  });
}

export default async function CertificatesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("certificates");
  const nav = await getTranslations("components.nav");

  return (
    <>
      <Header title={nav("nav_certificates")} intro={t("description")} />

      <section className="page pb-24">
        <ul className="space-y-12">
          {certificates.map((certificate) => (
            <li key={certificate.title}>
              <CertificateCard certificate={certificate} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
