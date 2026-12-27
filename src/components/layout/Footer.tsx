import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faGithub,
  faLinkedin,
  faSteam,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { getTranslations } from "next-intl/server";
import LocaleSelect from "@/components/layout/LocaleSelect";
import { repolIndustries } from "@/lib/repol-industries";

type FooterLink = { href: string; label: string };

const socialLinks = [
  { href: "https://github.com/mrepol742", icon: faGithub, label: "GitHub" },
  {
    href: "https://linkedin.com/in/mrepol742",
    icon: faLinkedin,
    label: "LinkedIn",
  },
  {
    href: "https://facebook.com/mrepol742",
    icon: faFacebook,
    label: "Facebook",
  },
  {
    href: "https://youtube.com/@mrepol742",
    icon: faYoutube,
    label: "YouTube",
  },
  {
    href: "https://steamcommunity.com/id/mrepol742",
    icon: faSteam,
    label: "Steam",
  },
];

const linkClass =
  "inline-block py-1 text-sm text-stone-400 hover:text-white hover:underline hover:decoration-orange-600 hover:decoration-2 hover:underline-offset-4";

function FooterItem({ href, label }: FooterLink) {
  if (href.startsWith("/")) {
    // The navbar already prefetches the main routes.
    return (
      <Link href={href} prefetch={false} className={linkClass}>
        {label}
      </Link>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener" className={linkClass}>
      {label}
    </a>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) {
  return (
    <div>
      <h2 className="mb-3 text-sm font-semibold text-white">{title}</h2>
      <ul className="space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <FooterItem {...link} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function Footer() {
  const t = await getTranslations("components.footer");

  const siteLinks = [
    { href: "/", label: t("footer_home") },
    { href: "/projects", label: t("footer_projects") },
    { href: "/work-experience", label: t("footer_work_experience") },
    { href: "/certificates", label: t("footer_certificates") },
    { href: "/gaming", label: t("footer_gaming") },
    { href: "https://blog.melvinjonesrepol.com", label: t("footer_blog") },
    { href: "/faq", label: t("footer_faq") },
    { href: "/contact-me", label: t("footer_contact_me") },
  ];

  const companyLinks = [
    ...repolIndustries.products.map(({ href, name }) => ({
      href,
      label: name,
    })),
    { href: repolIndustries.url, label: "repolindustries.com" },
  ];

  const projectLinks = [
    { href: "/canis-agent", label: t("footer_canis_chatbot") },
    { href: "/point-of-sale", label: t("footer_pos") },
    { href: "/axleshift-freight-management", label: t("footer_afm") },
    { href: "https://www.hallofcodes.org", label: t("footer_hoc") },
    {
      href: "https://wakatime.melvinjonesrepol.com",
      label: t("footer_wakatime_stats"),
    },
    { href: "https://tools.melvinjonesrepol.com", label: t("footer_tools") },
    {
      href: "https://shrtly.melvinjonesrepol.com",
      label: t("footer_shortlink"),
    },
  ];

  return (
    <footer className="bg-stone-950 text-white">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-14 md:px-10">
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-stone-700 bg-stone-900 px-3 py-1.5 font-mono text-xl font-bold">
              <span className="text-stone-500">$</span>
              <span className="text-white">npx mrepol742</span>
            </span>
            <p className="mt-5 text-sm leading-relaxed text-stone-400">
              {t("description")}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {socialLinks.map(({ href, icon, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener me"
                    aria-label={label}
                    title={label}
                    className="-ml-2 flex h-11 w-11 items-center justify-center text-lg text-stone-400 transition-colors hover:text-white"
                  >
                    <FontAwesomeIcon icon={icon} />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 max-w-64">
              <p className="mb-2 text-sm font-semibold">
                {t("footer_language_region")}
              </p>
              <LocaleSelect />
            </div>
          </div>

          <nav
            aria-label={t("footer_navigation")}
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3"
          >
            <FooterColumn title={t("footer_site")} links={siteLinks} />
            <FooterColumn title={repolIndustries.name} links={companyLinks} />
            <FooterColumn title={t("footer_projects")} links={projectLinks} />
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 text-sm text-stone-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Melvin Jones Repol.{" "}
            {t("footer_all_rights_reserved")}
          </p>
          <ul className="flex flex-wrap gap-x-6">
            <li>
              <FooterItem href="/privacy" label={t("footer_privacy_policy")} />
            </li>
            <li>
              <FooterItem href="/terms" label={t("footer_terms_of_service")} />
            </li>
            <li>
              <FooterItem
                href="https://status.melvinjonesrepol.com"
                label={t("footer_status")}
              />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
