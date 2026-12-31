import type { ConfigWithExtendsArray } from "@eslint/config-helpers"

import eslintPluginUnicorn from "eslint-plugin-unicorn"

export default [
  {
    extends: [eslintPluginUnicorn.configs.recommended],
    files: ["**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx,vue}"],
    name: "unicorn/base",
    rules: {
      "unicorn/explicit-length-check": "off",
      "unicorn/filename-case": "off",
      "unicorn/name-replacements": "off",
      "unicorn/no-anonymous-default-export": "off",
      // Правила для комментариев противоречат принятому формату JSDoc
      "unicorn/no-asterisk-prefix-in-documentation-comments": "off",
      // `null` приходит из API и нужен в типах, убрать его на фронтенде нельзя
      "unicorn/no-null": "off",
      // У каждого раннего выхода может быть свой комментарий с причиной
      "unicorn/prefer-combined-guards": "off",
      // `a ? t("x") : t("y")` читается не хуже, и ключи перевода легко найти поиском
      "unicorn/prefer-minimal-ternary": "off",
      // Типы с JSDoc остаются на верхнем уровне файла
      "unicorn/prefer-smaller-scope": ["error", { checkTypeAliases: false }],
      // Правило заменяет тернарником и ранний выход из функции
      "unicorn/prefer-ternary": "off",
      "unicorn/single-line-block-comment-style": "off",
      "unicorn/switch-case-braces": ["error", "avoid"],
    },
  },
] as const satisfies ConfigWithExtendsArray
