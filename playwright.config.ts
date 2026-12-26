import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  webServer: {
    // Runs against the real static export in `out/`, served the way GitHub
    // Pages serves it (clean URLs, 404.html for missing pages), because
    // that is exactly what visitors get.
    command: 'npm run build && npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 300_000,
  },
  use: {
    baseURL: 'http://localhost:3000',
    // Headless Chromium hides scrollbars by default. Show classic ones, as
    // on Windows, so layout tests see the space a scrollbar takes.
    launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'] },
  },
  reporter: [['html', { open: 'never' }]],
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
})