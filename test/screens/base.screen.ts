import { $, driver, expect } from '@wdio/globals';

export const APP_ID = 'com.wdiodemoapp';

/** Finds an element by its visible text. */
export const byText = (value: string) => $(`android=new UiSelector().text("${value}")`);

export type Tab = 'Home' | 'Webview' | 'Login' | 'Forms' | 'Swipe' | 'Drag';

export abstract class BaseScreen {
  /** The accessibility ID of the complete screen. */
  protected abstract readonly root: string;

  async expectOpen() {
    await expect($(`~${this.root}`)).toBeDisplayed();
  }

  protected async openTab(tab: Tab) {
    await $(`~${tab}`).click();
    await this.expectOpen();
  }

  protected async openFromMenu(item: 'permissions' | 'data-management') {
    await $('~Menu').click();
    await $(`~side-menu-item-${item}`).click();
    await this.expectOpen();
  }

  /** Swipes inside this screen only. A swipe from the edge of the phone would leave the app. */
  protected async scrollTo(id: string) {
    await $(`~${id}`).scrollIntoView({ scrollableElement: $(`~${this.root}`) });
  }

  protected async type(input: string, value: string) {
    await $(`~${input}`).setValue(value);
    await driver.hideKeyboard();
  }
}

/** Starts the app like on the first day, without any old data. */
export async function startCleanApp() {
  await driver.execute('mobile: clearApp', { appId: APP_ID });
  await driver.activateApp(APP_ID);
}

export async function restartApp() {
  await driver.terminateApp(APP_ID);
  await driver.activateApp(APP_ID);
}
