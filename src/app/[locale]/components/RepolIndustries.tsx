import { getTranslations } from "next-intl/server";
import { repolIndustries } from "@/lib/repol-industries";

const HOVER_LIFT =
  "rounded-2xl p-7 transition-transform hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none";

const VARIANTS = [
  { card: `${HOVER_LIFT} bg-[#4285f4] text-white lg:col-span-2`, text: "" },
  {
    card: `${HOVER_LIFT} border-2 border-[color:color-mix(in_srgb,currentColor_25%,transparent)]`,
    text: "muted",
  },
  {
    card: "py-7",
    text: "muted",
  },
  { card: `${HOVER_LIFT} bg-[#0F1B2D] text-white`, text: "" },
];

export default async function RepolIndustries() {
  const t = await getTranslations("repol_industries");
  const descriptions = {
    browser: t("browser"),
    vpn: t("vpn"),
    extensions: t("extensions"),
    aiskillhub: t("aiskillhub"),
  };

  return (
    <section
      id="repol-industries"
      aria-labelledby="repol-industries-heading"
      className="page pt-20 md:pt-28"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="py-2 sm:col-span-2 lg:col-span-1 lg:pr-6">
          <h2 id="repol-industries-heading" className="section-title">
            Repol Industries
          </h2>
          <p className="mt-4 text-lg leading-8">
            {t.rich("intro", {
              link: (name) => (
                <a
                  href={repolIndustries.url}
                  target="_blank"
                  rel="noopener"
                  className="link-blue font-semibold"
                >
                  {name}
                </a>
              ),
            })}
          </p>
        </div>

        <ul className="contents">
          {repolIndustries.products.map((product, index) => {
            const variant = VARIANTS[index % VARIANTS.length];

            return (
              <li
                key={product.name}
                className={`${variant.card} group relative flex min-h-56 flex-col justify-between gap-8 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2`}
              >
                <div className="max-w-md">
                  <h3 className="text-2xl font-semibold">
                    <a
                      href={product.href}
                      target="_blank"
                      rel="noopener"
                      className="underline-offset-4 after:absolute after:inset-0 focus:outline-none group-hover:underline"
                    >
                      {product.name}
                    </a>
                  </h3>
                  <p className={`${variant.text} mt-3 leading-7`}>
                    {descriptions[product.key]}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
