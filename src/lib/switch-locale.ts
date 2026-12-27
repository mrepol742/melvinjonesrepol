import { locales } from "@/lib/i18n";

const prefix = new RegExp(`^/(${locales.join("|")})(?=/|$)`);

export function withoutLocale(pathname: string) {
  return pathname.replace(prefix, "");
}

/**
 * Opens the current page in another language.
 *
 * English has no prefix, so the server picks its language from the cookie.
 * next-intl only updates that cookie on full page loads, so it is set here
 * first; otherwise "/projects" would redirect back to the previous language.
 */
export function switchLocale(nextLocale: string) {
  const { pathname, search, hash } = window.location;
  const path = withoutLocale(pathname);
  const localePrefix = nextLocale === "en" ? "" : `/${nextLocale}`;

  document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; samesite=lax`;
  window.location.assign(`${localePrefix}${path}${search}${hash}` || "/");
}
