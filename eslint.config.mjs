import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Text belongs in src/messages so every language gets it.
    files: ["src/app/**/*.tsx", "src/components/**/*.tsx"],
    ignores: [
      // Legal text stays in English on purpose.
      "src/app/**/(legal)/**",
      "src/app/up/**",
      "src/components/layout/Nav.tsx",
      // Not used by any page.
      "src/app/**/projects/components/ProjectCard.tsx",
      "src/components/ui/CollectionFilters.tsx",
      "src/components/ui/SearchForm.tsx",
    ],
    rules: {
      "react/jsx-no-literals": [
        "error",
        {
          noStrings: false,
          allowedStrings: [
            "Melvin Jones Repol",
            "Melvin Jones Repol.",
            "GitHub",
            "Hall of Codes",
            "Repol Industries",
            "npx mrepol742",
            "you@studio.com",
            "$",
            "©",
            "▼",
            "↑",
            "“",
            "”",
            "4",
            "0",
            ",",
            ".",
            ":",
          ],
        },
      ],
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "JSXAttribute[name.name=/^(alt|title|aria-label|placeholder)$/] > Literal[value=/[a-z]{3}/i]:not([value='Melvin Jones Repol']):not([value='you@studio.com'])",
          message: "Move this text to src/messages so it can be translated.",
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
