import { join } from 'node:path';
import { shared } from './wdio.shared.conf.ts';

export const config: WebdriverIO.Config = {
  ...shared,
  specs: ['./test/specs/ios-first.e2e.ts'],

  capabilities: [
    {
      platformName: 'iOS',
      'appium:automationName': 'XCUITest',
      'appium:deviceName': process.env.IOS_DEVICE ?? 'iPhone 17',
      ...(process.env.IOS_VERSION && { 'appium:platformVersion': process.env.IOS_VERSION }),
      'appium:app': join(process.cwd(), 'apps/wdiodemoapp.app'),
      'appium:noReset': false,
      'appium:newCommandTimeout': 240,
      // The first start builds WebDriverAgent, and that takes some minutes.
      'appium:wdaLaunchTimeout': 300_000,
      'appium:simulatorStartupTimeout': 300_000,
    },
  ],
  connectionRetryTimeout: 600_000,
};
