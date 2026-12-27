"use client";

import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

const buttonClass =
  "flex h-11 w-11 items-center justify-center rounded-md border border-orange-600 bg-zinc-900 text-orange-600 transition-colors hover:bg-orange-600 hover:text-stone-950 disabled:pointer-events-none disabled:opacity-35";

/** Native scroll-snap row. The controls sit below the cards so they never cover text. */
export default function Slider({
  children,
  label,
  footer,
}: {
  children: React.ReactNode;
  label: string;
  footer?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  // Re-runs with the children, so late-loading cards also get their controls.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const start = Math.abs(el.scrollLeft) < 8;
      const end =
        Math.abs(el.scrollLeft) + el.clientWidth >= el.scrollWidth - 8;
      setEdge((prev) =>
        prev.start === start && prev.end === end ? prev : { start, end },
      );
    };

    const resize = new ResizeObserver(update);
    resize.observe(el);
    el.addEventListener("scroll", update, { passive: true });

    return () => {
      resize.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, [children]);

  const scroll = (direction: 1 | -1) => {
    const el = ref.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={ref}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="scrollbar-hide flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-1 [&>*]:w-[82vw] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-80 lg:[&>*]:w-[23.5rem]"
      >
        {children}
      </div>

      <div className="mt-5 flex min-h-11 items-center justify-between gap-4">
        <div className="text-sm text-stone-600 dark:text-stone-400">
          {footer}
        </div>
        {!(edge.start && edge.end) && (
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => scroll(-1)}
              disabled={edge.start}
              className={buttonClass}
              aria-label={`${label}: previous`}
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              disabled={edge.end}
              className={buttonClass}
              aria-label={`${label}: next`}
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
