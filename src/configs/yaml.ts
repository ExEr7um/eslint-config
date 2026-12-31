import type { Linter } from "eslint"

import { configs as ymlConfigs } from "eslint-plugin-yml"

export default [
  ...ymlConfigs.standard,
  ...ymlConfigs.prettier,

  { name: "yml/base", rules: { "yml/no-boolean-key": "error" } },

  {
    files: ["*.yaml", "**/*.yaml", "*.yml", "**/*.yml", "**/*.vue"],
    ignores: [".github/**"],
    name: "yml/sort-keys",
    rules: { "yml/sort-keys": ["error", "asc"] },
  },
] as const satisfies Linter.Config[]
