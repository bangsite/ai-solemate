import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    env: {
      node: true,
      es2021: true,
      jest: true,
    },
    plugins: { js },
    extends: ["js/recommended"],
    parserOptions: {
      ecmaVersion: 12,
      sourceType: "module",
    },
    rules: {
      "no-console": "warn",
      "import/extensions": ["error", "ignorePackages", { js: "never" }],
    },
    languageOptions: { globals: globals.browser },
  },
]);
