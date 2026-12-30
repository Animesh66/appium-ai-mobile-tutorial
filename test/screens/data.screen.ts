import { $, expect } from '@wdio/globals';
import { BaseScreen } from './base.screen.ts';

export type Section = 'memory' | 'async';

class DataScreen extends BaseScreen {
  protected readonly root = 'DataManagement-screen';

  async open() {
    await this.openFromMenu('data-management');
  }

  async save(section: Section, value: string) {
    await this.scrollTo(`data-${section}-input`);
    await this.type(`data-${section}-input`, value);
    await this.scrollTo(`button-data-${section}-save`);
    await $(`~button-data-${section}-save`).click();
    // The saved value is above the button. On a small screen, we must go back to it.
    await $(`~data-${section}-readout`).scrollIntoView({
      direction: 'down',
      scrollableElement: $(`~${this.root}`),
    });
    await this.expectValue(section, value);
  }

  async expectValue(section: Section, value: string) {
    await this.scrollTo(`data-${section}-readout`);
    await expect($(`~data-${section}-readout`)).toHaveText(value);
  }
}

export const dataScreen = new DataScreen();
