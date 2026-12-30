import { driver, expect } from '@wdio/globals';
import { byText, startCleanApp } from '../screens/base.screen.ts';
import { formsScreen } from '../screens/forms.screen.ts';
import { permissionsScreen } from '../screens/permissions.screen.ts';

describe('Alerts, permissions and the background', () => {
  beforeEach(async () => {
    await startCleanApp();
  });

  it('reads and closes an alert', async () => {
    await formsScreen.open();
    await formsScreen.pressActiveButton();

    await expect(byText('This button is active')).toBeDisplayed();
    expect(await driver.getAlertText()).toContain('This button is active');
    await driver.acceptDialog('OK');

    await expect(byText('This button is active')).not.toBeDisplayed();
  });

  it('allows the camera', async () => {
    await permissionsScreen.open();
    await permissionsScreen.askForCamera('allow');
    await permissionsScreen.expectCamera('on');
  });

  it('keeps the switch off when we say no', async () => {
    await permissionsScreen.open();
    await permissionsScreen.askForCamera('deny');
    await permissionsScreen.expectCamera('off');
  });

  it('keeps the typed text after three seconds in the background', async () => {
    await formsScreen.open();
    await formsScreen.typeText('I am still here');

    await driver.background(3);

    await formsScreen.expectTypedText('I am still here');
  });
});
