import { $, driver, expect } from '@wdio/globals';

const APP = 'com.wdiodemoapp';

async function openDataScreen() {
  await $('~Menu').click();
  await $('~side-menu-item-data-management').click();
  await expect($('~DataManagement-screen')).toBeDisplayed();
}

async function save(section: 'memory' | 'async', value: string) {
  await $(`~data-${section}-input`).scrollIntoView({ scrollableElement: $('~DataManagement-screen') });
  await $(`~data-${section}-input`).setValue(value);
  await driver.hideKeyboard();
  await $(`~button-data-${section}-save`).scrollIntoView({ scrollableElement: $('~DataManagement-screen') });
  await $(`~button-data-${section}-save`).click();
  await expect($(`~data-${section}-readout`)).toHaveText(value);
}

async function restartApp() {
  await driver.terminateApp(APP);
  await driver.activateApp(APP);
}

describe('State of the app', () => {
  beforeEach(async () => {
    await driver.execute('mobile: clearApp', { appId: APP });
    await driver.activateApp(APP);
    await openDataScreen();
  });

  it('loses the value in memory after a restart', async () => {
    await save('memory', 'coffee');

    await restartApp();
    await openDataScreen();

    await expect($('~data-memory-readout')).toHaveText('— empty —');
  });

  it('keeps the saved value after a restart', async () => {
    await save('async', 'tea');

    await restartApp();
    await openDataScreen();
    await $('~data-async-readout').scrollIntoView({ scrollableElement: $('~DataManagement-screen') });

    await expect($('~data-async-readout')).toHaveText('tea');
  });

  it('starts without old data after clearApp', async () => {
    await save('async', 'juice');

    await driver.execute('mobile: clearApp', { appId: APP });
    await driver.activateApp(APP);
    await openDataScreen();
    await $('~data-async-readout').scrollIntoView({ scrollableElement: $('~DataManagement-screen') });

    await expect($('~data-async-readout')).toHaveText('— nothing saved yet —');
  });
});
