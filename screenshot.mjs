import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const url = process.argv[2] || `file:///${path.resolve(__dirname, 'index.html').replace(/\\/g, '/')}`;

const browser = await puppeteer.launch({ headless: 'new' });
const page = await browser.newPage();

// Desktop screenshot
await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 15000 });
// Trigger all fade-up animations by scrolling through the page
await page.evaluate(async () => {
  document.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));
  await new Promise(r => setTimeout(r, 500));
});
await page.screenshot({ path: path.join(__dirname, 'screenshot-desktop.png'), fullPage: true });
console.log('Desktop screenshot saved.');

// Mobile screenshot
await page.setViewport({ width: 390, height: 844 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 15000 });
await page.evaluate(async () => {
  document.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));
  await new Promise(r => setTimeout(r, 500));
});
await page.screenshot({ path: path.join(__dirname, 'screenshot-mobile.png'), fullPage: true });
console.log('Mobile screenshot saved.');

await browser.close();
