import { expect } from '@wdio/globals';
import { byText, startCleanApp } from '../screens/base.screen.ts';
import { dataScreen } from '../screens/data.screen.ts';
import { loginScreen } from '../screens/login.screen.ts';
import { swipeScreen } from '../screens/swipe.screen.ts';

describe('A complete journey', () => {
  it('signs up, looks around and saves a note', async () => {
    await startCleanApp();

    await loginScreen.open();
    await loginScreen.signUp('animesh@example.com', 'Secret123');
    await loginScreen.expectMessage('You successfully signed up!');
    await loginScreen.closeMessage();

    await swipeScreen.open();
    await swipeScreen.scrollToLogo();
    await expect(byText('You found me!!!')).toBeDisplayed();

    await dataScreen.open();
    await dataScreen.save('async', 'I found the logo');
  });
});
