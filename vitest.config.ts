import { defineConfig } from 'vitest/config';

/* Exportamos la configuración para que nuestro proyecto soporte testing: */
export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true, // hace disponible de forma global en los tests ciertos matchers que necesitaremos en las pruebas
    setupFiles: ['./src/setupTest.ts'],
  },
})