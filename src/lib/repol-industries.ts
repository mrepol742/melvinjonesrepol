/**
 * Facts mirror repolindustries.com and webvium.com; update them together.
 * Descriptions live in the "repol_industries" messages under each key.
 */
export const repolIndustries = {
  name: "Repol Industries",
  url: "https://www.repolindustries.com",
  products: [
    {
      key: "browser",
      name: "Webvium Browser",
      href: "https://www.webvium.com/browser",
    },
    {
      key: "vpn",
      name: "Webvium VPN",
      href: "https://www.webvium.com/vpn",
    },
    {
      key: "extensions",
      name: "Webvium Extensions",
      href: "https://www.webvium.com/extensions",
    },
    {
      key: "aiskillhub",
      name: "AISkillHub",
      href: "https://aiskillhub.dev",
    },
  ],
} as const;
