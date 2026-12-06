---
'@philipseo/configs': patch
---

Update dependencies to fix known vulnerabilities, including minimatch pulled in
through `@trivago/prettier-plugin-sort-imports` and `typescript-eslint`. With
`eslint-plugin-react-refresh` 0.5.8 the `react` preset no longer reports
components exported together as one object (for example
`export const Dialog = { Root, Title }`).
