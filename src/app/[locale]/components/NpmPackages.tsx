import { getTranslations } from "next-intl/server";
import { fetchNpmPackages } from "@/lib/npm-packages";

export default async function NpmPackages() {
  const [t, data] = await Promise.all([
    getTranslations("npm"),
    fetchNpmPackages(),
  ]);

  if (!data?.objects.length) return null;

  return (
    <div>
      <h2 className="section-title">{t("title")}</h2>
      <ul className="mt-6 space-y-5">
        {data.objects.slice(0, 6).map(({ package: item, downloads }) => (
          <li key={item.name}>
            <a
              href={item.links.npm}
              target="_blank"
              rel="noopener"
              className="link font-semibold"
            >
              {item.name}
            </a>
            <p className="muted mt-1.5 leading-7">
              {item.description && `${item.description.replace(/\.$/, "")}. `}
              {t("downloads", { count: downloads.monthly })}
            </p>
          </li>
        ))}
      </ul>
      {data.objects.length > 6 && (
        <p className="mt-6">
          <a
            href="https://www.npmjs.com/~mrepol742"
            target="_blank"
            rel="noopener"
            className="link"
          >
            {t("all", { count: data.objects.length })}
          </a>
        </p>
      )}
    </div>
  );
}
