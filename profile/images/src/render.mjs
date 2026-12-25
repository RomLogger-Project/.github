// 使い方: NODE_PATH=<node_modules> node render.mjs
// 必要なもの: playwright（Chromium）、@fontsource-variable/noto-sans-jp
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = dirname(fileURLToPath(import.meta.url));
const font = require.resolve('@fontsource-variable/noto-sans-jp/index.css');

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 1200, height: 800 } });
for (const name of ['banner', 'architecture']) {
  await page.goto(pathToFileURL(join(here, `${name}.html`)).href);
  await page.evaluate((href) => new Promise((resolve, reject) => {
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href, onload: resolve, onerror: reject });
    document.head.append(link);
  }), pathToFileURL(font).href);
  await page.evaluate(async () => {
    const loaded = await document.fonts.load('400 20px "Noto Sans JP Variable"', document.body.innerText);
    if (!loaded.length) throw new Error('Noto Sans JP を読み込めませんでした');
    await document.fonts.ready;
  });
  await page.locator('#figure').screenshot({ path: join(here, '..', `${name}.png`), omitBackground: true });
}
await browser.close();
