import { $, driver, expect } from '@wdio/globals';
import { BaseScreen, byText } from './base.screen.ts';

class SwipeScreen extends BaseScreen {
  protected readonly root = 'Swipe-screen';

  private get carousel() {
    return driver.isIOS ? $('~Carousel') : $('android=new UiSelector().resourceId("Carousel")');
  }

  async open() {
    await this.openTab('Swipe');
  }

  async nextCard() {
    const { elementId } = await this.carousel;
    if (driver.isIOS) {
      await driver.execute('mobile: swipe', { elementId, direction: 'left' });
    } else {
      await driver.execute('mobile: swipeGesture', { elementId, direction: 'left', percent: 0.75 });
    }
  }

  async expectCard(title: string) {
    await expect(byText(title)).toBeDisplayed();
  }

  async scrollToLogo() {
    // The text is below the logo. When we see the text, we see both.
    await byText('You found me!!!').scrollIntoView({ scrollableElement: $(`~${this.root}`) });
  }
}

export const swipeScreen = new SwipeScreen();
