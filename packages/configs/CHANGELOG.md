# @philipseo/configs

## 0.1.3

### Patch Changes

- 0fbb1f6: Update dependencies to fix known vulnerabilities, including minimatch pulled in
  through `@trivago/prettier-plugin-sort-imports` and `typescript-eslint`.
  
  `eslint-plugin-react-refresh` 0.5.8 changes what
  `react-refresh/only-export-components` reports in the `react` preset. Components
  exported together as one object (for example
  `export const Dialog = { Root, Title }`) are now allowed, while some files that
  export components next to non-component objects (for example
  `export default { value: 1 }`) are now reported.

## 0.1.2

### Patch Changes

- 1fed52d: fix workflow

## 0.1.1

### Patch Changes

- ae3c2a5: fix release workflow

## 0.1.0

### Minor Changes

- 60012d1: Add a React tsconfig preset, drop the unused DOM preset, and keep
  eslint/prettier plugins as package dependencies with required peers.
