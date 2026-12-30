import { join } from 'node:path';

export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./test/specs/**/*.e2e.ts'],
  maxInstances: 1,

  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:app': join(process.cwd(), 'apps/android.wdio.native.app.v2.2.0.apk'),
    },
  ],

  services: ['appium'],
  waitforTimeout: 10_000,
  framework: 'mocha',
  mochaOpts: { ui: 'bdd', timeout: 120_000 },
  reporters: ['spec'],
  logLevel: 'warn',
};
