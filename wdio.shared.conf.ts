// Settings which are the same for every phone.
export const shared: Partial<WebdriverIO.Config> = {
  runner: 'local',
  maxInstances: 1,

  // Chrome in the web view needs a matching ChromeDriver. Appium may download it.
  services: [['appium', { args: { allowInsecure: 'uiautomator2:chromedriver_autodownload' } }]],
  waitforTimeout: 10_000,
  framework: 'mocha',
  mochaOpts: { ui: 'bdd', timeout: 120_000 },
  reporters: ['spec'],
  logLevel: 'warn',
};
