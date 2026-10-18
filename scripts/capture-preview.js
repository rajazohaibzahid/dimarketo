import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'

// Run with the production preview server running. Captures stay out of Git.
mkdirSync('test-results', { recursive: true })
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome' })
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: 'reduce',
  })
  await page.goto('http://127.0.0.1:4173/')
  await page.locator('main h1').waitFor()
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: 'test-results/home-desktop.png', fullPage: true })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.reload()
  await page.locator('main h1').waitFor()
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: 'test-results/home-mobile.png', fullPage: true })
  await page.goto('http://127.0.0.1:4173/contact')
  await page.locator('form').waitFor()
  await page.screenshot({ path: 'test-results/contact-mobile.png', fullPage: true })
  await page.setViewportSize({ width: 1200, height: 630 })
  await page.setContent(`<html><head><style>
    * {box-sizing:border-box} body {margin:0;width:1200px;height:630px;background:#080c12;color:#f5f7fa;font-family:Arial,sans-serif;padding:65px 75px;overflow:hidden}
    .brand{font-size:32px;font-weight:700;letter-spacing:-2px}.brand span{color:#74bde0} .label{font:12px monospace;letter-spacing:2px;color:#74bde0;margin-top:65px}
    h1{font-size:76px;font-weight:500;letter-spacing:-5px;line-height:1.07;margin:25px 0;position:relative;z-index:2} em{color:#74bde0;font-style:normal}
    .orb{width:500px;height:500px;border:1px solid #74bde030;border-radius:50%;position:absolute;right:-30px;top:60px;background:radial-gradient(ellipse,#74bde025,transparent 65%)}
    .orb:after{content:'';position:absolute;inset:50px;border:38px solid #74bde080;border-radius:50%;transform:rotate(-30deg) scaleX(.55);box-shadow:15px 0 60px #74bde040}
    footer{position:absolute;bottom:50px;font:11px monospace;letter-spacing:2px;color:#98a6b5}
  </style></head><body><div class="brand">dimarketo<span>.</span></div><div class="label">INDEPENDENT DIGITAL AGENCY</div><h1>Built to stand out.<br>Designed to<br><em>move forward.</em></h1><div class="orb"></div><footer>STRATEGY × DESIGN × TECHNOLOGY</footer></body></html>`)
  await page.screenshot({ path: 'public/og-image.png' })
} finally {
  await browser.close()
}
