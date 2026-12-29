import base from "@atlas/config/eslint";

export default [
  ...base,
  {
    ignores: [".next/**", "next-env.d.ts"]
  }
];
