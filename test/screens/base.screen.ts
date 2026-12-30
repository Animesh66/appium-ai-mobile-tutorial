import { $, driver, expect } from '@wdio/globals';

/** The app has another name on each platform. */
export const appId = () => (driver.isIOS ? 'org.wdiodemoapp' : 'com.wdiodemoapp');

/** Finds an element by its visible text, on Android and on iOS.
 *  On iOS, a text is there twice: one element inside of the other. [-1] takes the last one. */
export const byText = (value: string) =>
  driver.isIOS
    ? $(`-ios class chain:**/*[\`label == "${value}" AND visible == 1\`][-1]`)
    : $(`android=new UiSelector().text("${value}")`);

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
    await closeKeyboard();
  }
}

async function closeKeyboard() {
  if (driver.isIOS) {
    // The return key closes the keyboard on iOS.
    await driver.keys('\n');
  } else {
    await driver.hideKeyboard();
  }
}

/** Starts the app like on the first day, without any old data. */
export async function startCleanApp() {
  // The same command, but the name of the argument is different.
  await driver.execute('mobile: clearApp', { [driver.isIOS ? 'bundleId' : 'appId']: appId() });
  await driver.activateApp(appId());
  await waitForStart();
}

export async function restartApp() {
  await driver.terminateApp(appId());
  await driver.activateApp(appId());
  await waitForStart();
}

/** A slow simulator needs more than ten seconds until the app is ready. */
async function waitForStart() {
  await expect($('~Home')).toBeDisplayed({ wait: 60_000 });
}
