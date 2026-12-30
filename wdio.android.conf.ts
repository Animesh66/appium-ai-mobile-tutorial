import { join } from 'node:path';
import { shared } from './wdio.shared.conf.ts';

export const config: WebdriverIO.Config = {
  ...shared,
  specs: ['./test/specs/*.e2e.ts'],
  exclude: ['./test/specs/ios-first.e2e.ts'],

  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      ...(process.env.UDID && { 'appium:udid': process.env.UDID }),
      ...(process.env.AVD && { 'appium:avd': process.env.AVD }),
      'appium:app': join(process.cwd(), 'apps/android.wdio.native.app.v2.2.0.apk'),
      'appium:noReset': false,
      'appium:newCommandTimeout': 240,
    },
  ],
};
