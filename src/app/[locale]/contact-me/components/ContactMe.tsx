"use client";

import Input from "@/components/ui/Input";
import { faAt, faUser } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useMemo, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { useTranslations } from "next-intl";
import { sanitizeMessageHtml } from "@/lib/message-html";

export default function ContactMe() {
  const t = useTranslations("contact_me");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    username: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [grecaptchaLoaded, setGrecaptchaLoaded] = useState(false);
  const [messageTab, setMessageTab] = useState<"message" | "preview">(
    "message",
  );

  const characterCount =
    formData.message.trim() === "" ? 0 : formData.message.trim().length;
  const isValidcharacterCount = characterCount >= 500 && characterCount <= 1000;
  const messagePreview = useMemo(
    () => sanitizeMessageHtml(formData.message),
    [formData.message],
  );

  // reCAPTCHA is heavy, so it only loads once someone starts filling in the form.
  const loadGrecaptcha = () => {
    const scriptId = "recaptcha-enterprise";
    if (document.getElementById(scriptId)) {
      if (window.grecaptcha?.enterprise) setGrecaptchaLoaded(true);
      return;
    }

    const script = document.createElement("script");
    script.id = scriptId;
    script.src = `https://www.google.com/recaptcha/enterprise.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}`;
    script.async = true;
    script.onload = () => setGrecaptchaLoaded(true);
    script.onerror = () => script.remove();
    document.body.appendChild(script);
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (!grecaptchaLoaded || !window.grecaptcha?.enterprise) {
      toast.error(t("recaptcha_error"));
      return;
    }

    setIsSubmitting(true);

    const submitPromise = (async () => {
      try {
        const token = await window.grecaptcha.enterprise.execute(
          process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "",
          { action: "contact_me" },
        );
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData, token }),
        });
        const data = await response.json();
        if (!response.ok)
          throw new Error(data?.error || "Something went wrong");

        setFormData({ name: "", email: "", message: "", username: "" });
        return data;
      } finally {
        setIsSubmitting(false);
      }
    })();

    toast.promise(submitPromise, {
      pending: t("toast_pending"),
      success: t("toast_success"),
      error: {
        render({ data }) {
          const error = data as Error;
          return error?.message || t("toast_error");
        },
      },
    });
  };

  const contactRoutes = [
    {
      name: t("form_email_label"),
      detail: "me@melvinjonesrepol.com",
      href: "mailto:me@melvinjonesrepol.com",
    },
    {
      name: "LinkedIn",
      detail: t("linkedin_detail"),
      href: "https://www.linkedin.com/in/mrepol742",
    },
    {
      name: "WhatsApp",
      detail: t("whatsapp_detail"),
      href: "https://wa.me/+639283559507",
    },
  ];

  return (
    <>
      <ToastContainer />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[minmax(16rem,.7fr)_minmax(0,1.3fr)]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="max-w-md leading-7">{t("brief")}</p>

          <div className="mt-8 space-y-5">
            {contactRoutes.map((route) => (
              <Link
                key={route.name}
                href={route.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <span>
                  <span className="link font-semibold">{route.name}</span>
                  <span className="mt-1 block text-sm text-stone-600 dark:text-stone-400">
                    {route.detail}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </aside>

        <div className="">
          <form
            onSubmit={handleSubmit}
            onFocus={loadGrecaptcha}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label>
                <span className="mb-2 block text-sm font-semibold text-stone-600 dark:text-stone-400">
                  {t("form_name_label")}
                </span>
                <Input
                  icon={faUser}
                  handleChange={handleChange}
                  form={{
                    name: "name",
                    value: formData.name,
                    placeholder: t("form_name_placeholder"),
                    required: true,
                  }}
                />
              </label>
              <label>
                <span className="mb-2 block text-sm font-semibold text-stone-600 dark:text-stone-400">
                  {t("form_email_label")}
                </span>
                <Input
                  icon={faAt}
                  handleChange={handleChange}
                  form={{
                    name: "email",
                    type: "email",
                    value: formData.email,
                    placeholder: t("form_email_placeholder"),
                    required: true,
                  }}
                />
              </label>
            </div>

            <div
              className="absolute left-[-9999px] top-[-9999px]"
              aria-hidden="true"
            >
              <p className="text-xs uppercase tracking-widest mb-2 opacity-50">
                {t("form_username_label")}
              </p>
              <Input
                icon={faUser}
                handleChange={handleChange}
                form={{
                  name: "username",
                  value: formData.username,
                  placeholder: t("form_username_placeholder"),
                  required: false,
                }}
              />
            </div>

            <div>
              <div
                role="tablist"
                aria-label={t("editor_label")}
                className="mb-4 border-b border-stone-300 dark:border-stone-700"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={messageTab === "message"}
                      aria-controls="message-panel"
                      onClick={() => setMessageTab("message")}
                      className={`border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
                        messageTab === "message"
                          ? "border-orange-600"
                          : "border-transparent text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200"
                      }`}
                    >
                      {t("form_message_label")}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={messageTab === "preview"}
                      aria-controls="preview-panel"
                      onClick={() => setMessageTab("preview")}
                      className={`border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
                        messageTab === "preview"
                          ? "border-orange-600"
                          : "border-transparent text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200"
                      }`}
                    >
                      {t("preview_tab")}
                    </button>
                  </div>

                  <span className={`muted text-sm tabular-nums`}>
                    {`${characterCount} / 1000`}
                  </span>
                </div>
              </div>

              {messageTab === "message" ? (
                <div id="message-panel" role="tabpanel">
                  <div className="rounded-md border border-stone-400 bg-white px-4 py-3 text-stone-950 focus-within:border-orange-600 focus-within:ring-1 focus-within:ring-orange-600 dark:border-stone-600 dark:bg-stone-950 dark:text-stone-100">
                    <textarea
                      rows={9}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder={t("form_message_placeholder")}
                      className="w-full resize-y bg-transparent outline-none placeholder:opacity-60"
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-4">
                    <p className="text-xs text-stone-600 dark:text-stone-400">
                      {characterCount > 0 && !isValidcharacterCount
                        ? characterCount < 500
                          ? t("chars_needed", { count: 500 - characterCount })
                          : t("chars_over", { count: characterCount - 1000 })
                        : t("chars_hint")}
                    </p>
                  </div>
                </div>
              ) : (
                <section
                  id="preview-panel"
                  role="tabpanel"
                  aria-labelledby="message-preview-title"
                  className="overflow-hidden border border-stone-300 bg-white dark:border-stone-700 dark:bg-zinc-900"
                >
                  <div className="bg-white p-4 text-stone-800 sm:p-6">
                    {/* Mirrors the email I receive, which is always in English. */}
                    {/* eslint-disable react/jsx-no-literals */}
                    <div className="mx-auto max-w-xl border border-stone-300 bg-white">
                      <div className="border-b border-stone-300 px-6 py-5 font-mono text-base font-bold text-stone-800">
                        Melvin Jones Repol
                      </div>
                      <div className="px-6 py-9">
                        <p className="m-0 text-sm font-bold">
                          New contact message
                        </p>
                        <h5 className="mt-4 font-mono text-2xl font-semibold tracking-tight text-stone-800">
                          Someone reached out.
                        </h5>
                        <div className="mt-6 text-sm leading-6 text-stone-600">
                          <p className="m-0">
                            <strong>Name:</strong>{" "}
                            {formData.name || "Your name"}
                          </p>
                          <p className="mt-2">
                            <strong>Email:</strong>{" "}
                            {formData.email || "you@example.com"}
                          </p>
                          <p className="mt-6 mb-2 font-bold">Message</p>
                          <div
                            className="contact-message-preview"
                            dangerouslySetInnerHTML={{
                              __html:
                                messagePreview ||
                                "<p>Your formatted message will appear here.</p>",
                            }}
                          />
                        </div>
                      </div>
                      <div className="border-t border-stone-300 px-6 py-4 text-xs leading-5 text-stone-600">
                        Melvin Jones Repol · Practical software, technical
                        insights, and project updates.
                      </div>
                    </div>
                    {/* eslint-enable react/jsx-no-literals */}
                  </div>
                </section>
              )}
            </div>

            <div className="border-t border-stone-300 pt-6 dark:border-stone-700">
              <p className="mb-4 text-xs leading-5 text-stone-600 dark:text-stone-400">
                {t("form_privacy_prefix")}{" "}
                <Link
                  href="/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link font-semibold"
                >
                  {t("form_privacy_link")}
                </Link>
                .
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="button w-full disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? t("toast_pending") : t("form_submit")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
