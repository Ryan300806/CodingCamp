import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Use jsdom to simulate a browser environment for DOM-dependent tests
    environment: 'jsdom',

    // Provide a URL so that jsdom enables localStorage (required for Storage API)
    environmentOptions: {
      jsdom: {
        url: 'http://localhost',
      },
    },

    // Setup file that patches globalThis.localStorage to use jsdom's version.
    // Required on Node.js 26+ where the experimental localStorage global shadows
    // jsdom's functional Storage instance.
    setupFiles: ['./js/test-setup.js'],

    // Glob patterns for test files
    include: ['**/*.test.js', '**/*.spec.js'],

    // Global setup (optional — vitest will auto-discover test files)
    globals: false,

    // Reporter
    reporters: ['verbose'],
  },
});
