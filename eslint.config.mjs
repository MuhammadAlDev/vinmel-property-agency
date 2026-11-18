// ESLint flat config resmi Next.js (eslint-config-next 16): Core Web Vitals + TypeScript.
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    // Default ignores eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    // File hasil generate: dibuat ulang oleh `npm run convert-design` dari design/Main.dc.html
    // (markup + logika 1:1 dengan artifact desain, sudah diberi /* eslint-disable */). Perbaikan
    // lint di sini akan hilang saat konversi berikutnya, jadi tidak di-lint.
    'components/DesignComponent.jsx',
  ]),
]);

export default eslintConfig;
