import { mkdir, writeFile } from 'node:fs/promises';
import { driver } from '@wdio/globals';

// Settings which are the same for every phone.
export const shared: Partial<WebdriverIO.Config> = {
  runner: 'local',
  maxInstances: 1,

  // Chrome in the web view needs a matching ChromeDriver. Appium may download it.
  services: [
    [
      'appium',
      {
        args: { allowInsecure: 'uiautomator2:chromedriver_autodownload' },
        logPath: './logs',
      },
    ],
  ],
  waitforTimeout: 10_000,
  framework: 'mocha',
  // One retry on the build server, none on your own computer.
  mochaOpts: { ui: 'bdd', timeout: 120_000, retries: process.env.CI ? 1 : 0 },
  reporters: [
    'spec',
    ['allure', { outputDir: 'allure-results', disableWebdriverStepsReporting: true }],
  ],
  logLevel: 'warn',

  beforeTest: async () => {
    // On a Mac, the videos of the iPhone need ffmpeg: brew install ffmpeg
    await driver.startRecordingScreen();
  },

  // A screenshot, the screen as XML and a video, but only for a failed test.
  afterTest: async (test, _context, { passed }) => {
    const video = await driver.stopRecordingScreen();
    if (passed) return;

    const name = `${test.parent} ${test.title}`.replace(/[^a-z0-9]+/gi, '-');
    await mkdir('reports', { recursive: true });
    await driver.saveScreenshot(`reports/${name}.png`);
    await writeFile(`reports/${name}.xml`, await driver.getPageSource());
    await writeFile(`reports/${name}.mp4`, String(video), 'base64');
  },
};
