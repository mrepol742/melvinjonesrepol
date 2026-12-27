import Image from "next/image";
import { getTranslations } from "next-intl/server";
import Header from "./Header";

type ProjectFeature = {
  title: string;
  description: string;
};

type ProjectResource = {
  title: string;
  url: string;
};

export default async function Project({
  project,
}: {
  project: {
    title: string;
    description: string;
    view_source_url?: string;
    download_url?: string;
    description_long: string;
    is_open_source: boolean;
    is_freeware: boolean;
    is_no_longer_maintained?: boolean;
    license: string;
    preview_image: string;
    preview_image_alt: string;
    images?: string[];
    /** Pixel size shared by the screenshots, so the row keeps its place while loading. */
    image_size?: { width: number; height: number };
    features: ProjectFeature[];
    resources: ProjectResource[];
  };
}) {
  const t = await getTranslations("project_page");
  const images = project.images ?? [];
  const { width, height } = project.image_size ?? { width: 960, height: 540 };
  const facts = [
    project.is_no_longer_maintained ? t("unmaintained") : null,
    project.is_open_source ? t("open_source") : null,
    project.is_freeware ? t("freeware") : null,
    project.license,
  ].filter(Boolean);

  return (
    <>
      <Header
        title={project.title}
        intro={project.description}
        actions={
          project.view_source_url || project.download_url ? (
            <>
              {project.download_url && (
                <a
                  href={project.download_url}
                  target="_blank"
                  rel="noopener"
                  className="button"
                >
                  {t("download")}
                </a>
              )}
              {project.view_source_url && (
                <a
                  href={project.view_source_url}
                  target="_blank"
                  rel="noopener"
                  className={
                    project.download_url ? "link font-semibold" : "button"
                  }
                >
                  {t("view_source")}
                </a>
              )}
            </>
          ) : undefined
        }
      />

      {images.length > 0 && (
        <section className="pb-16">
          <div
            tabIndex={0}
            role="region"
            aria-label={t("gallery")}
            className="flex snap-x scroll-px-6 gap-4 overflow-x-auto px-6 pb-4 md:scroll-px-10 md:px-10 xl:scroll-px-[calc((100vw-80rem)/2+2.5rem)] xl:px-[calc((100vw-80rem)/2+2.5rem)]"
          >
            {images.map((img, i) => (
              <Image
                key={img}
                src={img}
                alt={t("screenshot", {
                  title: project.title,
                  number: i + 1,
                  total: images.length,
                })}
                width={width}
                height={height}
                style={{ aspectRatio: `${width} / ${height}` }}
                className="h-72 w-auto max-w-none shrink-0 snap-start rounded-md border object-cover object-top border-stone-300 md:h-[26rem] dark:border-white/15"
              />
            ))}
          </div>
        </section>
      )}

      <section id="about" className="page pb-16">
        <p className="max-w-3xl text-xl leading-9">
          {project.description_long}
        </p>
        <ul className="muted mt-6">
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </section>

      <section id="features" className="page pb-16">
        <h2 className="section-title mb-8">{t("features_title")}</h2>
        <dl className="grid gap-x-16 gap-y-9 md:grid-cols-2">
          {project.features.map((feature) => (
            <div key={feature.title}>
              <dt className="text-lg font-semibold">{feature.title}</dt>
              <dd className="muted mt-2 leading-7">{feature.description}</dd>
            </div>
          ))}
        </dl>
      </section>

      {project.resources.length > 0 && (
        <section id="resources" className="page pb-16">
          <h2 className="section-title mb-6">{t("resources_title")}</h2>
          <ul className="space-y-3">
            {project.resources.map((resource) => (
              <li key={resource.url}>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener"
                  className="link"
                >
                  {resource.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
