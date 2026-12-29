import { defineConfig } from 'vite-plus'

export default defineConfig({
  lint: {
    ignorePatterns: [
      '**/dist/**',
      '**/node_modules/**',
      '**/src/generated/**',
      'worker-configuration.d.ts',
      '.wrangler/**',
    ],
  },
  fmt: {
    singleQuote: true,
    semi: false,
    printWidth: 100,
    sortPackageJson: false,
    ignorePatterns: [
      '**/dist/**',
      '**/node_modules/**',
      '**/src/generated/**',
      'worker-configuration.d.ts',
      '.wrangler/**',
      '**/*.md',
      '**/*.mdx',
      '**/*.yaml',
      '**/*.yml',
      '**/package-lock.json',
      '**/*.lock',
      '**/.beads/**',
    ],
  },
})
