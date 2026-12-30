# Rules for AI agents in this project

This project tests the WebdriverIO demo app on Android and iOS with Appium 4 and WebdriverIO 10.

- Tests are in `test/specs`, screen classes in `test/screens`. A test never contains a locator.
- Look into the existing screen classes first, and use their methods again.
- Locators: accessibility ID first (`~name`), then resource ID, then visible text. No XPath and no coordinates.
- Check every new locator on the live app before you write it down.
- Wait with `expect(...)` matchers. Never use `browser.pause()`.
- Every test starts with `startCleanApp()` or `restartApp()`, and works alone.
- Use only invented data, for example `animesh@example.com`.
- Never change an expected result to make a test green. Report the difference.
- Before you finish, run `npm run check` and only the changed test:
  `npx wdio run wdio.android.conf.ts --spec test/specs/<name>.e2e.ts`
