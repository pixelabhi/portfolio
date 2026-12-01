import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const screenshotsDir = path.join(rootDir, 'screenshots');

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
};

// 1. Simple local HTTP Server to serve dist/ cleanly
const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/') reqPath = '/index.html';
  
  const filePath = path.join(distDir, reqPath);
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not Found: ' + reqPath);
    return;
  }

  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': contentType });
  fs.createReadStream(filePath).pipe(res);
});

const PORT = 43210;

server.listen(PORT, async () => {
  console.log(`Server serving dist on http://localhost:${PORT}`);
  
  try {
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    const browser = await puppeteer.launch({
      executablePath: edgePath,
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    const siteUrl = `http://localhost:${PORT}`;

    // 1. Desktop Light Mode (1440x900)
    await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
    await page.goto(siteUrl, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.documentElement.classList.remove('dark'));
    await new Promise(r => setTimeout(r, 600));
    await page.screenshot({ path: path.join(screenshotsDir, 'desktop-light.png'), fullPage: false });
    console.log('✓ desktop-light.png saved');
    await page.screenshot({ path: path.join(screenshotsDir, 'desktop-light-full.png'), fullPage: true });
    console.log('✓ desktop-light-full.png saved');

    // 2. Desktop Dark Mode (1440x900)
    await page.evaluate(() => document.documentElement.classList.add('dark'));
    await new Promise(r => setTimeout(r, 600));
    await page.screenshot({ path: path.join(screenshotsDir, 'desktop-dark.png'), fullPage: false });
    console.log('✓ desktop-dark.png saved');

    // 3. Desktop Full Page (Dark Mode)
    await page.screenshot({ path: path.join(screenshotsDir, 'desktop-dark-full.png'), fullPage: true });
    console.log('✓ desktop-dark-full.png saved');

    // 4. Mobile Viewport (iPhone 14: 390x844) - Light Mode
    await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await page.evaluate(() => document.documentElement.classList.remove('dark'));
    await new Promise(r => setTimeout(r, 600));
    await page.screenshot({ path: path.join(screenshotsDir, 'mobile-light.png'), fullPage: false });
    console.log('✓ mobile-light.png saved');

    // 5. Mobile Viewport - Dark Mode
    await page.evaluate(() => document.documentElement.classList.add('dark'));
    await new Promise(r => setTimeout(r, 600));
    await page.screenshot({ path: path.join(screenshotsDir, 'mobile-dark.png'), fullPage: false });
    console.log('✓ mobile-dark.png saved');

    // 6. Mobile Full Page (Dark Mode)
    await page.screenshot({ path: path.join(screenshotsDir, 'mobile-dark-full.png'), fullPage: true });
    console.log('✓ mobile-dark-full.png saved');

    await browser.close();
    console.log('All screenshots captured successfully from local server!');
  } catch (err) {
    console.error('Error in capture:', err);
  } finally {
    server.close();
    process.exit(0);
  }
});
