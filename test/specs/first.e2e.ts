import { $, expect } from '@wdio/globals';

describe('My first Appium test', () => {
  it('opens the login screen', async () => {
    await $('~Login').click();

    await expect($('~Login-screen')).toBeDisplayed();
  });
});
