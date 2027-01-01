import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

const config = [
  { ignores: [".next/", "node_modules/", "public/", "next-env.d.ts"] },
  ...compat.extends("next/core-web-vitals", "plugin:@typescript-eslint/recommended"),
  {
    rules: {
      // next/image is turned off in next.config.js; thumbnails are already sized
      "@next/next/no-img-element": "off",
    },
  },
  {
    // CommonJS config files
    files: ["*.js"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  {
    // left as it is on purpose
    files: ["src/app/get-raw/route.js"],
    rules: { "@typescript-eslint/no-unused-vars": "off" },
  },
];

export default config;
