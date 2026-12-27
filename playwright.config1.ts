import { devices } from '@playwright/test';

const config = ({
  testDir: './tests',
  timeout: 30000, // 30 seconds per test. If test exceeds this time, it will fail.
  expect: {
    timeout: 2000, // 2 seconds for expect assertions
  },
  reporter: 'html',
  fullyParallel: false,
  workers: 1,
  retries: 1,

  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        trace: 'retain-on-failure',
        // video: 'retain-on-failure',
        // ignoreHTTPSErrors: true,
        // permissions: ['geolocation'],
        // viewport: { width: 720, height: 720 }
        // ...devices['Pixel 10 Pro XL']
      },
    },
    {
      name: 'safari',
      use: {
        browserName: 'webkit',
        headless: false,
        screenshot: 'on',
        trace: 'retain-on-failure',
        // ...devices['iPhone 15 Pro Max']
      },
    },
  ],
});

export default config;
