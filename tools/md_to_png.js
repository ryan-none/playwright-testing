const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

async function mdToPng(mdPath, outPng) {
  const md = fs.readFileSync(mdPath, 'utf8');
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:Segoe UI,Arial,Helvetica,sans-serif;background:#fff;color:#111;padding:20px;}pre{white-space:pre-wrap;font-size:13px;line-height:1.4;}</style></head><body><pre>${md.replace(/</g,'&lt;')}</pre></body></html>`;
  const tmpHtml = path.join(__dirname, 'tmp.html');
  fs.writeFileSync(tmpHtml, html, 'utf8');

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  await page.goto('file://' + tmpHtml);
  // adjust height to content
  const height = await page.evaluate(() => document.body.scrollHeight);
  await page.setViewportSize({ width: 1200, height: Math.min(Math.max(height, 400), 3000) });
  await page.screenshot({ path: outPng, fullPage: true });
  await browser.close();
  fs.unlinkSync(tmpHtml);
}

(async ()=>{
  const files = [
    { src: '../test-results/test-saucedemo-TC13-Checkout-with-Empty-Cart/error-context.md', out: '../playbook/screenshots/part1/playwright-TC13-failure.png' },
    { src: '../test-results/test-saucedemo-TC14-Invalid-Checkout-Data/error-context.md', out: '../playbook/screenshots/part1/playwright-TC14-failure.png' }
  ];
  for (const f of files) {
    const src = path.join(__dirname, f.src);
    const out = path.join(__dirname, f.out);
    if (fs.existsSync(src)) {
      console.log('Rendering', src, '->', out);
      await mdToPng(src, out);
    } else {
      console.warn('Missing', src);
    }
  }
})();
