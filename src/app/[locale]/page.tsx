import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import YearVideo from "@/app/[locale]/components/YearVideo";
import SelectedWork from "@/app/[locale]/components/Project";
import HallOfCodes from "@/app/[locale]/components/HallOfCodes";
import RepolIndustries from "@/app/[locale]/components/RepolIndustries";
import Github from "@/app/[locale]/components/Github";
import Wakatime from "@/app/[locale]/components/Wakatime";
import Certificate from "@/app/[locale]/components/Certificate";
import Steam from "@/app/[locale]/components/Steam";
import Youtube from "@/app/[locale]/components/Youtube";
import NpmPackages from "@/app/[locale]/components/NpmPackages";
import EngineeringFaq from "@/components/ui/FAQ";
import { getFeaturedQuestions, questionCount } from "@/lib/faq";
import { repolIndustries } from "@/lib/repol-industries";

import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";
import Blog from "./components/Blog";
import IExistOutsideGithub from "./components/IExistOutsideGithub";

export const revalidate = 10800;

const heroPhotos = {
  wide: { src: "/images/450b0552-69df-437c-8964-a9b1d0611b65.jpeg", alt: "" },
  top: { src: "/images/f54ee77f-0724-40c7-8286-16d005bc456f.jpeg", alt: "" },
  bottom: {
    src: "/images/930358111_1174163271651790_7042943483457834950_n.jpg",
    alt: "",
  },
};

function HeroPhoto({
  photo,
  className,
  imageClassName = "object-cover object-center",
}: {
  photo: { src: string; alt: string };
  className: string;
  imageClassName?: string;
}) {
  return (
    <div className={`relative bg-stone-300 dark:bg-stone-800 ${className}`}>
      {photo.src && (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 32vw, 62vw"
          className={imageClassName}
        />
      )}
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return pageMetadata({
    locale,
    path: "",
    title: t("home_title"),
    description: t("home"),
    keywords: [
      "Melvin Jones Repol",
      "software engineer",
      "full-stack development",
      "web development",
      "Android development",
      "portfolio",
    ],
    type: "profile",
  });
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const nav = await getTranslations("components.nav");
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Melvin Jones Repol",
    url: "https://www.melvinjonesrepol.com",
    image:
      "https://www.melvinjonesrepol.com/images/melvin-jones-repol-black-circle.png",
    description:
      "A software engineer building practical, reliable products across web, mobile, infrastructure, and open source since 2018.",
    jobTitle: "Full-Stack Software Engineer",
    knowsAbout: [
      "Software Engineering",
      "Full-Stack Development",
      "Android Development",
      "DevOps",
      "DevSecOps",
      "Cloud Infrastructure",
    ],
    affiliation: {
      "@type": "Organization",
      name: repolIndustries.name,
      url: repolIndustries.url,
      founder: { "@type": "Person", name: "Melvin Jones Repol" },
    },
    sameAs: [
      "https://www.facebook.com/mrepol742",
      "https://linkedin.com/in/mrepol742",
      "https://github.com/mrepol742",
      "https://wakatime.com/@mrepol742",
      "https://www.youtube.com/@mrepol742",
      "https://steamcommunity.com/id/mrepol742",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <section className="lg:grid lg:min-h-[min(100svh,54rem)] lg:grid-cols-2">
        <div className="mt-24 grid h-[118vw] max-h-[80svh] grid-cols-[1.65fr_1fr] gap-2 lg:order-2 lg:mt-0 lg:h-auto lg:grid-cols-[1fr_1.65fr] lg:max-h-none">
          <div className="flex flex-col gap-2 lg:order-2">
            <figure className="relative flex-[2.7]">
              <Image
                src="/images/935781731_1163378129396971_945392227594337201_n.jpg"
                alt="Melvin Jones Repol"
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 54rem, 80svh"
                className="object-cover object-[50%_20%] grayscale"
              />
            </figure>
            <HeroPhoto
              photo={heroPhotos.wide}
              className="flex-1"
              imageClassName="object-cover object-[center_25%]"
            />
          </div>
          <div className="flex flex-col gap-2">
            <HeroPhoto photo={heroPhotos.top} className="flex-1" />
            <HeroPhoto photo={heroPhotos.bottom} className="flex-[1.25]" />
          </div>
        </div>
        <div className="flex flex-col justify-end px-6 pb-16 pt-10 md:px-10 lg:pb-20 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pr-14">
          <h1 className="text-[clamp(2.6rem,5.6vw,5rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
            Melvin Jones Repol
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 md:text-xl md:leading-9">
            {t("intro")}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="/contact-me" className="button">
              {nav("nav_contact_me")}
            </Link>
            <Link href="/work-experience" className="link font-semibold">
              {nav("nav_work_experience")}
            </Link>
          </div>
          <p className="muted mt-14 text-sm">{t("motto")}</p>
        </div>
      </section>

      <YearVideo />

      <section id="work" className="page scroll-mt-10 py-20 md:py-28">
        <h2 className="section-title mb-10">{nav("nav_projects")}</h2>
        <SelectedWork />
      </section>

      <HallOfCodes />

      <RepolIndustries />

      <section className="page grid gap-x-20 gap-y-14 py-20 md:py-28 lg:grid-cols-[1.4fr_1fr]">
        <div className="max-w-2xl">
          <h2 className="section-title">{t("how_title")}</h2>
          <div className="mt-6 space-y-5 text-lg leading-8">
            <p>{t("how_requirements")}</p>
            <p>{t("how_tools")}</p>
          </div>
        </div>
        <div>
          <h2 className="section-title mb-6">{t("activity_title")}</h2>
          <Github />
          <Wakatime />
        </div>
      </section>

      <section className="page space-y-14 pb-20 md:pb-28">
        <Blog />
      </section>

      <div className="page grid gap-x-16 gap-y-16 pb-20 md:grid-cols-2 md:pb-28 lg:grid-cols-3">
        <NpmPackages />
        <Certificate />
      </div>

      <section className="page space-y-14 pb-20 md:pb-28">
        <div>
          <h2 className="section-title mb-6">{t("outside_title")}</h2>
          <IExistOutsideGithub />
        </div>
        <Youtube />
        <Steam />
      </section>

      <section className="page pb-24 md:pb-32" aria-labelledby="faq-heading">
        <div className="max-w-3xl">
          <h2 id="faq-heading" className="section-title mb-6">
            {t("faq_title")}
          </h2>
          <EngineeringFaq questions={await getFeaturedQuestions()} />
          <p className="mt-8">
            <Link
              href={locale === "en" ? "/faq" : `/${locale}/faq`}
              className="link"
            >
              {t("faq_all", { count: questionCount })}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
