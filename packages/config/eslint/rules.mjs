export const atlasRules = [
  {
    files: ["**/*.{ts,tsx,mts}"],
    rules: {
      "func-style": ["error", "expression", { allowArrowFunctions: true }],
      "@typescript-eslint/consistent-type-definitions": ["error", "type"],
      "@typescript-eslint/no-explicit-any": "error",
      // Constitution Article I.3 requires explicit return types on exported utilities, hooks, Server Actions
      // and service calls. Those boundaries are enforced; inline callbacks and React components infer returns.
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/explicit-module-boundary-types": [
        "error",
        { allowTypedFunctionExpressions: true, allowHigherOrderFunctions: true }
      ]
    }
  },
  {
    files: ["**/*.tsx"],
    rules: {
      "@typescript-eslint/explicit-module-boundary-types": "off"
    }
  }
];
