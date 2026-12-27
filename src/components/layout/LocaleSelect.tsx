"use client";

import { useLocale, useTranslations } from "next-intl";
import { navLanguages } from "@/lib/i18n";
import { switchLocale } from "@/lib/switch-locale";

export default function LocaleSelect() {
  const t = useTranslations("components.footer");
  const locale = useLocale();

  const handleLocaleChange = (nextLocale: string) => {
    if (nextLocale === locale) return;
    switchLocale(nextLocale);
  };

  return (
    <div className="relative">
      <select
        value={locale}
        onChange={(e) => handleLocaleChange(e.target.value)}
        className="min-h-11 w-full appearance-none rounded-md border border-stone-700 bg-stone-900 px-3 pr-8 text-sm text-stone-200 transition-colors hover:border-stone-500"
        aria-label={t("select_language")}
      >
        {navLanguages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {`${lang.label} · ${lang.region}`}
          </option>
        ))}
      </select>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400"
      >
        ▼
      </span>
    </div>
  );
}
