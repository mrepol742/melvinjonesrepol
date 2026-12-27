import SmartLink from "@/components/ui/SmartLink";
import type { Experience } from "../page";

export default function WorkExperienceCard({
  exp,
  viewLabel,
}: {
  exp: Experience;
  viewLabel: string;
}) {
  return (
    <article className="grid gap-x-12 gap-y-2 md:grid-cols-[15rem_1fr]">
      <p className="muted md:pt-1.5">{exp.date}</p>
      <div className="max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight">{exp.company}</h2>
        <p className="mt-1 font-semibold">{exp.title}</p>
        <p className="mt-4 leading-7">{exp.description}</p>
        {exp.cert && (
          <SmartLink href={exp.cert} className="link mt-4 inline-block">
            {viewLabel}
          </SmartLink>
        )}
      </div>
    </article>
  );
}
