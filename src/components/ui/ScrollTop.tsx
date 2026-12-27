"use client";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

export default function ScrollTop() {
  const t = useTranslations("components");
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 900);

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t("scroll_top")}
      className={`fixed bottom-5 left-5 z-40 h-11 w-11 rounded-md bg-stone-950 text-white transition-[opacity,visibility] duration-300 hover:bg-orange-600 ${
        show ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      ↑
    </button>
  );
}
