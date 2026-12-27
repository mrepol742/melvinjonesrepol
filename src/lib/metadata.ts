import type { Metadata } from "next";
import { getAlternates } from "@/components/common/metadata/Alternatives";

const siteName = "Melvin Jones Repol";
const cover = {
  url: "https://www.melvinjonesrepol.com/images/melvinjonesrepol.cover.png",
  width: 2056,
  height: 765,
  alt: siteName,
};

const openGraphLocales: Record<string, string> = {
  en: "en_US",
  fil: "fil_PH",
  hi: "hi_IN",
  es: "es_LA",
  cmn: "zh_CN",
  nl: "nl_NL",
  fr: "fr_FR",
  ru: "ru_RU",
  ar: "ar_AR",
};

/** Search and social tags for one page, in the visitor's language. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  keywords,
  type = "website",
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  type?: "website" | "profile";
}): Metadata {
  const alternates = getAlternates(path, locale);

  return {
    title,
    description,
    keywords,
    alternates,
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      siteName,
      images: [cover],
      locale: openGraphLocales[locale] ?? openGraphLocales.en,
      type,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [cover.url],
      creator: "@mrepol742",
    },
  };
}
