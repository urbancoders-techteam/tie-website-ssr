import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // src/portal is the student-portal code moved over from the old CRA app (uses @ts-nocheck,
  // unused vars, etc.). Linting it makes `next build` fail with ~270 errors. Remove this
  // ignore once that code has been cleaned up.
  { ignores: ["src/portal/**"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
];

export default eslintConfig;
