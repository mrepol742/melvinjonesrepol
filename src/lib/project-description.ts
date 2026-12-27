import { getTranslations } from "next-intl/server";
import type { ProjectItem } from "@/lib/projects";

/** Returns a lookup for the translated description, falling back to the English one. */
export async function getProjectDescriber() {
  const t = await getTranslations("projects_content");

  return ({ key, description }: ProjectItem) => {
    const messageKey = `${key}_description`;
    return t.has(messageKey) ? t(messageKey) : description;
  };
}
