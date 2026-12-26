import { defineConfig, globalIgnores } from "eslint/config";
import { fixupConfigRules } from "@eslint/compat";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// fixupConfigRules: eslint-config-next bundles eslint-plugin-react,
// eslint-plugin-import and eslint-plugin-jsx-a11y, which don't support
// ESLint 10 yet (eslint-plugin-react crashes calling the removed
// context.getFilename()). The compat shim restores those APIs. Remove it
// once eslint-config-next ships plugin versions that support ESLint 10.
const eslintConfig = defineConfig([
  ...fixupConfigRules(nextVitals),
  ...fixupConfigRules(nextTs),
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Generated test coverage reports — not our code, shouldn't be linted
    "coverage/**",
  ]),
]);

export default eslintConfig;
