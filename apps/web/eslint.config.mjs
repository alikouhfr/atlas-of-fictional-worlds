import base from "@atlas/config/eslint";

export default [
  ...base,
  {
    ignores: [".next/**", "public/maplibre/**", "playwright-report/**", "test-results/**", "next-env.d.ts"]
  }
];
