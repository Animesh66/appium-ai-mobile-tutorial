import { $, expect } from '@wdio/globals';
import { BaseScreen } from './base.screen.ts';

const DIALOG = 'com.android.permissioncontroller:id/';

class PermissionsScreen extends BaseScreen {
  protected readonly root = 'Permissions-screen';

  async open() {
    await this.openFromMenu('permissions');
  }

  async askForCamera(answer: 'allow' | 'deny') {
    await $('~permission-switch-camera').click();
    const button = answer === 'allow' ? 'permission_allow_foreground_only_button' : 'permission_deny_button';
    await $(`id=${DIALOG}${button}`).click();
  }

  async expectCamera(state: 'on' | 'off') {
    await expect($('~permission-switch-camera')).toHaveAttribute('checked', String(state === 'on'));
  }
}

export const permissionsScreen = new PermissionsScreen();
