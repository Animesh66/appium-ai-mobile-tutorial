import { $, expect } from '@wdio/globals';

describe('My first iOS test', () => {
  it('opens the login screen', async () => {
    await $('~Login').click();

    await expect($('~button-LOGIN')).toBeDisplayed();
  });
});
