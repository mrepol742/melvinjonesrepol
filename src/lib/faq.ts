import { getTranslations } from "next-intl/server";

export type FAQ = {
  id: string;
  question: string;
  answer: string;
  source?: { label: string; href: string };
};

/** Order of the FAQ. The text lives in src/messages under "faq", by these ids. */
const groups = [
  {
    id: "technology",
    questions: [
      "wordpress",
      "custom-app",
      "plain-html",
      "laravel-php",
      "backend-framework",
      "laravel-nextjs",
      "react-vue",
      "nextjs-nuxt",
    ],
  },
  {
    id: "hosting",
    questions: [
      "laravel-hosting",
      "nextjs-vps",
      "hosting-type",
      "extra-costs",
      "lower-costs",
      "free-hosting",
    ],
  },
  {
    id: "architecture",
    questions: [
      "rendering",
      "separate-apps",
      "microservices",
      "database",
      "cache-queues",
      "slow-app",
    ],
  },
  {
    id: "devops",
    questions: [
      "docker",
      "kubernetes",
      "ci-cd",
      "safe-deploy",
      "monitoring",
      "backups",
    ],
  },
  {
    id: "maintenance",
    questions: [
      "production",
      "tests",
      "rewrite",
      "dependencies",
      "maintainable",
      "ai-code",
    ],
  },
];

const sources: Record<string, string> = {
  "laravel-hosting": "https://laravel.com/framework/docs/deployment",
  "nextjs-vps": "https://nextjs.org/docs/app/getting-started/deploying",
};

const featuredIds = [
  "wordpress",
  "laravel-php",
  "laravel-nextjs",
  "nextjs-vps",
  "laravel-hosting",
  "lower-costs",
  "safe-deploy",
];

export const questionCount = groups.reduce(
  (total, group) => total + group.questions.length,
  0,
);

async function getQuestionReader() {
  const t = await getTranslations("faq");

  return (id: string): FAQ => ({
    id,
    question: t(`items.${id}.question`),
    answer: t(`items.${id}.answer`),
    source: sources[id]
      ? { label: t(`sources.${id}`), href: sources[id] }
      : undefined,
  });
}

export async function getFaqGroups() {
  const t = await getTranslations("faq");
  const read = await getQuestionReader();

  return groups.map(({ id, questions }) => ({
    id,
    title: t(`groups.${id}`),
    questions: questions.map(read),
  }));
}

export async function getFeaturedQuestions() {
  return featuredIds.map(await getQuestionReader());
}
