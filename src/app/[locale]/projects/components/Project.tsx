import projects from "@/lib/projects";
import { getProjectDescriber } from "@/lib/project-description";
import ProjectCard from "@/components/ui/ProjectCard";
import { getTranslations } from "next-intl/server";
import Header from "@/components/ui/Header";

export default async function Project() {
  const [t, nav, describe] = await Promise.all([
    getTranslations("projects"),
    getTranslations("components.nav"),
    getProjectDescriber(),
  ]);

  return (
    <>
      <Header title={nav("nav_projects")} intro={t("hero_description")} />

      <section
        id="projects"
        aria-label={t("projects_label")}
        className="page gap-x-16 pb-16 md:columns-2 [&>*]:mb-16 [&>*]:break-inside-avoid"
      >
        {projects.map((project) => (
          <ProjectCard
            key={project.key}
            project={project}
            description={describe(project)}
          />
        ))}
      </section>
    </>
  );
}
