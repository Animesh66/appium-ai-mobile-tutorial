// Checks that this computer is ready for Android test automation.
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const results = [];
const report = (ok, name, help) => results.push({ ok, name, help });

const [major, minor] = process.versions.node.split('.').map(Number);
report(major > 24 || (major === 24 && minor >= 22), `Node.js ${process.versions.node}`, 'Install Node.js 24.22 or newer.');

const javaHome = process.env.JAVA_HOME;
report(Boolean(javaHome) && existsSync(join(javaHome, 'bin')), `JAVA_HOME: ${javaHome ?? 'not set'}`, 'Install a JDK and set JAVA_HOME.');

const androidHome = process.env.ANDROID_HOME;
report(Boolean(androidHome) && existsSync(androidHome), `ANDROID_HOME: ${androidHome ?? 'not set'}`, 'Set ANDROID_HOME to the folder of the Android SDK.');

for (const [command, args] of [['adb', ['version']], ['emulator', ['-version']]]) {
  const found = !spawnSync(command, args).error;
  report(found, `Command: ${command}`, `Add the folder of "${command}" in the Android SDK to your PATH.`);
}

for (const { ok, name, help } of results) {
  console.log(`${ok ? '✔' : '✖'} ${name}${ok ? '' : `\n    ${help}`}`);
}

process.exitCode = results.every(({ ok }) => ok) ? 0 : 1;
