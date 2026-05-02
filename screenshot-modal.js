const puppeteer = require('puppeteer-core');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  const filePath = 'file:///' + path.resolve(__dirname, 'index.html').replace(/\\/g, '/');
  await page.goto(filePath, { waitUntil: 'networkidle0', timeout: 20000 });
  await new Promise(r => setTimeout(r, 2000));
  // Open modal
  await page.evaluate(() => openModal('rose'));
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: 'screenshot-modal-cart.png' });
  // Go to shipping step
  await page.evaluate(() => goStep(2));
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: 'screenshot-modal-shipping.png' });
  // Go to payment step
  await page.evaluate(() => { document.getElementById('s-gov').value = '35'; updateShipping(); goStep(3); });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: 'screenshot-modal-payment.png' });
  console.log('Modal screenshots saved.');
  await browser.close();
})();
