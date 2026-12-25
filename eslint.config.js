import antfu from '@antfu/eslint-config'

export default antfu({
  vue: true,
  typescript: true,
  ignores: [
    'openspec/**',
    '**/dist/**',
    '**/types/**',
    'docs/.vitepress/cache/**',
  ],
})
