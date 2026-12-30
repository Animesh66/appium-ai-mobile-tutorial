import { $, expect } from '@wdio/globals';
import { restartApp } from '../screens/base.screen.ts';

describe('Tab bar', () => {
  beforeEach(async () => {
    await restartApp();
  });

  // Version 2.0.0 showed the text "Webview". Since version 2.1.0 the text is "Web".
  // The accessibility ID did not change, so we use it and not the text.
  it('shows all main screens', async () => {
    for (const tab of ['Home', 'Webview', 'Login', 'Forms', 'Swipe', 'Drag']) {
      await expect($(`~${tab}`)).toBeDisplayed();
    }
  });
});
