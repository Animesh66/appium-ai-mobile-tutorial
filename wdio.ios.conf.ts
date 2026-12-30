import { join } from 'node:path';
import { shared } from './wdio.shared.conf.ts';

export const config: WebdriverIO.Config = {
  ...shared,
  specs: ['./test/specs/{login,forms,gestures,journey}.e2e.ts'],

  capabilities: [
    {
      platformName: 'iOS',
      'appium:automationName': 'XCUITest',
      'appium:deviceName': process.env.IOS_DEVICE ?? 'iPhone 17',
      ...(process.env.IOS_VERSION && { 'appium:platformVersion': process.env.IOS_VERSION }),
      'appium:app': join(process.cwd(), 'apps/wdiodemoapp.app'),
      'appium:noReset': false,
      // Without this, the iPhone offers a strong password and covers the sign up form.
      // (WebdriverIO does not know this name yet, so it comes in with ... and brackets.)
      ...{ 'appium:autoFillPasswords': false },
      'appium:newCommandTimeout': 240,
      // The first start builds WebDriverAgent, and that takes some minutes.
      'appium:wdaLaunchTimeout': 300_000,
      'appium:simulatorStartupTimeout': 300_000,
    },
  ],
  connectionRetryTimeout: 600_000,
};
