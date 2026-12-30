import { $, driver, expect } from '@wdio/globals';

describe('Forms', () => {
  before(async () => {
    await driver.relaunchActiveApp();
    await $('~Forms').click();
  });

  it('shows the text that we type', async () => {
    await $('~text-input').setValue('Hello Appium');

    await expect($('~input-text-result')).toHaveText('Hello Appium');
    await driver.hideKeyboard();
  });

  it('turns the switch on', async () => {
    await expect($('~switch')).toHaveAttribute('checked', 'false');

    await $('~switch').click();

    await expect($('~switch')).toHaveAttribute('checked', 'true');
    await expect($('~switch-text')).toHaveText('Click to turn the switch OFF');
  });

  it('selects a value in the dropdown', async () => {
    await $('~Dropdown').click();
    await $('android=new UiSelector().text("Appium is awesome")').click();

    await expect($('android=new UiSelector().text("Appium is awesome")')).toBeDisplayed();
  });
});
