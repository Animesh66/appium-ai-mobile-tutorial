import { join } from 'node:path';

export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./test/specs/*.e2e.ts'],
  maxInstances: 1,

  capabilities: [
    {
      // Which phone?
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      ...(process.env.UDID && { 'appium:udid': process.env.UDID }),
      ...(process.env.AVD && { 'appium:avd': process.env.AVD }),

      // Which app?
      'appium:app': join(process.cwd(), 'apps/android.wdio.native.app.v2.2.0.apk'),

      // Which state? false: the data of the app is deleted before each session.
      'appium:noReset': false,

      // End a session that nobody uses for four minutes.
      'appium:newCommandTimeout': 240,
    },
  ],

  // Chrome in the web view needs a matching ChromeDriver. Appium may download it.
  services: [['appium', { args: { allowInsecure: 'uiautomator2:chromedriver_autodownload' } }]],
  waitforTimeout: 10_000,
  framework: 'mocha',
  mochaOpts: { ui: 'bdd', timeout: 120_000 },
  reporters: ['spec'],
  logLevel: 'warn',
};
