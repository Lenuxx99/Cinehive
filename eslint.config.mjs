import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "off",       // erlaubt any
      "@typescript-eslint/no-unused-vars": "off",        // ignoriert unbenutzte Variablen
      "import/no-anonymous-default-export": "off",       // erlaubt anonyme Default-Exporte
      "react/display-name": "off",                       // kein DisplayName nötig
      "react/no-unescaped-entities": "off",              // erlaubt unescaped ' und "
      "@next/next/no-img-element": "off",                // erlaubt <img> statt <Image />
      "react-hooks/rules-of-hooks": "off",               // deaktiviert Hook-Checks
    },
  },
];

export default eslintConfig;