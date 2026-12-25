import { defineConfig, devices } from '@playwright/test'

// no windows usa o Edge já instalado; no GitHub usa o chromium do playwright
const channel = process.platform === 'win32' ? 'msedge' : undefined

export default defineConfig({
  testDir: './testes',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: { baseURL: 'http://localhost:4173', channel, trace: 'retain-on-failure' },
  projects: [
    { name: 'computador', use: { ...devices['Desktop Chrome'], channel } },
    { name: 'celular', use: { ...devices['Pixel 7'], channel } }
  ],
  webServer: {
    command: 'npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: false
  }
})
