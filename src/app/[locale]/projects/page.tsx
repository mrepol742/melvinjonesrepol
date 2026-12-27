import { Metadata } from "next";
import Project from "@/app/[locale]/projects/components/Project";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";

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
    path: "/projects",
    title: `${nav("nav_projects")} - Melvin Jones Repol`,
    description: t("projects"),
    keywords: [
      "Projects",
      "Software Development",
      "Personal Projects",
      "Programming",
      "Coding",
      "Web Development",
      "Open Source",
      "GitHub Projects",
      "Tech Portfolio",
    ],
  });
}

export default async function Projects({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  return <Project />;
}
