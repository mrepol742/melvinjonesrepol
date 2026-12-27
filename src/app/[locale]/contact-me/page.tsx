import { pageMetadata } from "@/lib/metadata";
import ContactMe from "./components/ContactMe";
import { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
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
    path: "/contact-me",
    title: `${nav("nav_contact_me")} - Melvin Jones Repol`,
    description: t("contact"),
    keywords: [
      "Contact Me",
      "Melvin Jones Repol",
      "Software Engineer",
      "DevOps",
      "Web Development",
      "Full-Stack Developer",
      "Freelance Developer",
      "Get in Touch",
      "Reach Out",
      "Contact Form",
      "Email Me",
      "Professional Contact",
    ],
  });
}

export default async function ContactMePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("contact_me");
  const nav = await getTranslations("components.nav");
  const { contact_me } = await getMessages();

  return (
    <>
      <Header title={nav("nav_contact_me")} intro={t("hero_description")} />

      <section className="pb-24">
        <NextIntlClientProvider messages={{ contact_me }}>
          <ContactMe />
        </NextIntlClientProvider>
      </section>
    </>
  );
}
