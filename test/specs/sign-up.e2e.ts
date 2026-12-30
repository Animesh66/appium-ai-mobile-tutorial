import { startCleanApp } from '../screens/base.screen.ts';
import { loginScreen } from '../screens/login.screen.ts';

describe('Sign up', () => {
  beforeEach(async () => {
    await startCleanApp();
    await loginScreen.open();
  });

  it('creates an account with valid data', async () => {
    await loginScreen.signUp('animesh@example.com', 'Secret123');

    await loginScreen.expectMessage('You successfully signed up!');
    await loginScreen.closeMessage();
  });

  it('shows an error when the passwords are different', async () => {
    await loginScreen.signUp('animesh@example.com', 'Secret123', 'Secret124');

    await loginScreen.expectMessage('Please enter the same password');
  });
});
