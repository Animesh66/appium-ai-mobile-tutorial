import { $, expect } from '@wdio/globals';
import { BaseScreen, byText } from './base.screen.ts';

class FormsScreen extends BaseScreen {
  protected readonly root = 'Forms-screen';

  async open() {
    await this.openTab('Forms');
  }

  async typeText(value: string) {
    await this.type('text-input', value);
  }

  async expectTypedText(value: string) {
    await expect($('~input-text-result')).toHaveText(value);
  }

  async toggleSwitch() {
    await $('~switch').click();
  }

  async expectSwitch(state: 'on' | 'off') {
    await expect($('~switch-text')).toHaveText(`Click to turn the switch ${state === 'on' ? 'OFF' : 'ON'}`);
  }

  async select(option: string) {
    await $('~Dropdown').click();
    await byText(option).click();
  }

  async pressActiveButton() {
    await this.scrollTo('button-Active');
    await $('~button-Active').click();
  }
}

export const formsScreen = new FormsScreen();
