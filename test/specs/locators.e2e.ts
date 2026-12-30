import { $, $$, expect } from '@wdio/globals';

describe('Mobile locators, from best to worst', () => {
  it('1. accessibility ID: the same on Android and iOS', async () => {
    await expect($('~Forms')).toBeDisplayed();
  });

  it('2. resource ID: stable, but only on Android', async () => {
    await $('~Swipe').click();

    await expect($('android=new UiSelector().resourceId("Carousel")')).toBeDisplayed();
  });

  it('3. visible text: easy to read, but it changes with the language', async () => {
    await $('~Login').click();

    await expect($('android=new UiSelector().text("LOGIN")')).toBeDisplayed();
  });

  it('4. class name: finds many elements', async () => {
    await $('~Login').click();

    await expect($$('android.widget.EditText')).toBeElementsArrayOfSize(2);
  });

  it('5. XPath: works, but it is slow and breaks easily', async () => {
    await $('~Forms').click();

    await expect($('//android.widget.EditText[@content-desc="text-input"]')).toBeDisplayed();
  });
});
