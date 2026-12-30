# Mobile automation with Appium and AI

Code for the YouTube series **Mobile Automation with Appium and AI** on [Learn with Animesh](https://www.youtube.com/@learn_with_animesh): 20 lectures, from the setup of your computer to one test project for Android and iOS, and an AI agent that helps you to write and repair tests.

This is the branch of **lecture 19: Repair a broken Appium test with AI: app bug or old test**. It has the project exactly as it is at the end of that lecture. The finished project is in the `main` branch.

We test the free [demo app of WebdriverIO](https://github.com/webdriverio/native-demo-app).

## Before you start

- [Node.js](https://nodejs.org) 24.22 or newer, and Git
- A JDK (17 or newer), with `JAVA_HOME`
- [Android Studio](https://developer.android.com/studio) with one emulator, and `ANDROID_HOME`
- Only for iOS: a Mac with Xcode and a simulator

## Get the code of a lecture

```bash
git clone https://github.com/Animesh66/appium-ai-mobile-tutorial.git
cd appium-ai-mobile-tutorial
git switch lecture-19-ai-repair-test
npm install
npm run app
npm run check:setup
```

To code along with a lecture, start from the branch of the lecture before it. For example, for lecture 6 start from `lecture-05-first-test`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run doctor` | Checks the setup for Android |
| `npm run inspector` | Starts Appium with the Inspector on http://localhost:4723/inspector |
| `npm test` | Runs the Android tests |
| `npm run check` | Checks the TypeScript code |
| `npm run test:chrome` | Runs the web tests in Chrome on Android |
| `npm run app:ios` | Downloads the iOS app, for Macs with Apple silicon |
| `npm run test:ios` | Runs the iOS tests |
| `UDID=your-phone-id npm run test:device` | Runs the tests on a real phone |
| `npm run report` | Creates and opens the Allure report |

If `npm install` stops at `appium-ios-tuntap`, run `npm install --ignore-scripts`. This is enough for Android.

On a Mac, the videos of iPhone tests need ffmpeg: `brew install ffmpeg`.

Start your emulator before the tests. With two phones, choose one: `UDID=emulator-5554 npm test`.

## The iOS app on an Intel Mac

The ready iOS app runs only on Macs with Apple silicon. On an Intel Mac, build it once from the source code. You need Xcode and [CocoaPods](https://cocoapods.org).

```bash
git clone --branch v2.2.0 --depth 1 https://github.com/webdriverio/native-demo-app.git
cd native-demo-app
npm install
npm run ios:release
```

The result is a zip file in `apps/release`. Unzip it, and copy `wdiodemoapp.app` into the folder `apps` of this project.

## The files for the AI agent

| File | What it does | Lecture |
| --- | --- | --- |
| `.mcp.json` | Appium MCP, the phone for the agent | 17 |
| `docs/ai/explore-app.md` | Task: explore a screen | 17 |
| `AGENTS.md` | The rules of this project | 18 |
| `docs/scenarios/` | Scenarios in plain English | 18 |
| `docs/ai/write-test.md` | Task: write a test | 18 |
| `docs/ai/repair-test.md` | Task: repair a failed test | 19 |

AI answers are different every time, so your agent can write other code than you see in the video. Read every change before you keep it.

## All lectures

| Lecture | Topic | Branch |
| --- | --- | --- |
| 1 | Mobile test automation with Appium: what is it and how does it work? | [`lecture-01-introduction`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-01-introduction) |
| 2 | Android setup for Appium: JDK, Android Studio and your first emulator | [`lecture-02-android-setup`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-02-android-setup) |
| 3 | Install Appium 4 with the UiAutomator2 driver and check it with doctor | [`lecture-03-install-appium`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-03-install-appium) |
| 4 | Appium Inspector: find every element of a mobile app | [`lecture-04-appium-inspector`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-04-appium-inspector) |
| 5 | Your first Appium test in TypeScript with WebdriverIO 10 | [`lecture-05-first-test`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-05-first-test) |
| 6 | Appium capabilities explained: choose the device, the app and a clean start | [`lecture-06-capabilities-app-state`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-06-capabilities-app-state) |
| 7 | Mobile locators that last: accessibility ID, resource ID and XPath compared | [`lecture-07-locators`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-07-locators) |
| 8 | Tap, type and wait in Appium: test a login form without sleep | [`lecture-08-forms-waits`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-08-forms-waits) |
| 9 | Appium gestures: swipe, scroll, and drag and drop | [`lecture-09-gestures`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-09-gestures) |
| 10 | Appium alerts, permissions and app switching | [`lecture-10-alerts-permissions`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-10-alerts-permissions) |
| 11 | Mobile web and hybrid apps in Appium: web views, contexts and deep links | [`lecture-11-web-hybrid`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-11-web-hybrid) |
| 12 | Page objects for mobile tests: clean screen classes in TypeScript | [`lecture-12-screen-objects`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-12-screen-objects) |
| 13 | Appium iOS setup on a Mac: Xcode, simulator and the XCUITest driver | [`lecture-13-ios-setup`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-13-ios-setup) |
| 14 | One Appium test for Android and iOS | [`lecture-14-cross-platform`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-14-cross-platform) |
| 15 | Run Appium tests on a real Android phone | [`lecture-15-real-device`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-15-real-device) |
| 16 | Debug flaky Appium tests and create an Allure report | [`lecture-16-debugging-reports`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-16-debugging-reports) |
| 17 | Appium MCP: give your AI agent a real phone | [`lecture-17-appium-mcp`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-17-appium-mcp) |
| 18 | Write an Appium test with AI from plain English steps | [`lecture-18-ai-write-test`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-18-ai-write-test) |
| 19 | Repair a broken Appium test with AI: app bug or old test? | [`lecture-19-ai-repair-test`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-19-ai-repair-test) |
| 20 | Appium in GitHub Actions and 10 Appium interview questions | [`lecture-20-ci-interview`](https://github.com/Animesh66/appium-ai-mobile-tutorial/tree/lecture-20-ci-interview) |
