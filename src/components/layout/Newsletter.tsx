"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

export default function Newsletter() {
  const t = useTranslations("components.newsletter");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(
    null,
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus(null);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus({
          ok: false,
          text:
            response.status === 400
              ? t("invalid")
              : response.status === 429
                ? t("rate_limited")
                : t("error"),
        });
        return;
      }

      setEmail("");
      setStatus({
        ok: true,
        text:
          data.status === "already-subscribed" ? t("already") : t("success"),
      });
    } catch {
      setStatus({
        ok: false,
        text: t("error"),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="newsletter-title"
      className="bg-stone-200 py-14 dark:bg-stone-900"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-7 px-6 md:px-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 id="newsletter-title" className="section-title">
            {t("title")}
          </h2>
          <p className="mt-3 leading-7 text-stone-600 dark:text-stone-300">
            {t("description")}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-md">
          <label htmlFor="newsletter-email" className="sr-only">
            {t("email_label")}
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="newsletter-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@studio.com"
              className="min-h-12 flex-1 rounded-md border border-stone-400 bg-white px-4 text-stone-950 dark:border-stone-600 dark:bg-stone-950 dark:text-white"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="button disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? t("subscribing") : t("subscribe")}
            </button>
          </div>
          <p
            aria-live="polite"
            className={`mt-3 text-sm ${
              status ? "font-semibold" : "text-stone-600 dark:text-stone-400"
            }`}
          >
            {status?.text ?? t("hint")}
          </p>
        </form>
      </div>
    </section>
  );
}
