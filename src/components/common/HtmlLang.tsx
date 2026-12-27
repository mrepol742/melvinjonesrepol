"use client";

import { useEffect } from "react";

/** The root layout sits above [locale], so the document language is synced here. */
export default function HtmlLang({ locale }: { locale: string }) {
  useEffect(() => {
    document.documentElement.lang = locale === "cmn" ? "zh" : locale;
  }, [locale]);

  return null;
}
