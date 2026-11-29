import { defineConfig, devices } from '@playwright/test'

// E2E: Playwright сам поднимает Vite на 5212; API мокается в тестах через page.route()
export default defineConfig({
  testDir: './e2e',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:5212',
    trace: 'on',
    screenshot: 'on',
  },
  // Edge есть в любой Windows — не нужно качать браузер через `npx playwright install`
  projects: [{ name: 'msedge', use: { ...devices['Desktop Edge'], channel: 'msedge' } }],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5212',
    reuseExistingServer: true,
  },
})
