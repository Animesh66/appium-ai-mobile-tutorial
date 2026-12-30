import { join } from 'node:path';
import { shared } from './wdio.shared.conf.ts';

if (!process.env.UDID) {
  throw new Error('Set UDID to the ID of your phone. You find it with: adb devices');
}

// A real Android phone, with a USB cable or with wireless debugging.
export const config: WebdriverIO.Config = {
  ...shared,
  specs: ['./test/specs/{login,forms,journey}.e2e.ts'],

  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:udid': process.env.UDID,
      'appium:app': join(process.cwd(), 'apps/android.wdio.native.app.v2.2.0.apk'),
      'appium:noReset': false,
      'appium:newCommandTimeout': 240,
      // Real phones are often slower at the first installation.
      'appium:uiautomator2ServerInstallTimeout': 60_000,
      'appium:adbExecTimeout': 60_000,
    },
  ],
};
