import { pageMetadata } from "@/lib/metadata";
import { Metadata } from "next";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import WorkExperienceCard from "./components/WorkExperienceCard";
import Header from "@/components/ui/Header";

export type Experience = {
  company: string;
  title: string;
  date: string;
  description: string;
  cert?: string;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "work_experience" });
  const nav = await getTranslations({ locale, namespace: "components.nav" });

  return pageMetadata({
    locale,
    path: "/work-experience",
    title: `${nav("nav_work_experience")} - Melvin Jones Repol`,
    description: t("description"),
    keywords: [
      "Work Experience",
      "Melvin Jones Repol",
      "Software Engineer",
      "Freelance Developer",
      "IT Staff",
      "Web Development",
      "Full-Stack Developer",
      "DevOps",
      "Professional Experience",
      "Career History",
      "Software Development",
      "IT Support",
    ],
  });
}

export default async function WorkExperiencePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("work_experience");
  const nav = await getTranslations("components.nav");
  const experiences = [
    {
      company: t("experience.company_uptodatewebdesign.company"),
      title: t("experience.company_uptodatewebdesign.title"),
      date: t("experience.company_uptodatewebdesign.date"),
      description: t("experience.company_uptodatewebdesign.description"),
    },
    {
      company: t("experience.company_independent_consultant.company"),
      title: t("experience.company_independent_consultant.title"),
      date: t("experience.company_independent_consultant.date"),
      description: t("experience.company_independent_consultant.description"),
    },
    {
      company: t("experience.company_freelance.company"),
      title: t("experience.company_freelance.title"),
      date: t("experience.company_freelance.date"),
      description: t("experience.company_freelance.description"),
    },
    {
      company: t("experience.company_apptrade.company"),
      title: t("experience.company_apptrade.title"),
      date: t("experience.company_apptrade.date"),
      description: t("experience.company_apptrade.description"),
      cert: t("experience.company_apptrade.cert"),
    },
  ];

  return (
    <>
      <Header title={nav("nav_work_experience")} intro={t("description")} />

      <section className="page pb-24">
        <ol className="space-y-14">
          {experiences.map((exp) => (
            <li key={exp.company}>
              <WorkExperienceCard exp={exp} viewLabel={t("view_certificate")} />
            </li>
          ))}
        </ol>
        <p className="mt-16">
          <Link href="/contact-me" className="button">
            {nav("nav_contact_me")}
          </Link>
        </p>
      </section>
    </>
  );
}
