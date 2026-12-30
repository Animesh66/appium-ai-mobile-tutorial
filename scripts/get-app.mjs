// Downloads the demo app of WebdriverIO into the folder "apps".
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const VERSION = process.env.APP_VERSION ?? '2.2.0';
const file = `android.wdio.native.app.v${VERSION}.apk`;
const url = `https://github.com/webdriverio/native-demo-app/releases/download/v${VERSION}/${file}`;

if (existsSync(`apps/${file}`)) {
  console.log(`apps/${file} is already there.`);
} else {
  console.log(`Downloading ${url}`);
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Download failed: ${response.status}`);
  await mkdir('apps', { recursive: true });
  await writeFile(`apps/${file}`, Buffer.from(await response.arrayBuffer()));
  console.log(`Saved apps/${file}`);
}
