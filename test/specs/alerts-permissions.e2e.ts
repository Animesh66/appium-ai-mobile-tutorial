import { $, driver, expect } from '@wdio/globals';

const APP = 'com.wdiodemoapp';
const PERMISSION = 'com.android.permissioncontroller:id/';
const text = (value: string) => $(`android=new UiSelector().text("${value}")`);

async function openPermissions() {
  await $('~Menu').click();
  await $('~side-menu-item-permissions').click();
  await expect($('~Permissions-screen')).toBeDisplayed();
}

describe('Alerts, permissions and the background', () => {
  beforeEach(async () => {
    await driver.execute('mobile: clearApp', { appId: APP });
    await driver.activateApp(APP);
  });

  it('reads and closes an alert', async () => {
    await $('~Forms').click();
    await $('~button-Active').scrollIntoView({ scrollableElement: $('~Forms-screen') });
    await $('~button-Active').click();

    await expect(text('This button is active')).toBeDisplayed();
    expect(await driver.getAlertText()).toContain('This button is active');
    await driver.acceptDialog('OK');

    await expect(text('This button is active')).not.toBeDisplayed();
  });

  it('allows the camera', async () => {
    await openPermissions();
    await $('~permission-switch-camera').click();

    await $(`id=${PERMISSION}permission_allow_foreground_only_button`).click();

    await expect($('~permission-switch-camera')).toHaveAttribute('checked', 'true');
  });

  it('keeps the switch off when we say no', async () => {
    await openPermissions();
    await $('~permission-switch-camera').click();

    await $(`id=${PERMISSION}permission_deny_button`).click();

    await expect($('~permission-switch-camera')).toHaveAttribute('checked', 'false');
  });

  it('keeps the typed text after three seconds in the background', async () => {
    await $('~Forms').click();
    await $('~text-input').setValue('I am still here');

    await driver.background(3);

    await expect($('~input-text-result')).toHaveText('I am still here');
  });
});
