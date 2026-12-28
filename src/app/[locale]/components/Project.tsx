import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import SmartLink from "@/components/ui/SmartLink";
import { getProjectDescriber } from "@/lib/project-description";
import projects from "@/lib/projects";

const selection = [
  { key: "webvium_browser", span: "md:col-span-7" },
  { key: "webvium_vpn", span: "md:col-span-5" },
  { key: "devpulse", span: "md:col-span-5" },
  { key: "aiskillhub", span: "md:col-span-7" },
  { key: "point_of_sale", span: "md:col-span-7" },
  { key: "axleshift_freight", span: "md:col-span-5" },
  { key: "crawl_tester", span: "md:col-span-5" },
  { key: "savage", span: "md:col-span-7" },
  { key: "crawl_guard", span: "md:col-span-7" },
  { key: "llms_txt_lite", span: "md:col-span-5" },
];

export default async function SelectedWork() {
  const describe = await getProjectDescriber();
  const t = await getTranslations("projects");

  return (
    <>
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-12">
        {selection.map(({ key, span }) => {
          const project = projects.find((item) => item.key === key);
          if (!project) return null;

          return (
            <article key={key} className={span}>
              <SmartLink
                href={project.link ? project.link : "#"}
                className="group block"
              >
                {project.cover && (
                  <span className="relative block aspect-video overflow-hidden rounded-md md:aspect-auto md:h-[22rem]">
                    <Image
                      src={project.cover}
                      alt={t("screenshot", { title: project.title })}
                      fill
                      className="object-cover object-top"
                    />
                  </span>
                )}
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                  <span className="group-hover:underline group-hover:decoration-orange-600 group-hover:decoration-2 group-hover:underline-offset-8">
                    {project.title}
                  </span>
                </h3>
              </SmartLink>
              <p className="muted mt-2 max-w-xl leading-7">
                {describe(project)}
              </p>
            </article>
          );
        })}
      </div>
      <p className="mt-14 text-lg">
        <Link href="/projects" className="link font-semibold">
          {t("see_all", { count: projects.length })}
        </Link>
      </p>
    </>
  );
}
