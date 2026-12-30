import { restartApp, startCleanApp } from '../screens/base.screen.ts';
import { dataScreen } from '../screens/data.screen.ts';

describe('State of the app', () => {
  beforeEach(async () => {
    await startCleanApp();
    await dataScreen.open();
  });

  it('loses the value in memory after a restart', async () => {
    await dataScreen.save('memory', 'coffee');

    await restartApp();
    await dataScreen.open();

    await dataScreen.expectValue('memory', '— empty —');
  });

  it('keeps the saved value after a restart', async () => {
    await dataScreen.save('async', 'tea');

    await restartApp();
    await dataScreen.open();

    await dataScreen.expectValue('async', 'tea');
  });

  it('starts without old data after clearApp', async () => {
    await dataScreen.save('async', 'juice');

    await startCleanApp();
    await dataScreen.open();

    await dataScreen.expectValue('async', '— nothing saved yet —');
  });
});
