/** @type {import('lint-staged').Config} */
export default {
  '*.{ts,js,svelte}': ['eslint --fix', 'prettier --write'],
  '*.{json,md,css,html}': ['prettier --write'],
};
