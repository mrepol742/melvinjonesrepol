import { nonEnLocales } from "@/lib/i18n";

const baseUrl =
  process.env.NODE_ENV === "production"
    ? "https://www.melvinjonesrepol.com"
    : "http://localhost:3000";

function withLocalePrefix(path: string, locale?: string) {
  const normalizedPath = path && !path.startsWith("/") ? `/${path}` : path;

  if (!locale || locale === "en") {
    return normalizedPath;
  }

  return `/${locale}${normalizedPath}`;
}

export function getAlternates(path: string, locale?: string) {
  const canonicalPath = withLocalePrefix(path, locale);

  return {
    canonical: `${baseUrl}${canonicalPath}`,
    languages: {
      ...Object.fromEntries(
        ["en", ...nonEnLocales].map((l) => [
          // Search engines know Mandarin as "zh", not "cmn".
          l === "cmn" ? "zh" : l,
          `${baseUrl}${withLocalePrefix(path, l)}`,
        ]),
      ),
      "x-default": `${baseUrl}${withLocalePrefix(path)}`,
    },
    types: {
      "application/xml": `${baseUrl}/sitemap.xml`,
    },
  };
}
