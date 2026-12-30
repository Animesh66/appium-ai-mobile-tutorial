import { $ } from '@wdio/globals';
import { BaseScreen } from './base.screen.ts';

const PLACES = ['l1', 'l2', 'l3', 'c1', 'c2', 'c3', 'r1', 'r2', 'r3'];

class DragScreen extends BaseScreen {
  protected readonly root = 'Drag-drop-screen';

  async open() {
    await this.openTab('Drag');
  }

  async solvePuzzle() {
    for (const place of PLACES) {
      await $(`~drag-${place}`).dragAndDrop($(`~drop-${place}`));
    }
  }
}

export const dragScreen = new DragScreen();
