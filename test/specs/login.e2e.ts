import { restartApp } from '../screens/base.screen.ts';
import { loginScreen } from '../screens/login.screen.ts';

describe('Login', () => {
  beforeEach(async () => {
    await restartApp();
    await loginScreen.open();
  });

  it('logs in with a valid email and password', async () => {
    await loginScreen.login('animesh@example.com', 'Secret123');

    await loginScreen.expectMessage('You are logged in!');
    await loginScreen.closeMessage();
    await loginScreen.expectOpen();
  });

  it('shows an error for an invalid email', async () => {
    await loginScreen.login('animesh.example.com', 'Secret123');

    await loginScreen.expectMessage('Please enter a valid email address');
  });

  it('shows an error for a short password', async () => {
    await loginScreen.login('animesh@example.com', '1234567');

    await loginScreen.expectMessage('Please enter at least 8 characters');
  });
});
