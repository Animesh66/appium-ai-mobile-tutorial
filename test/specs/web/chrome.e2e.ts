import { $, browser, expect } from '@wdio/globals';

describe('Mobile web in Chrome', () => {
  it('shows the mobile version of the website', async () => {
    await browser.url('/');
    await expect(browser).toHaveTitle(expect.stringContaining('WebdriverIO'));

    // Only small screens have this button. A computer shows the complete menu.
    await expect($('button[aria-label="Toggle navigation bar"]')).toBeDisplayed();
  });
});
