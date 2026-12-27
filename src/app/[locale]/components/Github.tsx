import { fetchGithubProfile } from "@/lib/profile";
import { getTranslations } from "next-intl/server";

export default async function Github() {
  const [t, profile] = await Promise.all([
    getTranslations("github"),
    fetchGithubProfile("mrepol742"),
  ]);

  if (!profile?.login) return null;

  const stats = [
    { label: t("stat_public_repos"), value: profile.public_repos },
    { label: t("stat_public_gists"), value: profile.public_gists },
    { label: t("stat_followers"), value: profile.followers },
  ];

  return (
    <p className="leading-7">
      <a
        href="https://github.com/mrepol742"
        target="_blank"
        rel="noopener"
        className="link font-semibold"
      >
        GitHub
      </a>
      :{" "}
      {stats
        .map(({ label, value }) => `${label.toLowerCase()} ${value}`)
        .join(", ")}
      .
    </p>
  );
}
