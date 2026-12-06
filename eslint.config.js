import baseConfig from '@philipseo/configs/eslint/base';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    ignores: ['dist/**', 'build/**', 'coverage/**', '.pnpm-store/**'],
  },
  {
    extends: [baseConfig],
  },
]);
