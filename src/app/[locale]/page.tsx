import Link from "next/link";
import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getAlternates } from "@/components/common/metadata/Alternatives";
import Project from "@/app/[locale]/components/Project";
import Github from "@/app/[locale]/components/Github";
import Wakatime from "@/app/[locale]/components/Wakatime";
import Certificate from "@/app/[locale]/components/Certificate";
import Steam from "@/app/[locale]/components/Steam";
import Youtube from "@/app/[locale]/components/Youtube";
import NpmPackages from "@/app/[locale]/components/NpmPackages";
import Header from "@/components/ui/Header";
import EngineeringFaq from "@/components/ui/FAQ";
import { featuredEngineeringQuestions } from "@/lib/faq";

import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";
import Blog from "./components/Blog";
import IExistOutsideGithub from "./components/IExistOutsideGithub";

export const revalidate = 10800;

const principles = [
  [
    "01",
    "Clarity first",
    "Turn an unclear request into a shared plan before the implementation gets complicated.",
  ],
  [
    "02",
    "Practical choices",
    "Choose tools and architecture that fit the product, its users, and the team responsible for it.",
  ],
  [
    "03",
    "Built to last",
    "Treat maintainability, security, and operational detail as part of the work from the beginning.",
  ],
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: "Melvin Jones Repol - Software Engineer",
    description:
      "A software engineer building practical, reliable products across web, mobile, infrastructure, and open source since 2018.",
    keywords: [
      "Melvin Jones Repol",
      "software engineer",
      "full-stack development",
      "web development",
      "Android development",
      "portfolio",
    ],
    alternates: getAlternates("", locale),
    openGraph: {
      title: "Melvin Jones Repol - Software Engineer",
      description:
        "A software engineer building practical, reliable products across web, mobile, infrastructure, and open source since 2018.",
      url: "https://www.melvinjonesrepol.com",
      siteName: "Melvin Jones Repol",
      images: [
        {
          url: "https://www.melvinjonesrepol.com/images/melvinjonesrepol.cover.png",
          width: 800,
          height: 600,
          alt: "Melvin Jones Repol",
        },
      ],
      type: "profile",
    },
    twitter: {
      card: "summary_large_image",
      title: "Melvin Jones Repol - Software Engineer",
      description:
        "A software engineer building practical, reliable products across web, mobile, infrastructure, and open source since 2018.",
      images: [
        "https://www.melvinjonesrepol.com/images/melvinjonesrepol.cover.png",
      ],
      creator: "@mrepol742",
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Melvin Jones Repol",
    url: "https://www.melvinjonesrepol.com",
    image:
      "https://www.melvinjonesrepol.com/images/melvin-jones-repol-black-circle.png",
    description:
      "A software engineer building practical, reliable products across web, mobile, infrastructure, and open source since 2018.",
    jobTitle: "Full-Stack Software Engineer",
    knowsAbout: [
      "Software Engineering",
      "Full-Stack Development",
      "Android Development",
      "DevOps",
      "DevSecOps",
      "Cloud Infrastructure",
    ],
    sameAs: [
      "https://www.facebook.com/mrepol742",
      "https://linkedin.com/in/mrepol742",
      "https://github.com/mrepol742",
      "https://wakatime.com/@mrepol742",
      "https://www.youtube.com/@mrepol742",
      "https://steamcommunity.com/id/mrepol742",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <main className="homepage-shell overflow-hidden">
        <Header
          imageUrl="/images/melvin-jones-repol-black.jpg"
          imageAlt="Melvin Jones Repol"
          title={
            <>
              Melvin
              <br />
              Jones
              <br />
              <span className="homepage-accent">Repol.</span>
            </>
          }
          intro={t("intro")}
          actions={
            <>
              <Link
                href="/projects"
                className="homepage-button homepage-button-primary"
              >
                See the work
              </Link>
              <Link
                href="/contact-me"
                className="homepage-button homepage-button-secondary"
              >
                Start a conversation
              </Link>
            </>
          }
          caption="Every action had an equal and opposite reaction."
        />

        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:py-32">
          <div className="homepage-section-heading">
            <h2>Start with the problem.</h2>
          </div>
          <div className="max-w-2xl space-y-6 text-lg leading-8 text-stone-700 dark:text-stone-300">
            <p>
              I care about the full path from a rough requirement to a
              dependable release. That means asking the right questions early,
              making sensible technical decisions, and building with the next
              person who maintains the system in mind.
            </p>
            <p>
              My work spans custom web and mobile applications, internal tools,
              integrations, and the infrastructure that supports them. I enjoy
              the mix of product thinking and hands-on engineering needed to
              make a system useful in the real world.
            </p>
            <p>
              I have worked with people who need a first version of an idea,
              teams with an established product, and clients who need a
              dependable partner to keep a critical system moving. The context
              changes, but the goal stays the same: create something that is
              clear to use, considered in its details, and ready for what comes
              next.
            </p>
          </div>
        </section>

        <section className="homepage-section" id="work">
          <div className="homepage-section-heading">
            <h2>Real systems. Real constraints.</h2>
            <p>
              Products built to solve operational problems, not just fill a
              gallery.
            </p>
          </div>
          <Project />
        </section>

        <section className="border-y border-black/10 bg-orange-50 px-6 py-24 dark:border-white/10 dark:bg-orange-950/20 md:px-10 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div className="max-w-xl homepage-section-heading">
                <h2>Good work starts with good judgment.</h2>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-stone-700 dark:text-stone-300">
                Strong software is more than a polished interface or a clean
                deployment. It is the result of understanding tradeoffs,
                communicating early, and paying attention to the details that
                make a product easier to use and safer to evolve.
              </p>
            </div>
            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {principles.map(([number, title, description]) => (
                <article
                  key={number}
                  className="border border-stone-300 bg-[var(--background)] p-7 dark:border-white/15 md:p-9"
                >
                  <p className="font-mono text-xs font-bold tracking-[0.18em] text-orange-700 dark:text-orange-400">
                    {number}
                  </p>
                  <h3 className="mt-12 text-2xl font-bold tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-3 leading-7 text-stone-700 dark:text-stone-300">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="homepage-section border-y border-black/10 dark:border-white/10"
          aria-labelledby="npm-packages-heading"
        >
          <div className="homepage-section-heading">
            <h2 id="npm-packages-heading">Small packages. Useful ideas.</h2>
            <p>
              Published tools, experiments, and shared utilities built for the
              JavaScript community.
            </p>
          </div>
          <NpmPackages />
        </section>

        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:py-32">
          <div className="homepage-section-heading">
            <h2>A calm, direct way of working.</h2>
          </div>
          <div className="max-w-2xl space-y-6 text-lg leading-8 text-stone-700 dark:text-stone-300">
            <p>
              I value straightforward communication, visible progress, and
              decisions that are easy to revisit. The best projects have enough
              structure to stay on track while leaving room for better ideas as
              we learn more.
            </p>
            <p>
              Whether I am working independently or alongside a team, I aim to
              make the technical side feel understandable. That includes sharing
              tradeoffs in plain language, flagging risks early, and keeping the
              focus on what will create value for the people using the product.
            </p>
            <p>
              The result is not just a handoff. It is a product and a codebase
              that the next person can understand, maintain, and confidently
              build on.
            </p>
          </div>
        </section>

        <section className="homepage-section homepage-split-section">
          <div className="homepage-section-heading">
            <h2>Still close to the code.</h2>
            <p>
              The work is shaped by years of shipping, debugging, maintaining,
              and improving software after launch.
            </p>
            <Link href="/work-experience" className="homepage-text-link">
              Read my experience <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="space-y-16">
            <Github />
            <Wakatime />
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:py-32">
          <div className="homepage-section-heading">
            <h2>Curiosity is part of the job.</h2>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-700 dark:text-stone-300">
            I keep learning through side projects, open source, videos, and
            games. Each is another way to explore how people use technology, how
            systems behave, and how good ideas become better experiences.
            Staying curious helps me bring fresh perspective back to the work.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/work-experience"
              className="homepage-button homepage-button-secondary"
            >
              View experience
            </Link>
            <Link
              href="/contact-me"
              className="homepage-button homepage-button-primary"
            >
              Start a conversation
            </Link>
          </div>
        </section>

        <section className="homepage-section">
          <div className="homepage-section-heading">
            <h2>Videos, games, and curiosity.</h2>
            <p>
              I make time to share, play, and stay curious. Good engineering
              needs a life outside the editor too.
            </p>
          </div>
          <div className="space-y-20">
            <Youtube />
            <Steam />
          </div>
        </section>

        <section className="homepage-section pb-24">
          <div className="homepage-section-heading">
            <h2>From the blog.</h2>
            <p>Thoughts, projects, and things I learn along the way.</p>
          </div>
          <Blog />
        </section>

        <section className="homepage-section pb-24">
          <div className="homepage-section-heading">
            <h2>Always adding range.</h2>
            <p>{t("certifications_description")}</p>
          </div>
          <Certificate />
        </section>

        <section className="homepage-section pb-24">
          <div className="homepage-section-heading">
            <h2>I Exist Outside GitHub.</h2>
            <p>
              Apparently, theres more to life than shipping code. Heres where
              else you can find me.
            </p>
          </div>
          <IExistOutsideGithub />
        </section>

        <section
          className="homepage-section pb-24"
          aria-labelledby="faq-heading"
        >
          <div className="homepage-section-heading">
            <h2 id="faq-heading">Common questions. Simple answers.</h2>
            <p>
              WordPress, Laravel, Next.js, hosting costs, and keeping apps
              running. Here are a few questions that come up when building
              software.
            </p>
          </div>
          <EngineeringFaq questions={featuredEngineeringQuestions} />
          <Link
            href={locale === "en" ? "/faq" : `/${locale}/faq`}
            className="homepage-button homepage-button-secondary mt-8"
          >
            Read all 32 questions
          </Link>
        </section>
      </main>
    </>
  );
}
