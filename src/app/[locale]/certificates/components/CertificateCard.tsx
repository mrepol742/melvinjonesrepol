import { getTranslations } from "next-intl/server";
import SmartLink from "@/components/ui/SmartLink";
import certificates from "@/lib/certificates";

type Certificate = (typeof certificates)[number];

export default async function CertificateCard({
  certificate,
}: {
  certificate: Certificate;
}) {
  const t = await getTranslations("certificates");

  return (
    <article className="grid gap-x-12 gap-y-1 md:grid-cols-[15rem_1fr]">
      <p className="muted md:pt-1">
        {certificate.instructor}
        <br className="hidden md:block" />
        <span className="md:hidden">, </span>
        {certificate.date === "PENDING" ? t("in_progress") : certificate.date}
      </p>
      <div className="max-w-2xl">
        <h2 className="text-xl font-semibold leading-snug">
          <SmartLink href={certificate.link} className="link">
            {certificate.title}
          </SmartLink>
        </h2>
        <p className="mt-3 leading-7">{certificate.description}</p>
      </div>
    </article>
  );
}
