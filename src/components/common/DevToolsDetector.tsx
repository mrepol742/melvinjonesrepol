"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

export default function DevToolsDetector() {
  const t = useTranslations("components.devtools_detector");
  const [devtoolsOpen, setDevtoolsOpen] = useState(false);

  useEffect(() => {
    const listener = (isOpen: boolean) => setDevtoolsOpen(isOpen);

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    // delay detector startup slightly, and only download it once it is needed
    const timer = setTimeout(async () => {
      const detector = await import("devtools-detector");
      if (cancelled) return;
      detector.addListener(listener);
      detector.launch();
      cleanup = () => {
        detector.removeListener(listener);
        detector.stop();
      };
    }, 10100);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      cleanup?.();
    };
  }, []);

  return (
    devtoolsOpen && (
      <aside className="fixed inset-x-4 bottom-4 z-[9999] mx-auto max-w-4xl rounded-md bg-stone-950 p-4 text-sm leading-relaxed text-white">
        {t("description")}
      </aside>
    )
  );
}
