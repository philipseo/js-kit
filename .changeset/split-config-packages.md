---
'@philipseo/oxlint-config': minor
'@philipseo/prettier-config': minor
'@philipseo/typescript-config': minor
---

Split `@philipseo/configs` into one package per tool and move linting from
ESLint to Oxlint.

- `@philipseo/oxlint-config` replaces the ESLint presets. `base` and `react`
  keep the same rules and add type-aware rules such as `no-floating-promises`.
  The `nest` preset is gone; use `base`.
- `@philipseo/prettier-config` replaces `@philipseo/configs/prettier/base`. It
  sorts imports with `@ianvs/prettier-plugin-sort-imports`, so after upgrading
  some files change once: Node.js built-in modules move above other packages and
  imported names sort case-insensitively.
- `@philipseo/typescript-config` replaces `@philipseo/configs/tsconfig/*` with
  the same files and also accepts TypeScript 7.
