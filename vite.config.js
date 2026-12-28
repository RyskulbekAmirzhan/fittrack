import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// defineConfig берём из 'vitest/config': так Vite понимает блок test.
// environment: 'jsdom' даёт тестам «браузер» (document, window), без него тесты падают.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/tests/setup.js',
    css: false,
  },
})
