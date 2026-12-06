export default {
  '*.{js,mjs,cjs,ts,tsx}': ['oxlint --fix', 'prettier --write'],
  '*.{json,md,yml,yaml}': ['prettier --write'],
};
