import { restartApp } from '../screens/base.screen.ts';
import { formsScreen } from '../screens/forms.screen.ts';

describe('Forms', () => {
  before(async () => {
    await restartApp();
    await formsScreen.open();
  });

  it('shows the text that we type', async () => {
    await formsScreen.typeText('Hello Appium');

    await formsScreen.expectTypedText('Hello Appium');
  });

  it('turns the switch on', async () => {
    await formsScreen.expectSwitch('off');

    await formsScreen.toggleSwitch();

    await formsScreen.expectSwitch('on');
  });
});
