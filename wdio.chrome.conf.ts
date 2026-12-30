import { config as android } from './wdio.android.conf.ts';

// Mobile web: the same phone, but the browser Chrome instead of an app.
export const config: WebdriverIO.Config = {
  ...android,
  specs: ['./test/specs/web/**/*.e2e.ts'],
  baseUrl: 'https://webdriver.io',
  capabilities: [
    {
      platformName: 'Android',
      browserName: 'Chrome',
      'appium:automationName': 'UiAutomator2',
      ...(process.env.UDID && { 'appium:udid': process.env.UDID }),
    },
  ],
};
