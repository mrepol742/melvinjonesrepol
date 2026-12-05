import projects from "@/lib/projects";
import ProjectCard from "@/app/[locale]/projects/components/ProjectCard";
import { getTranslations } from "next-intl/server";
import Header from "@/components/ui/Header";

export default async function Project() {
  const t = await getTranslations("projects");
  const tc = await getTranslations("projects_content");

  function getProjectDescription(
    projectKey: string,
    defaultProjectDescription: string,
  ): string {
    const descriptionKey = `${projectKey}_description`;

    return tc.has(descriptionKey)
      ? tc(descriptionKey)
      : defaultProjectDescription;
  }

  const translatedProjects = projects.map((project) => ({
    ...project,
    description: getProjectDescription(project.key, project.description),
  }));

  return (
    <>
      <Header
        title={
          <>
            {t("title_line1")}
            <br />
            <span className="homepage-accent">{t("title_line2")}</span>
            <br />
            {t("title_line3")}
          </>
        }
        intro={t("hero_description")}
      />

      <section id="projects" className="px-6 py-24 md:px-10">
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {translatedProjects.map((project, idx) => (
            <div key={idx}>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
