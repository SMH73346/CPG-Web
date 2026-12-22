import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  // your installed Chrome, so there is no browser to download
  use: { channel: 'chrome', baseURL: 'http://localhost:3000' },
  webServer: { command: 'npm run dev', url: 'http://localhost:3000', reuseExistingServer: true },
});
