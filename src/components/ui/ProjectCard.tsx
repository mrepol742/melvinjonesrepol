import { getTranslations } from "next-intl/server";
import Image from "next/image";
import SmartLink from "@/components/ui/SmartLink";
import type { ProjectItem } from "@/lib/projects";

/** One project. Only shows a picture when there is a real screenshot of it. */
export default async function ProjectCard({
  project,
  description,
}: {
  project: ProjectItem;
  description: string;
}) {
  const t = await getTranslations("projects");
  const { title, link, repo, cover, technology, archived, publisher } = project;
  const primary = link ?? repo;
  const notes = [
    technology.join(", "),
    publisher && t("published_by", { name: publisher }),
    archived && t("archived"),
  ].filter(Boolean);

  return (
    <article>
      {cover && (
        <Image
          src={cover}
          alt={t("screenshot", { title })}
          width={960}
          height={540}
          className="mb-5 aspect-video w-full rounded-md object-cover object-top"
        />
      )}
      <h2 className="text-2xl font-semibold tracking-tight">
        {primary ? (
          <SmartLink href={primary} className="link">
            {title}
          </SmartLink>
        ) : (
          title
        )}
      </h2>
      <p className="mt-3 leading-7">{description}</p>
      <p className="muted mt-3 text-sm leading-6">{notes.join(". ")}</p>
      {repo && link && (
        <p className="mt-2 text-sm">
          <a href={repo} target="_blank" rel="noopener" className="link">
            {t("source_code")}
          </a>
        </p>
      )}
      {project.ai_description !== project.description && (
        <details className="mt-3 text-sm">
          <summary className="muted w-fit cursor-pointer py-1 hover:underline">
            {t("ai_summary")}
          </summary>
          <p className="mt-2 leading-6">{project.ai_description}</p>
        </details>
      )}
    </article>
  );
}
