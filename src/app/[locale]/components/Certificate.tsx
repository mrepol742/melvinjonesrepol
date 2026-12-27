import { getTranslations } from "next-intl/server";
import SmartLink from "@/components/ui/SmartLink";
import certificates from "@/lib/certificates";
import Link from "next/link";

export default async function CertificateSection() {
  const t = await getTranslations("certificates");
  const nav = await getTranslations("components.nav");

  return (
    <div>
      <h2 className="section-title">{nav("nav_certificates")}</h2>
      <ul className="mt-6 space-y-5">
        {certificates
          .filter((certificate) => certificate.featured)
          .slice(0, 5)
          .map((certificate) => (
            <li key={certificate.title}>
              <SmartLink href={certificate.link} className="link font-semibold">
                {certificate.title}
              </SmartLink>
              <p className="muted mt-1.5 text-sm">
                {`${certificate.instructor}, ${certificate.date}`}
              </p>
            </li>
          ))}
      </ul>
      <p className="mt-6">
        <Link href="/certificates" className="link">
          {t("all", { count: certificates.length })}
        </Link>
      </p>
    </div>
  );
}
