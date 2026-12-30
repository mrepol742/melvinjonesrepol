import GameCover from "@/components/ui/GameCover";
import { BLOG_URL, fetchBlog } from "@/lib/blog";
import { getLocale, getTranslations } from "next-intl/server";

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

export default async function Blog() {
  const [t, nav, locale, blogs] = await Promise.all([
    getTranslations("components.blog"),
    getTranslations("components.nav"),
    getLocale(),
    fetchBlog().catch((error) => {
      console.error("Error fetching blog api", error);
      return [];
    }),
  ]);

  const items = blogs.slice(0, 8);

  return (
    <div>
      <h2 className="section-title">{nav("nav_blog")}</h2>

      <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
        {items.length > 0 ? (
          items.map((blog, i) => (
            <article key={i}>
              <div className="relative aspect-[460/215] overflow-hidden rounded-md">
                <GameCover
                  src={`https://blog.melvinjonesrepol.com/_emdash/api/media/file/${blog.featured_image?.meta.storageKey}`}
                  title={blog.title}
                />
              </div>
              <h3 className="mt-3 leading-snug">{blog.title}</h3>
              <p className="muted text-sm">
                {formatDate(blog.publishedAt, locale)}
              </p>
            </article>
          ))
        ) : (
          <p className="muted">{t("error")}</p>
        )}
      </div>
      <p className="mt-8">
        <a
          href="https://blog.melvinjonesrepol.com"
          target="_blank"
          rel="noopener"
          className="link"
        >
          {t("all")}
        </a>
      </p>
    </div>
  );
}
