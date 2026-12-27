"use client";

import { BLOG_URL, type BlogItem, fetchBlog } from "@/lib/blog";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

function formatDate(value: string, locale: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString(locale, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
}

export default function Blog() {
  const t = useTranslations("components.blog");
  const nav = useTranslations("components.nav");
  const locale = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const [blogs, setBlogs] = useState<BlogItem[] | null>(null);

  useEffect(() => {
    let cancelled = false;

    // The feed is only fetched once the reader gets close to it.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        fetchBlog()
          .catch((error) => {
            console.error("Error fetching blog RSS feed", error);
            return [];
          })
          .then((items) => {
            if (!cancelled) setBlogs(items.slice(0, 5));
          });
      },
      { rootMargin: "800px" },
    );
    if (ref.current) observer.observe(ref.current);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} aria-busy={blogs === null}>
      <h2 className="section-title">{nav("nav_blog")}</h2>
      <ul className="mt-6 min-h-80 space-y-5">
        {blogs?.map((blog) => (
          <li key={blog.link}>
            <a
              href={blog.link}
              target="_blank"
              rel="noopener"
              className="link font-semibold"
            >
              {blog.title}
            </a>
            <p className="muted mt-1 text-sm">
              {formatDate(blog.pubDate, locale)}
            </p>
          </li>
        ))}
        {blogs === null && <li className="muted">{t("loading")}</li>}
        {blogs?.length === 0 && <li className="muted">{t("error")}</li>}
      </ul>
      <p className="mt-6">
        <a href={BLOG_URL} target="_blank" rel="noopener" className="link">
          {t("all")}
        </a>
      </p>
    </div>
  );
}
