// Downloads the demo app of WebdriverIO into the folder "apps".
//   npm run app        Android app
//   npm run app:ios    iOS app for the simulator on a Mac with Apple silicon
// On an Intel Mac, build the iOS app yourself: see "The iOS app on an Intel Mac" in the README.
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const ios = process.argv[2] === 'ios';
const VERSION = process.env.APP_VERSION ?? '2.2.0';
const file = ios ? `ios.simulator.wdio.native.app.v${VERSION}.zip` : `android.wdio.native.app.v${VERSION}.apk`;
const url = `https://github.com/webdriverio/native-demo-app/releases/download/v${VERSION}/${file}`;

if (existsSync(`apps/${file}`)) {
  console.log(`apps/${file} is already there.`);
} else {
  console.log(`Downloading ${url}`);
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Download failed: ${response.status}`);
  await mkdir('apps', { recursive: true });
  await writeFile(`apps/${file}`, Buffer.from(await response.arrayBuffer()));
  if (ios) execFileSync('unzip', ['-q', '-o', file], { cwd: 'apps' });
  console.log(`Saved apps/${file}`);
}
