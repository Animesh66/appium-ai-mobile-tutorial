import { $, driver, expect } from '@wdio/globals';

const text = (value: string) => $(`android=new UiSelector().text("${value}")`);

describe('Gestures', () => {
  beforeEach(async () => {
    await driver.relaunchActiveApp();
  });

  it('swipes the carousel to the next card', async () => {
    await $('~Swipe').click();
    await expect(text('FULLY OPEN SOURCE')).toBeDisplayed();

    const carousel = await $('android=new UiSelector().resourceId("Carousel")');
    await driver.execute('mobile: swipeGesture', {
      elementId: carousel.elementId,
      direction: 'left',
      percent: 0.75,
    });

    await expect(text('GREAT COMMUNITY')).toBeDisplayed();
  });

  it('scrolls down to a hidden element', async () => {
    await $('~Swipe').click();

    // Swipe inside this list. A swipe from the edge of the phone would leave the app.
    const hidden = text('You found me!!!');
    await hidden.scrollIntoView({ scrollableElement: $('~Swipe-screen') });

    await expect(hidden).toBeDisplayed();
  });

  it('solves the puzzle with drag and drop', async () => {
    await $('~Drag').click();

    for (const place of ['l1', 'l2', 'l3', 'c1', 'c2', 'c3', 'r1', 'r2', 'r3']) {
      await $(`~drag-${place}`).dragAndDrop($(`~drop-${place}`));
    }

    await expect(text('You made it, click retry if you want to try it again.')).toBeDisplayed();
  });
});
