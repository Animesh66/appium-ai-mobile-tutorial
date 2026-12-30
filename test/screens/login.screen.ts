import { $, expect } from '@wdio/globals';
import { BaseScreen, byText } from './base.screen.ts';

class LoginScreen extends BaseScreen {
  protected readonly root = 'Login-screen';

  async open() {
    await this.openTab('Login');
  }

  async login(email: string, password: string) {
    await this.type('input-email', email);
    await this.type('input-password', password);
    await $('~button-LOGIN').click();
  }

  async signUp(email: string, password: string, repeatedPassword = password) {
    await $('~button-sign-up-container').click();
    await this.type('input-email', email);
    await this.type('input-password', password);
    await this.type('input-repeat-password', repeatedPassword);
    await this.scrollTo('button-SIGN UP');
    await $('~button-SIGN UP').click();
  }

  async expectMessage(message: string) {
    await expect(byText(message)).toBeDisplayed();
  }

  async closeMessage() {
    await byText('OK').click();
  }
}

export const loginScreen = new LoginScreen();
