---
'@philipseo/configs': patch
---

Fix the Prettier preset for NestJS code and add a `nest` tsconfig preset.

- Files with decorators (NestJS controllers, services, modules) failed to
  format. The import sorter now parses legacy decorators.
- `@nestjs/*` imports now sort into the first group. The old pattern `^nestjs`
  never matched them.
- Side-effect imports such as `import './init'` no longer move, so module load
  order stays as written.
- New `@philipseo/configs/tsconfig/nest.json` enables the decorator options that
  NestJS constructor injection needs. With the `node` preset, a parameter
  decorator failed with TS1206.
