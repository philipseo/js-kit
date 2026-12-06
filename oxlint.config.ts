import base from '@philipseo/oxlint-config/base';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [base],
  ignorePatterns: ['dist/**', 'build/**', 'coverage/**', '.pnpm-store/**'],
});
