import { $, driver, expect } from '@wdio/globals';

const APP = 'com.wdiodemoapp';

describe('Hybrid app and deep links', () => {
  afterEach(async () => {
    await driver.switchContext('NATIVE_APP');
  });

  it('reads the web page inside the app', async () => {
    await $('~Webview').click();

    // The page needs some seconds, so we try again until we are inside.
    await driver.waitUntil(
      async () => {
        await driver.switchContext({ url: /webdriver\.io/ });
        return true;
      },
      { timeout: 30_000 },
    );

    await expect($('h1')).toBeDisplayed();
    await expect(driver).toHaveTitle(expect.stringContaining('WebdriverIO'));
  });

  it('opens a screen directly with a deep link', async () => {
    await driver.deepLink('wdio://drag', APP);

    await expect($('~Drag-drop-screen')).toBeDisplayed();
  });
});
