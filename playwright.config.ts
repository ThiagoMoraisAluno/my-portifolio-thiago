import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: 'http://localhost:3000',
    locale: 'pt-BR',
    reducedMotion: 'reduce',
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'npm run build && npm run start',
    url: 'http://localhost:3000/pt',
    timeout: 240_000,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] }, testIgnore: /motion\.spec\.ts/ },
    // Caminho com movimento ligado: Lenis, âncoras e modal.
    {
      name: 'chromium-motion',
      use: { ...devices['Desktop Chrome'], reducedMotion: 'no-preference' },
      testMatch: /motion\.spec\.ts/,
    },
  ],
});
