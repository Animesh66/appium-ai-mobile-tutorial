import { $, driver, expect } from '@wdio/globals';

const text = (value: string) => $(`android=new UiSelector().text("${value}")`);

describe('Login', () => {
  beforeEach(async () => {
    await driver.relaunchActiveApp();
    await $('~Login').click();
    await expect($('~Login-screen')).toBeDisplayed();
  });

  it('logs in with a valid email and password', async () => {
    await $('~input-email').setValue('animesh@example.com');
    await $('~input-password').setValue('Secret123');
    await driver.hideKeyboard();
    await $('~button-LOGIN').click();

    // The app needs 1.5 seconds for the answer. toBeDisplayed waits for us.
    await expect(text('You are logged in!')).toBeDisplayed();
    await text('OK').click();
    await expect(text('You are logged in!')).not.toBeDisplayed();
  });

  it('shows an error for an invalid email', async () => {
    await $('~input-email').setValue('animesh.example.com');
    await $('~input-password').setValue('Secret123');
    await driver.hideKeyboard();
    await $('~button-LOGIN').click();

    await expect(text('Please enter a valid email address')).toBeDisplayed();
  });

  it('shows an error for a short password', async () => {
    await $('~input-email').setValue('animesh@example.com');
    await $('~input-password').setValue('1234567');
    await driver.hideKeyboard();
    await $('~button-LOGIN').click();

    await expect(text('Please enter at least 8 characters')).toBeDisplayed();
  });
});
