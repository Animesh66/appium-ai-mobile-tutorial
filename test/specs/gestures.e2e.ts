import { expect } from '@wdio/globals';
import { byText, restartApp } from '../screens/base.screen.ts';
import { dragScreen } from '../screens/drag.screen.ts';
import { swipeScreen } from '../screens/swipe.screen.ts';

describe('Gestures', () => {
  beforeEach(async () => {
    await restartApp();
  });

  it('swipes the carousel to the next card', async () => {
    await swipeScreen.open();
    await swipeScreen.expectCard('FULLY OPEN SOURCE');

    await swipeScreen.nextCard();

    await swipeScreen.expectCard('GREAT COMMUNITY');
  });

  it('scrolls down to a hidden element', async () => {
    await swipeScreen.open();

    await swipeScreen.scrollToLogo();

    await expect(byText('You found me!!!')).toBeDisplayed();
  });

  it('solves the puzzle with drag and drop', async () => {
    await dragScreen.open();

    await dragScreen.solvePuzzle();

    await expect(byText('You made it, click retry if you want to try it again.')).toBeDisplayed();
  });
});
