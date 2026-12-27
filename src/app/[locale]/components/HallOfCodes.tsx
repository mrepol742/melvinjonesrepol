import Image from "next/image";
import { getTranslations } from "next-intl/server";

type ExternalProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
};

function External({ href, className, children }: ExternalProps) {
  return (
    <a href={href} target="_blank" rel="noopener" className={className}>
      {children}
    </a>
  );
}

const PROJECTS = [
  { name: "Wisp", host: "wisp.hallofcodes.org" },
  { name: "DevPulse", host: "devpulse.hallofcodes.org" },
];

const TILE = "rounded-2xl border border-white/15 bg-white/5";
const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default async function HallOfCodes() {
  const t = await getTranslations("hall_of_codes");

  return (
    <section id="hall-of-codes" aria-labelledby="hall-of-codes-heading">
      <div className="page grid gap-4 py-20 md:grid-cols-2 md:py-28 lg:grid-cols-6">
        <div
          className={`${TILE} flex flex-col justify-between gap-10 p-7 md:col-span-2 md:p-9`}
        >
          <div>
            <h2 id="hall-of-codes-heading" className="section-title">
              Hall of Codes
            </h2>
            <p className="mt-4 text-lg leading-8">{t("intro")}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <External
              href="https://www.hallofcodes.org"
              className={`${FOCUS} rounded-full bg-white px-5 py-2.5 font-semibold text-black transition-opacity hover:opacity-85`}
            >
              {t("visit")}
            </External>
            <External
              href="https://github.com/hallofcodes"
              className={`${FOCUS} rounded-full border border-white/30 px-5 py-2.5 font-semibold transition-colors hover:bg-white/10`}
            >
              GitHub
            </External>
          </div>
        </div>

        <div
          className={`${TILE} relative min-h-64 overflow-hidden md:col-span-2 lg:col-span-4 lg:min-h-[26rem]`}
        >
          <Image
            src="/images/hall-of-codes.webp"
            alt={t("image_alt")}
            fill
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover object-top"
          />
        </div>

        <div className={`${TILE} p-7 md:col-span-2`}>
          <p className="leading-7">
            {t.rich("about", {
              wisp: (name) => <strong>{name}</strong>,
              devpulse: (name) => <strong>{name}</strong>,
            })}
          </p>
        </div>

        {PROJECTS.map(({ name, host }) => (
          <External
            key={host}
            href={`https://${host}`}
            className={`${TILE} ${FOCUS} group flex min-h-44 flex-col justify-between gap-8 p-7 transition-colors hover:bg-white/10 lg:col-span-2`}
          >
            <span>
              <span className="block text-3xl font-semibold">{name}</span>
              <span className="mt-1 block break-all text-sm opacity-70">
                {host}
              </span>
            </span>
          </External>
        ))}
      </div>
    </section>
  );
}
