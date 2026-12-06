---
'@philipseo/configs': patch
---

Update dependencies to fix known vulnerabilities, including minimatch pulled in
through `@trivago/prettier-plugin-sort-imports` and `typescript-eslint`.

`eslint-plugin-react-refresh` 0.5.8 changes what
`react-refresh/only-export-components` reports in the `react` preset. Components
exported together as one object (for example
`export const Dialog = { Root, Title }`) are now allowed, while some files that
export components next to non-component objects (for example
`export default { value: 1 }`) are now reported.
