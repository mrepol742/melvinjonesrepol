"use client";

import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAward,
  faBlog,
  faBriefcase,
  faFolder,
  faGamepad,
  faMoon,
  faSun,
} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/hooks/theme";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import LocaleSelect from "@/components/layout/LocaleSelect";
import { repolIndustries } from "@/lib/repol-industries";
import { withoutLocale } from "@/lib/switch-locale";

const repolIcon = "/images/repol-industries-icon.png";

export default function Nav() {
  const t = useTranslations("components.nav");
  const [show, setShow] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { theme, toggleTheme } = useTheme();
  const currentPath = withoutLocale(usePathname()) || "/";
  const navItems = [
    {
      key: "projects",
      label: t("nav_projects"),
      href: "/projects",
      icon: faFolder,
    },
    {
      key: "blog",
      label: t("nav_blog"),
      href: "https://blog.melvinjonesrepol.com",
      icon: faBlog,
    },
    {
      key: "gaming",
      label: t("nav_gaming"),
      href: "/gaming",
      icon: faGamepad,
    },
    {
      key: "certificates",
      label: t("nav_certificates"),
      href: "/certificates",
      icon: faAward,
    },
    {
      key: "work-experience",
      label: t("nav_work_experience"),
      href: "/work-experience",
      icon: faBriefcase,
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setShow(false);
      } else {
        setShow(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const handleResize = () => {
      const isDesktop = window.innerWidth >= 768;

      if (isDesktop) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMobileMenuOpen(false);
      menuButton.current?.focus();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const mobileItems = [
    { key: "home", label: t("nav_home"), href: "/" },
    ...navItems,
    {
      key: "repol-industries",
      label: repolIndustries.name,
      href: repolIndustries.url,
    },
  ];

  const baseLinkClass =
    "group flex items-center hover:text-orange-300 transition-colors duration-200";

  const hoverLabelClass =
    "ml-1 overflow-hidden max-w-0 opacity-0 group-hover:max-w-xs group-hover:opacity-100 group-focus-visible:max-w-xs group-focus-visible:opacity-100 transition-all duration-200 whitespace-nowrap";

  const renderMainItem = (item: (typeof navItems)[number]) => (
    <li key={item.key}>
      <Link
        href={item.href}
        className={baseLinkClass}
        aria-label={`${item.label} - Melvin Jones Repol`}
        title={item.label}
      >
        <FontAwesomeIcon
          icon={item.icon}
          className="inline-block mr-1"
          size="1x"
        />

        <span className={hoverLabelClass}>{item.label}</span>
      </Link>
    </li>
  );

  return (
    <>
      <nav
        className={`fixed z-50 mt-5 hidden md:block top-0 left-1/2 -translate-x-1/2 rounded-md border border-orange-500/40 bg-stone-950/95 p-3 text-white shadow-[4px_4px_0_0_rgba(234,88,12,0.65)] backdrop-blur-sm transition-all duration-300 hover:shadow-[6px_6px_0_0_rgba(234,88,12,0.8)] ${
          show ? "translate-y-0" : "-translate-y-full"
        }`}
        aria-label="Main Navigation"
      >
        <div className="mx-auto flex justify-center items-center">
          <ul className="flex gap-4 items-center">
            <li title={t("nav_home")}>
              <Link href="/" className={baseLinkClass}>
                <Image
                  src="/favicon-38x38.png"
                  alt="Logo"
                  width={25}
                  height={25}
                  className="inline-block rounded-full"
                  style={{
                    minWidth: 25,
                    minHeight: 25,
                    width: 25,
                    height: 25,
                  }}
                  fetchPriority="high"
                />

                <span className={hoverLabelClass}>{t("nav_home")}</span>
              </Link>
            </li>

            {navItems.map(renderMainItem)}

            <li>
              <Link
                href={repolIndustries.url}
                className={baseLinkClass}
                aria-label={repolIndustries.name}
                title={repolIndustries.name}
              >
                <Image
                  src={repolIcon}
                  alt=""
                  width={20}
                  height={20}
                  className="mr-1 size-5 shrink-0"
                />
                <span className={hoverLabelClass}>{repolIndustries.name}</span>
              </Link>
            </li>

            <li>
              <Link
                href="/contact-me"
                className="flex h-8 items-center whitespace-nowrap rounded-md bg-orange-600 px-3 text-sm font-semibold text-stone-950 transition-[filter] hover:brightness-110"
              >
                {t("nav_contact_me")}
              </Link>
            </li>

            <li className="-ml-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex size-8 cursor-pointer items-center justify-center rounded-md text-white transition-colors hover:bg-white/15"
                aria-label={t("nav_toggle_theme")}
                title={t("nav_toggle_theme")}
              >
                <FontAwesomeIcon icon={theme === "dark" ? faSun : faMoon} />
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <nav
        className={`fixed inset-x-4 top-4 z-50 rounded-md border border-orange-500/40 bg-stone-950 text-white shadow-[4px_4px_0_0_rgba(234,88,12,0.65)] transition-transform duration-300 md:hidden ${
          show || isMobileMenuOpen
            ? "translate-y-0"
            : "-translate-y-[calc(100%+2rem)]"
        }`}
        aria-label="Main Navigation"
      >
        <div className="flex h-14 items-center justify-between pl-3 pr-1">
          <Link
            href="/"
            className="flex h-full min-w-0 items-center gap-3 font-semibold"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Image
              src="/favicon-38x38.png"
              alt=""
              width={30}
              height={30}
              className="size-[30px] shrink-0 rounded-full"
            />
            <span className="truncate">Melvin Jones Repol</span>
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="h-12 shrink-0 px-3 font-semibold underline decoration-orange-600 decoration-2 underline-offset-4"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            {isMobileMenuOpen ? t("nav_close") : t("nav_menu")}
          </button>
        </div>

        <div
          id="mobile-menu"
          inert={!isMobileMenuOpen}
          className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${
            isMobileMenuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="max-h-[calc(100svh-6.5rem)] min-h-0 overflow-y-auto overscroll-contain">
            <ul className="px-3 pt-2">
              {mobileItems.map((item) => {
                const isCurrent = item.href === currentPath;

                return (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      aria-current={isCurrent ? "page" : undefined}
                      className="flex min-h-12 items-center text-xl font-semibold"
                    >
                      <span
                        className={
                          isCurrent
                            ? "underline decoration-orange-600 decoration-2 underline-offset-[6px]"
                            : ""
                        }
                      >
                        {item.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="space-y-3 p-3 pt-4">
              <Link
                href="/contact-me"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex min-h-12 items-center justify-center rounded-md bg-orange-600 px-4 font-semibold text-stone-950"
              >
                {t("nav_contact_me")}
              </Link>
              <div className="flex gap-3">
                <div className="min-w-0 flex-1">
                  <LocaleSelect />
                </div>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex size-11 shrink-0 items-center justify-center rounded-md border border-stone-700 bg-stone-900"
                  aria-label={t("nav_toggle_theme")}
                >
                  <FontAwesomeIcon icon={theme === "dark" ? faSun : faMoon} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
